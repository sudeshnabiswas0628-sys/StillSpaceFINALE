/**
 * @stillspace/shared — markdown.ts
 *
 * Pure, dependency-free helpers for parsing the bits of markdown we care about
 * on the client (headings, wikilinks, slugification). The Rust core is the
 * authoritative parser for on-disk I/O; these mirror its behavior for instant
 * UI feedback without a round-trip.
 */

import type { Heading, NoteId } from "./types.ts";

/** RFC 3986-friendly slug. Matches the Rust `slug::slugify` output. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const HEADING_RE = /^(#{1,3})\s+(.+?)\s*#*\s*$/;
const WIKILINK_RE = /\[\[([^\]\n]+?)\]\]/g;
const TAG_RE = /(?:^|\s)#([a-z0-9][a-z0-9-_]*)/gi;

/** Extract H1–H3 headings with stable anchor ids. */
export function parseHeadings(body: string): Heading[] {
  const out: Heading[] = [];
  const seen = new Set<string>();
  for (const line of body.split("\n")) {
    const m = HEADING_RE.exec(line);
    if (!m || !m[1] || !m[2]) continue;
    const level = m[1].length as 1 | 2 | 3;
    const text = m[2].trim();
    let id = slugify(text);
    while (seen.has(id)) id += `-${out.length}`;
    seen.add(id);
    out.push({ id, level, text });
  }
  return out;
}

/** Extract wikilink targets. Trims alias syntax `[[target|alias]]`. */
export function extractWikilinks(body: string): string[] {
  const targets = new Set<string>();
  for (const match of body.matchAll(WIKILINK_RE)) {
    const raw = match[1];
    if (!raw) continue;
    const target = raw.split("|")[0]?.trim();
    if (target) targets.add(target);
  }
  return [...targets];
}

/** Extract inline `#tags`. */
export function extractTags(body: string): string[] {
  const tags = new Set<string>();
  for (const match of body.matchAll(TAG_RE)) {
    const tag = match[1];
    if (tag) tags.add(tag.toLowerCase());
  }
  return [...tags];
}

/** Resolve a wikilink target to a NoteId using the same rule as the Rust core. */
export function wikilinkToId(target: string): NoteId {
  return slugify(target);
}
