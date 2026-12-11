# Agent requirements and acceptance criteria

Working document for `discover-and-design-agent`. Open it on day one. Empty sections are the agenda for the next session with the people who do the work.

## Business problem and impact

Problem:

Who feels it:

Baseline (volume, cycle time, error rate, quality measure):

## Current-state workflow

Write each step at a depth the experts can check. Name the system or tool on the step.

| Step | Who does it today | System or tool | Decision or rule |
| --- | --- | --- | --- |
| | | | |

## Proposed scope

In:

Out:

Too narrow to scale, or too wide to build? Note the evidence:

## Target workflow, with the agent in it

| Step | Agent or person | What changes for the person | Review or escalation |
| --- | --- | --- | --- |
| | | | |

Neighboring workflows this must fit:

Expert confirmation that nothing they do today was dropped:

## Triggers, tools, decision points, escalation

Trigger:

Reads and writes by step:

Decision points (context, ambiguity, or policy):

Escalation and override:

Possible split across sub-agents (decide the pattern in `choose-agent-architecture`):

## Guardrails and human review

High-risk or irreversible actions that stay behind a person:

## Security and governance

Data the agent may read:

Data the agent may write:

What stays human-only:

Review path and owner:

## Roles, risks, and timeline

| Risk or dependency | Owner | Resolve by |
| --- | --- | --- |
| | | |

Business owner who settles disputed cases:

Subject-matter experts and their review time:

Engineer for connectors:

Executive sponsor:

## Acceptance criteria

Agree this section in writing with the approvers before the build starts.

| Criterion | Agreement | Provisional until | Lock before production testing |
| --- | --- | --- | --- |
| Accuracy targets, how measured, sample coverage, regression approach | | | |
| Critical errors, by risk tier, agreed with risk and compliance | | | |
| Human-review checkpoints | | | |
| Read rights, write rights, human-only actions | | | |
| Interaction: trigger, where output appears, escalate, override | | | |
| Leading and lagging business metrics, and the baseline for each | | | |

Approvers and date:
