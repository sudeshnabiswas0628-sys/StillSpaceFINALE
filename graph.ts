/**
 * @stillspace/shared — graph.ts
 *
 * Pure functions to compute the knowledge graph from a set of notes. The Rust
 * core does this authoritatively on cold start; the desktop store re-runs it
 * incrementally on every edit for instant graph feedback.
 */

import type { Graph, GraphEdge, GraphNode, Note } from "./types.ts";
import { extractWikilinks, slugify, wikilinkToId } from "./markdown.ts";

export interface BuildGraphResult {
  graph: Graph;
  /** Note ids that were referenced but don't exist yet (broken links). */
  orphans: string[];
}

/** Build the full bidirectional graph from notes. O(N·L). */
export function buildGraph(notes: Note[]): BuildGraphResult {
  const idToNote = new Map<Note["id"], Note>();
  for (const n of notes) idToNote.set(n.id, n);

  const degree = new Map<string, number>();
  const edgeKey = new Set<string>();
  const edges: GraphEdge[] = [];
  const orphans = new Set<string>();

  const bump = (id: string) => degree.set(id, (degree.get(id) ?? 0) + 1);
  const addEdge = (source: string, target: string) => {
    // Deduplicate undirected edges using a canonical key.
    const key = source < target ? `${source}\0${target}` : `${target}\0${source}`;
    if (edgeKey.has(key)) return;
    edgeKey.add(key);
    edges.push({ source, target });
    bump(source);
    bump(target);
  };

  for (const note of notes) {
    for (const target of extractWikilinks(note.body)) {
      const targetId = wikilinkToId(target);
      if (!idToNote.has(targetId)) orphans.add(targetId);
      // Never self-loop.
      if (targetId !== note.id) addEdge(note.id, targetId);
    }
  }

  const nodes: GraphNode[] = notes.map((n) => ({
    id: n.id,
    label: n.title,
    degree: degree.get(n.id) ?? 0,
  }));

  return {
    graph: { nodes, edges },
    orphans: [...orphans].map((o) => slugify(o)),
  };
}
