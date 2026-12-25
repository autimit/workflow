import { type CallToolResult, McpServer } from "@modelcontextprotocol/server";
import * as z from "zod";
import { version } from "../package.json";
import { content } from "./generated/content.ts";
import { KINDS, searchWorkflow } from "./search.ts";
import type { MarkdownDocument } from "./types.ts";

const annotations = { readOnlyHint: true, openWorldHint: false };

export function createServer(): McpServer {
  const server = new McpServer(
    { name: "autimit-workflow", version },
    {
      // The content is fixed at build time, so clients have no list changes to subscribe to.
      capabilities: { tools: { listChanged: false } },
      instructions:
        "Engineering skills, rules, and templates from Autimit. List or search first, then read the item you need by name.",
    },
  );

  server.registerTool(
    "list_skills",
    {
      description: "List every skill with its description and the reference files in its folder.",
      annotations,
    },
    () =>
      json(
        content.skills.map(({ name, description, files }) => ({
          name,
          description,
          files: files.map((file) => file.path),
        })),
      ),
  );

  server.registerTool(
    "get_skill",
    {
      description: "Read a skill. Returns SKILL.md, or one of the skill's reference files when `file` is set.",
      inputSchema: z.object({
        name: z.string().describe("Skill name from list_skills"),
        file: z.string().optional().describe("Reference file from list_skills. Defaults to SKILL.md"),
      }),
      annotations,
    },
    ({ name, file = "SKILL.md" }) => {
      const skill = content.skills.find((candidate) => candidate.name === name);
      if (!skill) {
        return notFound("skill", name, content.skills.map((candidate) => candidate.name));
      }
      if (file === "SKILL.md") {
        return text(skill.content);
      }
      // Only paths recorded at build time can match, so traversal such as "../commit/SKILL.md" is rejected.
      const reference = skill.files.find((candidate) => candidate.path === file);
      return reference
        ? text(reference.content)
        : notFound(`file in skill "${name}"`, file, ["SKILL.md", ...skill.files.map((candidate) => candidate.path)]);
    },
  );

  registerDocumentTools(server, "rule", content.rules);
  registerDocumentTools(server, "template", content.templates);

  server.registerTool(
    "search_workflow",
    {
      description:
        "Case-insensitive search across skills, rules, and templates. Returns files that contain every word of the query, with short snippets.",
      inputSchema: z.object({
        query: z.string().trim().min(1).max(200).describe("Words to look for"),
        kind: z.enum(KINDS).optional().describe("Limit the search to one kind of content"),
      }),
      annotations,
    },
    ({ query, kind }) => json(searchWorkflow(content, query, kind)),
  );

  return server;
}

function registerDocumentTools(server: McpServer, kind: "rule" | "template", documents: MarkdownDocument[]): void {
  server.registerTool(
    `list_${kind}s`,
    { description: `List every ${kind} with its title.`, annotations },
    () => json(documents.map(({ name, title }) => ({ name, title }))),
  );

  server.registerTool(
    `get_${kind}`,
    {
      description: `Read a ${kind} as Markdown.`,
      inputSchema: z.object({ name: z.string().describe(`Name from list_${kind}s`) }),
      annotations,
    },
    ({ name }) => {
      const document = documents.find((candidate) => candidate.name === name);
      return document
        ? text(document.content)
        : notFound(kind, name, documents.map((candidate) => candidate.name));
    },
  );
}

function text(value: string): CallToolResult {
  return { content: [{ type: "text", text: value }] };
}

function json(value: unknown): CallToolResult {
  return text(JSON.stringify(value, null, 2));
}

function notFound(label: string, requested: string, available: string[]): CallToolResult {
  return {
    ...text(`Unknown ${label}: ${JSON.stringify(requested.slice(0, 100))}. Available: ${available.join(", ")}`),
    isError: true,
  };
}
