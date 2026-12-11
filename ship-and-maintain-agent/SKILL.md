---
name: ship-and-maintain-agent
description: >-
  Use when an agent meets its acceptance criteria on the frozen case set
  and the team must put it into production and keep it there. Run a
  production smoke test, then shadow mode beside the current process on
  the same rubric. Make the go or no-go decision against the agreed
  criteria, roll out in phases, and reduce human review as the agent
  earns trust. Define the rollback trigger, name the owner, and require
  sampled review, regression evals on every change, drift and cost
  alerts, and wrong cases added back to the reference set. When the
  procedure changes, change the agent instructions with it.
---

# Ship and maintain the agent

Promote an agent that already meets the frozen-set bar, decide go or no-go from the agreed criteria, and leave an owner who keeps measuring it. This phase continues until the agent is retired. Use [go-live-checklist.md](go-live-checklist.md) as the record.

Get the agent into production shadow mode as early as you can. Improvement can continue there, which shrinks the need to improve only on snapshots. Keep copying live cases into the static set while the agent runs on real work.

## 1. Promote the stack and run a production smoke test

Once the frozen set clears the locked bar, the build team moves the stack into production:

- Deploy the connector servers, containers, and runtime from the test environment into production.
- Point each tool at the production system of record, with production credentials.
- Connect the surrounding systems the agent reads and writes, such as case management, ticketing, or document stores.
- Implement the trigger: a schedule, an event from an upstream system, or a user request.
- Deploy the interface where users and reviewers see the output and act on it.
- Apply the agent identity, access controls, and read and write rights from the acceptance criteria.

Then run a production smoke test. The agent reaches every tool and completes a case. A smoke test that only loads the interface is incomplete.

## 2. Run shadow mode beside the current process

Run the agent on live cases next to the current process. Do not act on the agent's outputs. The current process still produces the result the business uses.

Subject-matter experts grade the agent and the current process on the same rubric. Add every agent error to the case set, and keep improving with `build-evals-and-improve-agent`.

Shadow mode is also where the team builds confidence before go-live, measures cost and latency, and finds the integration problems that never appear in the test environment.

## 3. Decide go or no-go against the agreed criteria

By this point the decision should be nearly mechanical. The approvers already set the criteria, and shadow mode has produced the evidence.

Record the decision with the evidence. Take sign-off from the business sponsor and from the governance stakeholders the criteria named.

Two failures are still common here:

- **No single decision owner.** Several people each hold part of the call, and go or no-go stalls.
- **Operations are not ready.** There is no named owner, no rollback trigger, or no trained team. In a regulated setting, the governance documents may still describe the old process.

Name one person who can make the call. Confirm the owner, the rollback trigger, the trained team, and updated governance documents before a go.

## 4. Roll out in phases, and reduce review as trust is earned

Choose one rollout: everyone at once, selected case types first, or a time-boxed pilot. A phased rollout starts with the case types where the agent did best in shadow mode, then widens.

Human review comes down the same way. Most agents in regulated work launch with a person checking some or all of the output. Agree with the business and risk teams, in advance, what evidence allows a move to smaller samples. Shrink the review when that evidence is in hand.

Plan the cutover before go-live, including cases already in flight. Define a rollback trigger specific enough that the person on call can act without a meeting. The trigger names the signal, the threshold, who acts, and the action, which returns in-flight cases to the current process and stops the agent from writing.

Train the people who will work with the agent. They need to know what it does, what it does not do, how to escalate, and how to override it. Overriding it is expected. Training alone rarely changes the work. For each group, explain what gets easier, what changes in their day, and what stays with them.

## 5. Name the owner and keep measuring

Name the owner before go-live. The usual pair is the tech lead for the use case and the subject-matter lead. They keep the runbooks, the eval suite, the prompts, and the rollback procedure current, so people outside the original build team can run and change the agent.

Put the agent on the company's existing release process. A change to a prompt, a tool, or the model is reviewed, tested against the eval suite, and rolled out in stages, the same way any other production system changes. Where that release process cannot see agent changes, adapt it before go-live.

Once the agent is live, the owners do two things.

**Measure it.**

- Sample live output and review it.
- Run the regression evals on every change, including a model upgrade.
- Alert on drift, and alert on cost per case.
- When a reviewer finds a case the agent got wrong, add it to the reference set so the next change is tested against it.

With that suite in place, a model upgrade is a routine change.

**Keep the agent and the procedure in step.**

When a procedure changes, update the agent's instructions in the same change. The agent then follows one version of the procedure. The reverse is part of the same rule: each decision the experts made during the build goes back into the written procedure, so the organization keeps a sharper procedure for people and for the agent.

## Done when

The smoke test passed, shadow mode graded the agent and the current process on the same rubric, and the go or no-go record cites the agreed criteria. A go names the rollout, the evidence that will shrink human review, the rollback trigger, and the owner. The owner has sampled review, regression evals on every change, drift and cost alerts, and a path that adds wrong cases back to the reference set. A procedure change updates the agent instructions in the same change.

Maintenance continues until the agent is retired. Return to `build-evals-and-improve-agent` for every change worth a release.
