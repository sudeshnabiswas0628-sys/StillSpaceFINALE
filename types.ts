/**
 * @stillspace/shared — types.ts
 *
 * The single source of truth for every data shape that crosses the
 * Rust ↔ TypeScript boundary (and the desktop ↔ web boundary).
 *
 * Keeping these here guarantees the Tauri command signatures, the Zustand
 * store, and the renderer components agree on structure without duplication.
 */

/** Stable identifier for a note. Sluggified, filesystem-safe, unique per vault. */
export type NoteId = string;

/** RFC3339 timestamp string produced by the Rust core (UTC, millisecond precision). */
export type ISODate = string;

/** A note's on-disk location relative to the vault root, using `/` separators. */
export type NotePath = string;

/** Canonical note document. Serialized to JSON next to the markdown body. */
export interface NoteMeta {
  id: NoteId;
  title: string;
  /** Filesystem path relative to vault root, e.g. `journals/2026-06.md`. */
  path: NotePath;
  /** Epoch milliseconds of last write. Source of truth for sorting/recency. */
  updatedAt: number;
  createdAt: number;
  /** Explicit user tags. Wikilinks are derived separately, never stored here. */
  tags: string[];
  /** Whether the user has pinned it to the top of the sidebar. */
  pinned: boolean;
}

/** Full document as the editor sees it. `body` is the markdown source of truth. */
export interface Note extends NoteMeta {
  body: string;
  /** First-level headings extracted for sidebar outline, in document order. */
  headings: Heading[];
}

export interface Heading {
  id: string;
  level: 1 | 2 | 3;
  text: string;
}

/** Lightweight entry used for file-tree, command palette, and graph rendering. */
export interface NoteSummary {
  id: NoteId;
  title: string;
  path: NotePath;
  updatedAt: number;
  pinned: boolean;
}

/** Recursive vault tree. Directories branch, notes are leaves. */
export interface TreeNode {
  type: "folder" | "note";
  name: string;
  path: NotePath;
  children?: TreeNode[];
}

// ---------------------------------------------------------------------------
// Knowledge graph
// ---------------------------------------------------------------------------

export interface GraphNode {
  id: NoteId;
  label: string;
  /** Degree = number of edges. Used for sizing/coloring in the graph view. */
  degree: number;
}

export interface GraphEdge {
  source: NoteId;
  target: NoteId;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// ---------------------------------------------------------------------------
// IPC payloads — mirror the Rust structs in `src-tauri/src/ipc.rs` exactly.
// ---------------------------------------------------------------------------

export interface ReadNoteResult {
  note: Note;
}

export interface WriteNotePayload {
  id: NoteId;
  title: string;
  body: string;
  tags: string[];
  pinned: boolean;
}

export interface CreateNotePayload {
  /** Parent folder path relative to vault root, or "" for vault root. */
  parent: NotePath;
  title: string;
}

export interface RenameNotePayload {
  id: NoteId;
  newPath: NotePath;
}

export interface VaultInfo {
  root: string;
  noteCount: number;
  edgeCount: number;
}

/** Discriminated result envelope. The Rust core never rejects; it resolves with this. */
export type CommandResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; code: string };

// ---------------------------------------------------------------------------
// Constants shared with the web portal
// ---------------------------------------------------------------------------

export const STILLSPACE_VERSION = "0.1.0" as const;

export const STILLSPACE_LINKS = {
  github: "https://github.com/stillspace/stillspace",
  /** Direct installer artifact; updated by the release pipeline. */
  downloadWindows:
    "https://github.com/stillspace/stillspace/releases/latest/download/Stillspace-setup.exe",
  downloadMac:
    "https://github.com/stillspace/stillspace/releases/latest/download/Stillspace.dmg",
} as const;
