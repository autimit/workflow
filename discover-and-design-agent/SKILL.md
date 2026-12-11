---
name: discover-and-design-agent
description: >-
  Use after a use case has passed both prioritization checkpoints, when
  the team must learn how the work is done today and design the agent
  workflow. Start the agent requirements document on day one and use its
  gaps to guide conversations. Record the current workflow, redesign the
  flow with the agent in it, and define triggers, tools, decision points,
  and escalation. Agree acceptance criteria with the approver before the
  build: accuracy targets, critical errors, human review, what the agent
  may read and write, and business metrics.
---

# Discover and design the agent

Turn a use case that has already passed prioritization into a requirements document, a redesigned workflow, and acceptance criteria the approver has signed. Use [requirements-and-acceptance.md](requirements-and-acceptance.md) as the working document.

Discovery and design run together. Each one sharpens the other.

## 1. Open the requirements document on day one

Start the agent requirements document before most sections can be filled in. The empty sections are the agenda for each conversation with the people who do the work. An open-ended interview spends their hour badly.

In most organizations the real procedure is unwritten, and the written one is often out of date. It lives with people who have little spare time.

Discovery moves faster when these are already true:

- Operating procedures exist.
- Edge cases are described in words.
- One business owner settles conflicting accounts.
- Subject-matter experts have review time set aside.
- Sessions are recorded, and the team reviews the recordings, so experts are not asked to repeat themselves.

Give the document these sections:

- Business problem and impact
- Current-state workflow
- Proposed agent scope
- Guardrails and human review
- Evaluation and success criteria
- Security and governance
- Roles, risks, and timeline

Every risk and dependency in those sections gets an owner and time to resolve it while the agent is built. The same gap, found the week before go-live, is what pushes the date out.

Read the draft for scope. A scope that is too narrow will not scale. A scope that is too wide will not be feasible to build. By the end of discovery, this document is what the design starts from.

## 2. Record the current workflow

Run deep-dive sessions with the subject-matter experts and the engineers. Watch the work from the trigger to done. Capture each step and the systems and tools that step uses.

Record the baseline: volume, cycle time, error rate, and the quality measure the team already uses. Those numbers are the value baseline for the use case.

Write the current state at a level of detail the experts can check line by line.

## 3. Redesign the flow with the agent in it

Reimagine the process before drawing the agent. Ask what the end-to-end workflow should look like once an agent is in it. Some steps disappear, some are added, and the order itself may change.

Plan early how the new process meets the neighboring workflows that depend on it.

The target state names:

- The steps the agent takes
- The steps that stay with people
- What those people will do differently
- Where a person reviews the agent's work
- What happens to a case the agent cannot handle

Write the target state at the same depth as the current state. The experts lay the two side by side and confirm that nothing they do today was dropped.

## 4. Define triggers, tools, decision points, and escalation

On the target workflow, name:

- **Trigger.** A schedule, an event from an upstream system, or a user request.
- **Tools.** The reads and writes each step needs. `design-tools-and-skills` decides the shape of those tools.
- **Decision points.** Where the agent must interpret context, ambiguity, or policy.
- **Escalation.** Where a case goes when the agent cannot handle it, and how a person overrides the agent.

Note where the work might split across sub-agents. Choose that split in `choose-agent-architecture`. Add an agent only when that skill shows a measured reason.

## 5. Agree the acceptance criteria before the build

Write the criteria with the people who will sign off, and get that agreement before the build starts. A bar that keeps moving is a common reason a go-live slips.

- **Accuracy targets.** How they are measured, including sample coverage and how regression tests will run. Treat a specific number as a starting point. Adjust it after experiments on real data, because the achievable level is often unknown until then. Lock the targets before production testing.
- **Critical errors.** A short list, agreed with risk and compliance, of mistakes the agent must never make, or that must always be caught. Tier the risks so each tier can have its own accuracy target.
- **Human review.** The checkpoints on high-risk or irreversible actions.
- **Read and write rights.** Which systems and data the agent may read, which it may write, and what stays human-only.
- **Interaction.** How the agent is triggered, where people see its output, and how they escalate or override it.
- **Business metrics.** The leading and lagging measures, and how each one will be baselined against the discovery numbers.

Meeting the bar is what allows go-live. The team may keep improving the agent after it is live. The bar is a gate, and later improvement is still allowed.

## Done when

The requirements document can be designed from. Current and target workflows are at the same depth, and the experts have confirmed that nothing they do today was dropped. Triggers, tools, decision points, and escalation are named. The approver has signed the acceptance criteria. Quality targets are marked provisional until the first real experiments, with a date to lock them before production testing.

Next skill: `choose-agent-architecture`.
