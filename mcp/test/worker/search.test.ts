import { expect, it } from "vitest";
import { searchWorkflow } from "../../src/search.ts";
import type { WorkflowContent } from "../../src/types.ts";

function withRule(text: string): WorkflowContent {
  return { skills: [], rules: [{ name: "sample-rule", title: "Sample", content: text }], templates: [] };
}

it("requires every word, in any order and on any line", () => {
  const content = withRule("# Sample\nAlpha here\nBeta there");
  expect(searchWorkflow(content, "beta ALPHA")).toHaveLength(1);
  expect(searchWorkflow(content, "alpha gamma")).toEqual([]);
});

it("treats special characters as plain text", () => {
  const content = withRule("# Sample\nRun a.b(c)*");
  expect(searchWorkflow(content, "a.b(c)*")).toHaveLength(1);
  expect(searchWorkflow(content, "a.b(c).*")).toEqual([]);
});

it("matches names even when the text does not match", () => {
  expect(searchWorkflow(withRule("# Other"), "sample-rule")).toEqual([
    { kind: "rules", name: "sample-rule", snippets: [] },
  ]);
});

it("returns at most three snippets, best match first", () => {
  const content = withRule("alpha 1\nalpha 2\nalpha 3\nalpha beta");
  expect(searchWorkflow(content, "alpha beta")[0]?.snippets).toEqual(["alpha beta", "alpha 1", "alpha 2"]);
});

it("shortens long lines around the match", () => {
  const snippet = searchWorkflow(withRule(`${"x".repeat(500)} needle ${"y".repeat(500)}`), "needle")[0]?.snippets[0];
  expect(snippet).toMatch(/^\.\.\.x+ needle y+\.\.\.$/);
  expect(snippet?.length).toBeLessThanOrEqual(166);
});
