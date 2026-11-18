import { CORPUS, type Entry } from "@/lib/corpus";

export type Depth = "glance" | "standard" | "deep";

export const DEPTHS: { id: Depth; label: string; hint: string; base: number; limit: number }[] = [
  { id: "glance", label: "Glance", hint: "Three closest", base: 1, limit: 3 },
  { id: "standard", label: "Standard", hint: "A short stack", base: 3, limit: 6 },
  { id: "deep", label: "Deep", hint: "The long cut", base: 8, limit: 10 },
];

export type Hit = {
  entry: Entry;
  score: number;
  passage: string;
};

export function tokenize(query: string): string[] {
  const raw = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);
  return [...new Set(raw)];
}

export function quote(query: string, depth: Depth): number {
  const depthRow = DEPTHS.find((d) => d.id === depth) ?? DEPTHS[1];
  const words = tokenize(query).filter((w) => w.length >= 3);
  const extra = Math.min(6, Math.max(0, words.length - 1));
  return depthRow.base + extra;
}

function scoreEntry(entry: Entry, tokens: string[]): number {
  if (tokens.length === 0) return 0;
  const title = entry.title.toLowerCase();
  const tags = entry.tags.join(" ");
  const lede = entry.lede.toLowerCase();
  const body = entry.body.toLowerCase();
  const facts = entry.facts.map((f) => `${f.k} ${f.v}`).join(" ").toLowerCase();
  const desk = `${entry.desk} ${entry.place}`.toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (title.includes(token)) score += 8;
    if (tags.includes(token)) score += 5;
    if (desk.includes(token)) score += 4;
    if (lede.includes(token)) score += 3;
    if (facts.includes(token)) score += 2;
    if (body.includes(token)) score += 1;
  }
  return score;
}

export function passageFor(text: string, tokens: string[]): string {
  const lower = text.toLowerCase();
  let at = -1;
  for (const token of tokens) {
    const i = lower.indexOf(token);
    if (i >= 0 && (at < 0 || i < at)) at = i;
  }
  if (at < 0) {
    const cut = text.slice(0, 180).trim();
    return text.length > 180 ? `${cut}…` : cut;
  }
  const start = Math.max(0, at - 70);
  const end = Math.min(text.length, at + 150);
  let slice = text.slice(start, end).trim();
  if (start > 0) slice = `…${slice}`;
  if (end < text.length) slice = `${slice}…`;
  return slice;
}

export function searchIndex(query: string, depth: Depth): Hit[] {
  const tokens = tokenize(query);
  const limit = DEPTHS.find((d) => d.id === depth)?.limit ?? 6;
  return CORPUS.map((entry) => ({
    entry,
    score: scoreEntry(entry, tokens),
    passage: passageFor(entry.body, tokens),
  }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit);
}

export function desksIn(hits: Hit[]): string[] {
  return [...new Set(hits.map((h) => h.entry.desk))];
}
