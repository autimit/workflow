# autimit/skills

Open-source agent skills maintained by Autimit for keeping codebases and pull requests clean. Each skill is a folder with a `SKILL.md` procedure that an agent can follow.

## Skills

| Skill | When to run | What it produces |
| --- | --- | --- |
| [deslop](skills/deslop/SKILL.md) | Before opening a pull request, on the diff of the current branch against its base branch | A cleaned branch diff with behavior unchanged, plus a short report of what was removed, what was kept, and which checks ran |
| [audit-repo](skills/audit-repo/SKILL.md) | For a periodic or one-off read-only review of a whole codebase | A ranked report of bugs and removable clutter, plus a plan of small pull requests |
| [commit](skills/commit/SKILL.md) | When work is ready to commit, to run quality checks and write a focused Conventional Commit | A verified commit with only the intended files staged, a clear why-focused message, and reported check results |

## Installation

Skills CLI:

```bash
npx skills add autimit/skills
```

Manual install: copy the desired folder(s) from `skills/` into your agent's skills directory, for example `.cursor/skills/`, `.claude/skills/`, or `~/.agents/skills/`.

## Repository layout

```
skills/
  deslop/
    SKILL.md
    slop-catalog.md
  audit-repo/
    SKILL.md
    refute-checklist.md
  commit/
    SKILL.md
README.md
CONTRIBUTING.md
LICENSE
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
