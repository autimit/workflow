---
name: build-evals-and-improve-agent
description: >-
  Use when a prototype exists and the team must prove it against real
  work, then improve it until it meets the acceptance criteria. Build the
  case set from production data without cleanup or hand-picking, in the
  same mix of common and hard cases, and keep the reason for each
  expected answer. Freeze and version the set, and hold out a portion to
  check before each release. Turn the acceptance criteria into graders,
  in code or model-graded with a rubric, weighted by the cost of the
  error. Improve by running the full set, reading traces, clustering
  failures, fixing the most common cause, and running again, including
  correcting the expected answer when it is wrong.
---

# Build evals and improve the agent

Measure the prototype against a frozen set of real cases, then improve the prompt, the tools, and the skills until the acceptance criteria from `discover-and-design-agent` are met. Follow [case-set-rules.md](case-set-rules.md) whenever a case is added or a score is compared.

The build overlaps in practice: the case set keeps growing, and improvement continues into production shadow mode. Start the steps in the order below.

## 1. Take the cases from production

A case is the inputs the agent will see and the output the work should produce. The closer those inputs are to production, the more the agent improves at the work it will actually do. Time spent on data that differs from production is time the agent stays below the level it could reach.

Prefer a snapshot of every production system the agent reads, for every case in a period. Serve those snapshots through mock servers that match the production tools in shape. When the data and the mocks match production, promotion to the live systems has fewer surprises.

That choice does two things. The team improves against live-shaped data from the start, and the production environment is prepared before the build.

Ask the subject-matter experts to review outputs, mark what went wrong, and write what should have happened. Give them a simple review screen so they can do that without touching code. Behind the screen, one command runs every case through the agent, grades the results, and reports a score, so each round can be compared with the last.

If live read access is not ready yet, start from historical cases and have experts write the reasoning behind each outcome. That gets the build moving. It usually leaves more repair for shadow mode, because historical records lean toward the common paths and rarely include the reasoning.

Synthetic cases are a weak stand-in past the first prototype. Good evaluation quality is hard to reach with them. Sanitized, masked historical data that keeps the real structure and the real mess is the better stand-in.

Agree how sensitive data is handled before any of it moves.

## 2. Build the set so it behaves like production

Apply every rule in [case-set-rules.md](case-set-rules.md):

- Leave the inputs as the agent will see them. Skip cleanup. If production is messy, the set is messy.
- Include every case in the period. Skip hand-picked favorites.
- Keep the same mix the team sees today: common paths, edge cases, and known hard variants.
- Keep the reason for the expected answer together with the label. A pass or fail with no reason shows that the agent was wrong and gives nothing to fix.
- Freeze the set and version it. Improve against that frozen version. Add new cases to the next version.
- Hold out a portion. Repeated edits to prompts and skills can tune the agent to the set. Check the held-out cases before each release. The improvement loop does not train on them.

## 3. Turn the acceptance criteria into graders

Each acceptance criterion becomes a grader.

- Where the answer can be matched, grade it in code.
- Where the answer is a judgment, grade it with a model against a rubric the subject-matter experts drafted. Those experts review a sample of the model's grades.

Weight each grader by what the error costs. In most regulated workflows, a missed error costs more than a false alarm. A critical error from the acceptance criteria outweighs a cosmetic miss.

The harness reports one score per round, with the weighted graders visible, so a gain on an easy grader cannot hide a miss on a critical one.

## 4. Improve against the frozen set

Improving means editing the agent until task performance on the benchmark meets the acceptance criteria. A round looks like this:

1. **Run the full set.** Every case, ideally several trials each.
2. **Read the traces.** Experts read the output and the full transcript: tool calls, reasoning, and intermediate results. They mark the steps that helped and the steps that hurt.
3. **Cluster the failures.** Group trajectories and expert comments by root cause. Examples of a cause: the agent stopped before checking its own output, or it chose the wrong tool. Fix the most common cause first. Fixing the latest case, one by one, tunes the agent to single anecdotes.
4. **Patch the piece that caused it.** Change the system prompt, the tools, or the skills. Run the full set again. Confirm that cause improved and that nothing else regressed.

Set a budget and a stop rule before the first round. Each round runs every case and every grader, and long runs add up. Use a small subset for a quick check outside the loop. Save a full run for a change worth confirming.

Ship a versioned release for each round you keep, so a result points at the version that produced it. Continue until the frozen set meets the locked acceptance criteria.

When an expected answer is wrong, correct the case as well as the agent. A reviewer may have marked a claim approve while the agent denied it, because the policy changed last quarter and the denial is the right outcome. Remove or correct that case, and account for the change before comparing two scores. A score that moved because the set moved is not an improvement in the agent. This matters most while the set is small.

Expert corrections become cases in the next version of the set. An agent may turn that feedback into a proposed prompt or skill change. An engineer reviews the proposal before it lands.

## Done when

A frozen, versioned case set exists, with reasons on the expected answers and a held-out portion that was checked before the candidate release. Graders implement the acceptance criteria, in code or by rubric, weighted by the cost of the error. The latest full run meets the locked criteria, and any corrected expected answers are accounted for in the comparison.

Next skill: `ship-and-maintain-agent`.
