---
name: design-tools-and-skills
description: >-
  Use when the architecture is chosen and the team must design how the
  agent reaches company systems and how it follows the work procedure.
  Group tools by system and shape them around the agent's tasks rather
  than copying every endpoint. Put the procedure in skills, as modular
  packages that can call other skills. Specify the runtime: isolation,
  credentials, network access, and observability of traces, tool calls,
  and cost.
---

# Design tools and skills

Shape the tools and the procedure packages for the architecture from `choose-agent-architecture`, and specify the runtime they run in. The acceptance criteria from `discover-and-design-agent` bound what the agent may read and write.

## 1. Reuse a platform when one already exists

On a first build, design the connectors, the runtime, and the surrounding infrastructure with this use case. They are hard to get right in the abstract. After that, the same business unit reuses them.

One shared platform per enterprise or business unit works. A new platform per use case does not. A shared runtime and a shared connector gateway are what cut the time spent here on the next agent.

## 2. Group tools by system and shape them around the task

List the reads and writes each step needs.

Group them into servers, usually one server per source system.

Design each tool around a task the agent performs. Give the agent a tool that finishes the step. An endpoint-for-endpoint copy of the API forces the agent through calls that exist only because the API was mirrored.

Keep tools as separate reusable modules. When a response can be large, give the tool pagination, range selection, filtering, and truncation, with sensible defaults. Cap a response so it cannot exhaust the context. The architecture guide suggests a cap on the order of 25,000 tokens.

Write the tool list as: system, task the agent is doing, read or write, and what the tool returns.

## 3. Put the work procedure in skills

A skill is a modular package the agent loads when the case needs it. It holds the procedure, the domain checks, and the tool sequence. Put that knowledge in the skill. A single prompt that tries to hold every procedure becomes the thing nobody can update.

A skill may call another skill. A compliance skill can call a document skill, which can call an extraction skill. That is a hierarchy of capability, built from small packages.

Use a skill for:

- Domain expertise the base model does not have
- A procedure the organization has already refined
- A specialized integration with a database, an API, or an internal system
- Industry practice and compliance checks

On a single agent, skills extend that agent. On a design with specialists, each specialist gets the skills for its part. Update a skill on its own, without rewriting the agent. Share a skill across agents when they follow the same procedure.

## 4. Specify the runtime

The runtime is the sandbox where the agent runs and where its tools execute. Fill in [runtime.md](runtime.md).

- **Isolation.** The agent and its tools run in a sandbox. Someone owns container lifecycle and session-state storage.
- **Credentials.** Test credentials and production credentials stay apart. Each tool receives only the access the acceptance criteria allow. The agent identity matches those entitlements. Credential handling stays in the runtime, outside the skill text, the prompt, and the case set.
- **Network access.** Only the network paths confirmed during readiness are open. The test environment uses paths that mirror production.
- **Observability.** A run can be traced. Each tool call is visible. Cost is visible. A trace shows the prompt chain, the decision path, the retrieved context, the tool calls, the intermediate results, and the token use. When several agents are involved, the trace also shows delegation and how results were combined. A stack trace is the wrong tool for a failure whose decision happened inside the model. Runs differ from each other, so the trace is the record.

Decide where the runtime lives from constraints you already have: where the data is allowed to go, what the platform team already operates, who maintains the agent after handover, and how much infrastructure the team can operate. The guide's three placements are a runtime hosted by the model vendor, a third-party host, or your own infrastructure, including a managed harness running on premises. Choose from those constraints.

Set the runtime up early. Container lifecycle, session state, and tracing are what make the later production setup shorter.

## 5. Show a prototype to the people who do the work

Build a day-zero prototype from the written procedure and the requirements document. Include the system prompt, the skills, the tools, and the knowledge the agent draws on. These are the same pieces later improvement will change.

Experts comment on a working prototype much faster than on a written specification, and the sponsor can see progress. After they react, build the first working version on the runtime you specified.

## Done when

Tools are grouped by source system and named for tasks. Skills hold the procedure and call other skills where the workflow needs that. The runtime record covers isolation, credentials, network access, and how traces, tool calls, and cost are captured. Experts have seen a prototype.

Next skill: `build-evals-and-improve-agent`.
