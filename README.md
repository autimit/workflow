# Skills

Skills for building agents and for keeping the code agents write clean. The skills are grouped into two tracks below. Every skill folder stays at the repository root.

The repository is in English. Every skill is a folder with `SKILL.md`. The frontmatter `name` matches the folder. The `description` says when to use the skill. A short reference file in the folder is a checklist or decision aid for that procedure.

## Agent Lifecycle

Six skills for taking one agent from a proposed use case to a system someone owns in production. Run them in order. Each skill expects the artifacts of the one before it, and each one says when to stop.

These are procedures to run, drawn from published Anthropic guidance on taking an agent from an idea through production and on choosing an agent architecture.

### Order

| Order | Skill | What it decides or produces |
| --- | --- | --- |
| 1 | [choose-and-prepare-use-case](choose-and-prepare-use-case/SKILL.md) | Whether this should be an agent, and whether the organization is ready to build it |
| 2 | [discover-and-design-agent](discover-and-design-agent/SKILL.md) | The current workflow, the workflow with the agent in it, and signed acceptance criteria |
| 3 | [choose-agent-architecture](choose-agent-architecture/SKILL.md) | The simplest pattern that can meet the bar, and the model for the job |
| 4 | [design-tools-and-skills](design-tools-and-skills/SKILL.md) | Task-shaped tools, procedure skills, the runtime, and a prototype |
| 5 | [build-evals-and-improve-agent](build-evals-and-improve-agent/SKILL.md) | A frozen case set, graders, and a version that meets the acceptance criteria |
| 6 | [ship-and-maintain-agent](ship-and-maintain-agent/SKILL.md) | A smoke test, shadow mode, a go or no-go decision, rollout, and an owner |

Folder names are the skill names. File listings sort alphabetically, so use this table for sequence.

## Code & PR Hygiene

Two skills for finding and removing clutter in code, including code written by agents. They are independent of the lifecycle order and of each other.

| Skill | When to run it |
| --- | --- |
| [deslop-branch](deslop-branch/SKILL.md) | Before opening a pull request, on the diff of the current branch against its base branch |
| [slop-audit](slop-audit/SKILL.md) | For a periodic or one-off read-only review of a whole codebase, ending in a ranked report and a pull request plan |

## Layout

```
choose-and-prepare-use-case/
  SKILL.md
  checklist.md
discover-and-design-agent/
  SKILL.md
  requirements-and-acceptance.md
choose-agent-architecture/
  SKILL.md
  patterns.md
design-tools-and-skills/
  SKILL.md
  runtime.md
build-evals-and-improve-agent/
  SKILL.md
  case-set-rules.md
ship-and-maintain-agent/
  SKILL.md
  go-live-checklist.md
deslop-branch/
  SKILL.md
  slop-catalog.md
slop-audit/
  SKILL.md
  refute-checklist.md
```

## How to use them

1. Start at `choose-and-prepare-use-case` for every proposal, including a proposal that already has a prototype.
2. Stop when a skill's outcome says to stop or to delay. Assign a build team only after both checkpoints in the first skill pass.
3. Carry the written artifacts forward: the requirements document, the acceptance criteria, the architecture decision, the tool and skill list, the frozen case set, and the go-live record.
4. When a later change touches the agent, return to the skill that owns that change. A procedure change goes through `ship-and-maintain-agent` so the agent instructions change with it. A prompt, tool, or model change goes through `build-evals-and-improve-agent` before release.
5. Run `deslop-branch` on a branch before it goes to review. Run `slop-audit` when a whole codebase needs review, and wait for the owner's approval before acting on its report.

The build itself is rarely what takes the longest. Access, environments, expert time, scope, and sign-off are. The first skill starts that work on day one so it can run in parallel with later skills.
