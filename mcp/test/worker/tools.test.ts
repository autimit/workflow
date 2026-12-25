import type { Client } from "@modelcontextprotocol/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { content } from "../../src/generated/content.ts";
import type { SearchResult } from "../../src/search.ts";
import { connect, PROTOCOLS } from "./helpers.ts";

describe.each(PROTOCOLS)("MCP %s", (protocol) => {
  let client: Client;

  beforeAll(async () => {
    client = await connect(protocol);
  });

  afterAll(() => client.close());

  async function call(name: string, args: Record<string, unknown> = {}): Promise<{ text: string; isError: boolean }> {
    const result = await client.callTool({ name, arguments: args });
    const block = result.content[0];
    if (block?.type !== "text") {
      throw new Error(`${name} did not return text`);
    }
    return { text: block.text, isError: result.isError === true };
  }

  async function callJson<T = unknown>(name: string, args?: Record<string, unknown>): Promise<T> {
    const { text, isError } = await call(name, args);
    expect(isError).toBe(false);
    return JSON.parse(text);
  }

  it("negotiates the requested protocol version", () => {
    expect(client.getNegotiatedProtocolVersion()).toBe(protocol);
  });

  it("does not advertise tool list changes", () => {
    expect(client.getServerCapabilities()?.tools).toEqual({ listChanged: false });
  });

  it("exposes exactly the seven documented tools as read-only", async () => {
    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name).sort()).toEqual([
      "get_rule",
      "get_skill",
      "get_template",
      "list_rules",
      "list_skills",
      "list_templates",
      "search_workflow",
    ]);
    expect(tools.every((tool) => tool.annotations?.readOnlyHint)).toBe(true);
  });

  describe("list_skills", () => {
    it("returns names, descriptions, and reference files", async () => {
      const skills = await callJson("list_skills");
      expect(skills).toHaveLength(content.skills.length);
      expect(skills).toContainEqual({
        name: "deslop",
        description: expect.stringContaining("Use before opening a pull request"),
        files: ["slop-catalog.md"],
      });
    });
  });

  describe("get_skill", () => {
    const deslop = content.skills.find(({ name }) => name === "deslop");

    it.each([{ name: "deslop" }, { name: "deslop", file: "SKILL.md" }])("returns SKILL.md for %o", async (args) => {
      expect(await call("get_skill", args)).toEqual({ text: deslop?.content, isError: false });
    });

    it("returns a reference file", async () => {
      expect(await call("get_skill", { name: "deslop", file: "slop-catalog.md" })).toEqual({
        text: deslop?.files[0]?.content,
        isError: false,
      });
    });

    it.each([
      "../commit/SKILL.md",
      "../../README.md",
      "..\\commit\\SKILL.md",
      "%2e%2e/commit/SKILL.md",
      "./slop-catalog.md",
      "/etc/passwd",
      "missing.md",
      "",
    ])("rejects the file path %j", async (file) => {
      const { text, isError } = await call("get_skill", { name: "deslop", file });
      expect(isError).toBe(true);
      expect(text).toBe(
        `Unknown file in skill "deslop": ${JSON.stringify(file)}. Available: SKILL.md, slop-catalog.md`,
      );
    });

    it.each(["missing", "../skills/deslop", "__proto__", "constructor"])("rejects the skill name %j", async (name) => {
      const { text, isError } = await call("get_skill", { name });
      expect(isError).toBe(true);
      expect(text).toContain("Unknown skill");
    });
  });

  describe.each([
    { kind: "rule", documents: content.rules, sample: "security-hygiene" },
    { kind: "template", documents: content.templates, sample: "rfc" },
  ])("$kind tools", ({ kind, documents, sample }) => {
    it("lists names and titles", async () => {
      expect(await callJson(`list_${kind}s`)).toEqual(documents.map(({ name, title }) => ({ name, title })));
    });

    it("reads a document", async () => {
      expect(await call(`get_${kind}`, { name: sample })).toEqual({
        text: documents.find(({ name }) => name === sample)?.content,
        isError: false,
      });
    });

    it.each(["missing", "../README", `../${kind}s/${sample}`, "__proto__"])("rejects the name %j", async (name) => {
      const { text, isError } = await call(`get_${kind}`, { name });
      expect(isError).toBe(true);
      expect(text).toContain(`Unknown ${kind}`);
    });
  });

  describe("search_workflow", () => {
    it("ignores case and searches every kind", async () => {
      const lower = await callJson<SearchResult[]>("search_workflow", { query: "pull request" });
      const upper = await callJson<SearchResult[]>("search_workflow", { query: "PULL REQUEST" });
      expect(upper).toEqual(lower);
      expect(new Set(lower.map((result) => result.kind))).toEqual(new Set(["skills", "rules", "templates"]));
    });

    it.each(["skills", "rules", "templates"])("filters by kind %s", async (kind) => {
      const results = await callJson<SearchResult[]>("search_workflow", { query: "pull request", kind });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((result) => result.kind === kind)).toBe(true);
    });

    it("returns a file that get_skill can read", async () => {
      const results = await callJson<SearchResult[]>("search_workflow", { query: "slop catalog", kind: "skills" });
      const reference = results.find((result) => result.file === "slop-catalog.md");
      expect(reference).toMatchObject({ kind: "skills", name: "deslop" });
      expect((await call("get_skill", { name: reference?.name, file: reference?.file })).isError).toBe(false);
    });

    it("returns an empty list when nothing matches", async () => {
      expect(await callJson<SearchResult[]>("search_workflow", { query: "zzz-no-such-text" })).toEqual([]);
    });

    it.each([{ query: "   " }, { query: "x".repeat(201) }, { query: "git", kind: "secrets" }])(
      "rejects invalid input",
      async (args) => {
        expect((await call("search_workflow", args)).isError).toBe(true);
      },
    );
  });
});
