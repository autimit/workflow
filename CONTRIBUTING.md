# Contributing

Thanks for helping improve this workflow. Keep changes small, in English, and easy for an agent to follow.

## Directory layout

| Folder | Content |
| --- | --- |
| `skills/<skill-name>/` | One skill: a required `SKILL.md` and optional reference files |
| `rules/<rule-name>.md` | One engineering rule |
| `templates/<template-name>.md` | One Markdown template |
| `mcp/` | The MCP server that serves the three folders above |

Do not add skills, rules, or templates at the repository root.

## Add a skill

Create `skills/<skill-name>/SKILL.md`. Optional short reference checklists can sit next to it, for example `skills/deslop/slop-catalog.md`. Every file in the folder must be a UTF-8 `.md` file.

`SKILL.md` starts with YAML frontmatter:

- `name` matches the folder name.
- `name` is kebab-case.
- `description` explains when an agent should trigger the skill.

## Add a rule or template

Create `rules/<rule-name>.md` or `templates/<template-name>.md`:

- Only `.md` files are allowed in these folders, without subfolders.
- The file name is kebab-case. It becomes the name used by `get_rule` and `get_template`.
- The file has a level-one heading. It becomes the title shown by `list_rules` and `list_templates`.
- Rules are short and practical. State what to do, and why when it is not obvious.
- Templates mark the text to replace with square brackets, for example `[title]`.

Also add the new skill, rule, or template to the tables and layout in [README.md](README.md).

## Regenerate and test the MCP index

The MCP server bundles all content into a generated index. After changing anything in `skills/`, `rules/`, `templates/`, or `mcp/`, run:

```bash
cd mcp
npm ci
npm run check
```

This regenerates the index, type-checks, runs the tests, and builds the Worker without deploying it. The generator stops with the file path and the reason when content breaks the rules above.

To rebuild only the index, run `npm run generate`. The output, `mcp/src/generated/content.ts`, is ignored by Git. Do not edit or commit it.

When you change a tool, update its tests in `mcp/test/worker/` and the tools table in [README.md](README.md).

## Writing style

Write direct procedures an agent can run. Skip filler. Do not include secrets, tokens, emails, or company-private references.

## Pull requests

Open one skill, rule, template, or focused change per pull request. Follow [rules/git-and-prs.md](rules/git-and-prs.md). Describe what the change does and why. Link related files with relative paths that resolve in the repository.
