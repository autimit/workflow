import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { parseSkillFrontmatter, readWorkflowContent, renderModule } from "../../scripts/content.ts";

const SKILL = "---\nname: demo\ndescription: >-\n  Use when testing\n  the generator.\n---\n\n# Demo\n";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "workflow-content-"));
  await write("skills/demo/SKILL.md", SKILL);
  await write("rules/some-rule.md", "# Some rule\n\nText.\n");
  await write("templates/some-template.md", "# Some template\n");
});

afterEach(() => rm(root, { recursive: true }));

async function write(path: string, content: string | Uint8Array): Promise<void> {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

describe("readWorkflowContent", () => {
  it("reads skills, rules, and templates", async () => {
    expect(await readWorkflowContent(root)).toEqual({
      skills: [{ name: "demo", description: "Use when testing the generator.", content: SKILL, files: [] }],
      rules: [{ name: "some-rule", title: "Some rule", content: "# Some rule\n\nText.\n" }],
      templates: [{ name: "some-template", title: "Some template", content: "# Some template\n" }],
    });
  });

  it("lists nested reference files in a stable order", async () => {
    await write("skills/demo/z-notes.md", "z");
    await write("skills/demo/references/deep.md", "deep");
    const { skills } = await readWorkflowContent(root);
    expect(skills[0]?.files).toEqual([
      { path: "references/deep.md", content: "deep" },
      { path: "z-notes.md", content: "z" },
    ]);
  });

  it.each([".DS_Store", "Thumbs.db"])("ignores %s in every folder", async (file) => {
    const before = await readWorkflowContent(root);
    for (const folder of ["skills", "skills/demo", "rules", "templates"]) {
      await write(`${folder}/${file}`, new Uint8Array([0xff]));
    }
    expect(await readWorkflowContent(root)).toEqual(before);
  });

  it("normalizes Windows line endings", async () => {
    await write("skills/demo/SKILL.md", SKILL.replaceAll("\n", "\r\n"));
    const { skills } = await readWorkflowContent(root);
    expect(skills[0]?.content).toBe(SKILL);
  });

  it.each([
    "skills/demo/credentials.json",
    "skills/demo/.env",
    "skills/demo/references/credentials.json",
    "skills/demo/NOTES.MD",
    "skills/misplaced.md",
    "skills/.env",
    "rules/notes.txt",
    "rules/.env",
    "rules/UPPER.MD",
    "templates/credentials.json",
  ])("rejects the unexpected file %s", async (path) => {
    await write(path, "# Text\n");
    await expect(readWorkflowContent(root)).rejects.toThrow(`${join(root, path)}: unexpected`);
  });

  it.each(["rules", "templates"])("rejects a subdirectory in %s", async (folder) => {
    await write(`${folder}/nested/misplaced.md`, "# Misplaced\n");
    await expect(readWorkflowContent(root)).rejects.toThrow(`${join(root, folder, "nested")}: unexpected`);
  });

  it("names the file when its frontmatter is not valid YAML", async () => {
    await write("skills/demo/SKILL.md", "---\nname: demo\ndescription: Use when: broken\n---\n");
    await expect(readWorkflowContent(root)).rejects.toThrow("skills/demo/SKILL.md: invalid YAML frontmatter");
  });

  it.each([
    ["a skill folder without SKILL.md", "skills/empty/notes.md", "notes", "file not found"],
    ["a skill name that differs from its folder", "skills/other/SKILL.md", SKILL, "must match the folder name"],
    ["a reference file that is not text", "skills/demo/binary.md", new Uint8Array([0x89, 0xff]), "not a UTF-8 text file"],
    ["a rule without a heading", "rules/no-title.md", "Text only.\n", "missing a level-one heading"],
    ["a rule file name that is not kebab-case", "rules/Bad_Name.md", "# Title\n", "must be kebab-case"],
  ])("rejects %s", async (_case, path, content, message) => {
    await write(path, content);
    await expect(readWorkflowContent(root)).rejects.toThrow(message);
  });
});

describe("parseSkillFrontmatter", () => {
  it.each([
    ["missing frontmatter", "# Demo\n", "missing YAML frontmatter"],
    ["frontmatter that is not a mapping", "---\njust text\n---\n", "must be a YAML mapping"],
    ["an invalid name", "---\nname: Not Kebab\ndescription: Text\n---\n", '"name" must be kebab-case'],
    ["a missing description", "---\nname: demo\n---\n", '"description" must be a non-empty string'],
  ])("rejects %s", (_case, source, message) => {
    expect(() => parseSkillFrontmatter(source, "SKILL.md")).toThrow(message);
  });
});

describe("renderModule", () => {
  it("renders a typed module that round-trips the content", async () => {
    await write("rules/tricky.md", '# Tricky\n\n`code` ${value} "quotes" \\ backslash\n');
    const content = await readWorkflowContent(root);
    const source = renderModule(content);
    expect(source).toContain("export const content: WorkflowContent = ");

    const literal = source.slice(source.indexOf("= ") + 2, source.lastIndexOf(";"));
    expect(JSON.parse(literal)).toEqual(content);
  });
});

describe("this repository", () => {
  it("contains valid skills, rules, and templates", async () => {
    const content = await readWorkflowContent(join(import.meta.dirname, "../../.."));
    expect(content.skills.map(({ name }) => name)).toEqual(expect.arrayContaining(["audit-repo", "commit", "deslop"]));
    expect(content.rules.map(({ name }) => name)).toEqual(
      expect.arrayContaining(["code-review", "git-and-prs", "security-hygiene"]),
    );
    expect(content.templates.map(({ name }) => name)).toEqual(
      expect.arrayContaining(["bug-report", "pull-request", "rfc"]),
    );
  });
});
