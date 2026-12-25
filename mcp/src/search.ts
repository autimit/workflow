import type { WorkflowContent } from "./types.ts";

export const KINDS = ["skills", "rules", "templates"] as const;
export type Kind = (typeof KINDS)[number];

export interface SearchResult {
  kind: Kind;
  name: string;
  /** Set for skills only. Pass it to get_skill to read the matching file. */
  file?: string;
  snippets: string[];
}

const MAX_SNIPPETS = 3;
const SNIPPET_LENGTH = 160;

/** Returns every file whose name or text contains all words of the query, ignoring case. */
export function searchWorkflow(content: WorkflowContent, query: string, kind?: Kind): SearchResult[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) {
    return [];
  }
  return listSearchableFiles(content)
    .filter((entry) => kind === undefined || entry.kind === kind)
    .filter(({ name, file = "", text }) => countMatches(`${name}\n${file}\n${text}`, terms) === terms.length)
    .map(({ text, ...entry }) => ({ ...entry, snippets: findSnippets(text, terms) }));
}

function listSearchableFiles(content: WorkflowContent): (Omit<SearchResult, "snippets"> & { text: string })[] {
  return [
    ...content.skills.flatMap(({ name, content: text, files }) => [
      { kind: "skills" as const, name, file: "SKILL.md", text },
      ...files.map((file) => ({ kind: "skills" as const, name, file: file.path, text: file.content })),
    ]),
    ...content.rules.map(({ name, content: text }) => ({ kind: "rules" as const, name, text })),
    ...content.templates.map(({ name, content: text }) => ({ kind: "templates" as const, name, text })),
  ];
}

function countMatches(text: string, terms: string[]): number {
  const lower = text.toLowerCase();
  return terms.filter((term) => lower.includes(term)).length;
}

/** Picks the lines that match the most words, in file order when tied. */
function findSnippets(text: string, terms: string[]): string[] {
  return text
    .split("\n")
    .map((line) => ({ line: line.trim(), matches: countMatches(line, terms) }))
    .filter(({ matches }) => matches > 0)
    .sort((a, b) => b.matches - a.matches)
    .slice(0, MAX_SNIPPETS)
    .map(({ line }) => shorten(line, terms));
}

function shorten(line: string, terms: string[]): string {
  if (line.length <= SNIPPET_LENGTH) {
    return line;
  }
  const lower = line.toLowerCase();
  const firstMatch = Math.min(...terms.map((term) => lower.indexOf(term)).filter((index) => index >= 0));
  const start = Math.max(0, Math.min(firstMatch - SNIPPET_LENGTH / 4, line.length - SNIPPET_LENGTH));
  const end = start + SNIPPET_LENGTH;
  return `${start > 0 ? "..." : ""}${line.slice(start, end).trim()}${end < line.length ? "..." : ""}`;
}
