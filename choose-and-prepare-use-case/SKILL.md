---
name: choose-and-prepare-use-case
description: >-
  Use when someone proposes an agent and the team must decide whether to
  build it. Rule out ordinary code, a single model call, and an existing
  product first. Then apply the agent checklist (orchestration, judgment,
  a written procedure, verifiable output, and a clear definition), the
  business checks (value, volume, error tolerance, and durability), and
  the readiness checks (systems and access, procedures, data, named
  owners, and security review).
---

# Choose and prepare the use case

Decide whether this work should be an agent, and whether a team can start it now. Fill in [checklist.md](checklist.md) as you go. A proposal that already has a prototype still starts here.

## 1. Rule out a simpler solution

Walk the process one step at a time. Real processes mix several kinds of work. A claim review, for example, usually has deterministic steps, a few judgment calls, and a lot of fetching and formatting between them.

For each step, use the simpler option when it fits:

- An existing product already covers the task. Start there.
- The step is fully determined once the rules are written down. Write ordinary code.
- The step is a one-pass classification or summarization. Use a single model call.
- The step is a prediction. A dedicated machine-learning model is often the better fit.
- The step is an optimization. An operations-research solver is often the better fit.

Teams often discover, after the rules are written down, that the work never needed an agent. If every step falls into the list above, stop and build that solution.

Keep the deterministic steps as code beside any later agent. Send only the steps that still need judgment between systems to the checklist below.

## 2. Apply the "should this be an agent?" checklist

Recommend an agent when the answer is yes, or mostly yes, across both halves.

**Can an agent do this work well?**

- **Orchestration.** The work spans several steps and systems, and something has to reason between them.
- **Judgment.** Each case needs an interpretation of context, ambiguity, or policy. Work that follows fixed rules stays in code.
- **A written procedure.** A standard operating procedure, policy, or template can steer the agent. If none exists, someone can write one in days.
- **Verifiable output.** The output is structured and checkable, such as a report, a filing, an extraction, or a decision memo.
- **A clear definition.** In one sentence each, name the trigger, the inputs, and what done looks like.

**Should the business build it?**

- **Value.** There is a measurable outcome the business cares about: cost, cycle time, capacity, revenue, or risk reduction.
- **Volume.** Volume and frequency are high enough that automation still clears a return-on-investment bar after cost per case.
- **Error tolerance.** The workflow can live with the agent's error mode and risk. If it cannot, name the human review and the controls required before any build.
- **Layered controls.** Checks are layered, such as a human maker-checker, a reconciliation, or an attestation, so one missed check does not send an agent error straight to the final output.
- **Durability.** The use case will still be worth having in a year. Near-term model improvements are unlikely to make this particular build unnecessary.

A use case that fails the first half is not an agent build. A use case that fails the second half does not get a team yet.

## 3. Check readiness

An agent-shaped, valuable use case can still be too early to build. Assign a dedicated team only when every item below is already true or has a firm date.

- **Systems and access.** Source systems and APIs are named. Credentials and network paths are confirmed. A test environment mirrors production, so connector work and the production environment are not blocked later.
- **Procedures.** Current operating procedures and decision logic are written down, including the edge cases experienced people handle by instinct.
- **Data.** The team can read live production data, ideally with a way to snapshot it. Snapshots are what later evaluations use, in place of historical cases someone picked by hand, and they let a production shadow run start sooner.
- **Named owners.** A business owner has authority to settle disputed cases. Subject-matter experts have weekly time reserved for review. An engineer can build and deploy the connectors. An executive sponsor can unblock other teams. The people who will use the agent are prepared to change how they work. A capable agent changes little if the organization keeps the old routine.
- **Security review.** The security and compliance review path is named, and it has started early enough to run beside the build. A first review in the week before go-live is a late surprise.

Most of the schedule risk sits in this list. On day one, open the access requests, the environment provisioning, and the security and architecture reviews. They depend on other teams and often outlast the build itself.

## 4. Record the outcome

- **Stop.** A simpler solution does the work, or the agent checklist is not mostly yes, or the business case fails.
- **Delay.** The use case is agent-shaped and worth building, and at least one readiness item is missing and undated. Write the short list of what must change, with an owner and a date for each item.
- **Proceed.** Both checkpoints pass. Assign a dedicated team and continue with `discover-and-design-agent`.

The two checkpoints are the agent-shaped check (technical and business) and the readiness check. Only the proceed outcome moves the use case into discovery and design.

## Done when

[checklist.md](checklist.md) is filled in, the outcome is stop, delay, or proceed, and any delay list has owners and dates. When the outcome is delay or proceed, access requests, environment provisioning, and the security review are already open.
