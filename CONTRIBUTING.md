# Contributing

Thanks for helping improve these skills. Keep changes small, in English, and easy for an agent to follow.

## Directory layout

Each skill lives in `skills/<skill-name>/`. The folder must contain `SKILL.md`. Optional short reference checklists can sit next to it, for example `skills/deslop/slop-catalog.md`.

Do not add skills at the repository root.

## Frontmatter

`SKILL.md` starts with YAML frontmatter:

- `name` matches the folder name.
- `name` is kebab-case.
- `description` explains when an agent should trigger the skill.

## Writing style

Write direct procedures an agent can run. Skip filler. Do not include secrets, tokens, emails, or company-private references.

## Pull requests

Open one skill or one focused change per pull request. Describe what the change does and why. Link related files with relative paths that resolve in the repository.
