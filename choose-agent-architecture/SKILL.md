---
name: choose-agent-architecture
description: >-
  Use when the target workflow is known and the team must choose how the
  agent is structured. Start with the simplest design and add complexity
  only when a measured result shows a gain. Choose among a single agent
  with specialized skills, sequential flow, parallel flow, routing,
  orchestrator with specialists, and evaluator-optimizer. Choose the
  model by capability, speed, and cost.
---

# Choose the agent architecture

Pick the simplest pattern that can meet the acceptance criteria for the workflow from `discover-and-design-agent`. Record the choice against [patterns.md](patterns.md).

Successful builds match complexity to the work. They add a heavier pattern only when measurement shows a gain. A simple system spends fewer tokens, is easier to debug, and produces metrics that tie to the business outcome.

## 1. Answer four questions before naming a pattern

1. **How much control is required?** High control, where someone must explain a specific decision to an auditor or an executive, starts with a single agent or a sequential flow. Moderate control, where flexibility and oversight are both required, can support an orchestrator with specialists. Low control, such as open research, is where the guide discusses collaborative agents. This skill still chooses among the six patterns below.
2. **How complex is the domain?** One repeatable domain stays with a single agent. Several domains whose steps can be mapped use a sequential or parallel flow. Open-ended work that needs several perspectives is the case for specialists.
3. **What are the resources?** The architecture guide plans on multi-agent runs using roughly 10 to 15 times the tokens of a single agent. Do that math on your volume, then measure the real cost. Under time pressure, ship a single agent and leave a path to add pieces later. A long-lived program designs the first agent so later agents can be added behind the same user experience.
4. **How deep is the expertise?** One domain with an established procedure uses a single agent and specialized skills. Several domains that must coordinate use specialists, each with the skills for its part.

## 2. Start with one agent and specialized skills

Default to a single agent. Give it skills for the procedures and the domains it must know. Skills are the first way to raise accuracy. Move to a multi-agent pattern when a measured trial shows that skills on one agent still miss the bar.

A single agent runs a loop: it takes the task, plans, uses tools, observes the result, and adjusts until the task is done or it hits a stop such as human review. Its components are a model, a prompt that defines the role, tools, and skills. That is enough for open-ended work whose step count is unknown in advance, and for one domain with a clear procedure.

## 3. Add a pattern only for a measured gap

Run the simpler design on real cases from the workflow. Read the traces. Add the next pattern only when the traces show a specific gap the simpler design cannot close, and a trial of the added pattern improves that gap on the same cases inside the cost budget.

Choose among these six. When to use each one, and when to leave it, is in [patterns.md](patterns.md).

| Pattern | What it adds |
| --- | --- |
| Single agent with specialized skills | One loop, with procedure packages for the domain |
| Sequential flow | Fixed stages handed off in order, each call an easier task |
| Routing | A classification step that sends the case to the path that fits |
| Parallel flow | Independent work at the same time, then a merge |
| Orchestrator with specialists | A supervisor delegates to specialists and combines the results |
| Evaluator-optimizer | A generator and an evaluator loop until the criteria are met |

Combinations are allowed when the business value covers the extra cost. Typical ones from the guide: an orchestrator whose specialists run parallel checks inside their own domain; a sequence that routes a simple case to a light agent and a hard case to a heavier team; a single agent that escalates an edge case. Combine patterns for a measured gap. A combination still has to beat the simpler design on the same cases.

The guide also describes peer-to-peer collaboration and agents created at runtime. Treat both as out of scope for a first design. Dynamic creation is described there as experimental. Peer-to-peer coordination brings communication cost and behavior that is hard to predict.

## 4. Choose the model by capability, speed, and cost

Balance the three. Match the model to the task.

- Use the most capable model for work such as multi-agent coding or complex analysis.
- Use a faster, lighter model for high-volume straightforward work, such as ordinary support tickets or extracting fields from forms.
- A simple task on the most capable model is slower and more expensive. At hundreds or thousands of requests, that gap compounds.

The same workflow can use a stronger model on the judgment step and a lighter model on extraction or classification. Record the choice per step, with the reason.

Keep the design modular so the model, the prompts, and the tools can change without a new architecture. Put prompts in shared configuration. Keep tools as separate modules. Assemble each agent from the tools and skills its task needs.

## 5. Write the decision

Record:

- The pattern, and the simpler patterns that were tried or rejected
- The measured gap that justified any added complexity, or the reason the single agent is enough
- The model for each step, with capability, speed, and cost
- What would trigger a later move to the next pattern

An evolution path from the guide, for orientation: one agent for a narrow inquiry, then routing by case type, then specialists that share context, then an orchestrator across neighboring systems, then an evaluator for quality. Move along that path when measurement says to move.

## Done when

The architecture decision names one of the six patterns, or a stated combination, and ties every added agent to a measured gap. The model for each step is chosen for capability, speed, and cost. The decision is attached to the requirements document.

Next skill: `design-tools-and-skills`.
