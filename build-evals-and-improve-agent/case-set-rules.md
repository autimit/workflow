# Case-set rules

Apply these whenever a case is added or two agent runs are compared. They belong to `build-evals-and-improve-agent`.

## Where cases come from

1. Snapshot of every production system the agent reads, for all cases in a period, served by mock tools that match production. This is the starting point to use.
2. Historical cases, with the reasoning annotated, only when live read access is not ready. Expect more repair once the agent sees live work.
3. Sanitized, masked historical data that keeps the real structure and the real mess, when sensitive fields cannot move.
4. Synthetic cases only inside a first prototype. Relying on them after that produces weak evaluations.

Sensitive-data handling, agreed before any data moves:

## Rules for the set

| Rule | What to record |
| --- | --- |
| Inputs are frozen as the agent sees them. No cleanup. | Source snapshot and period |
| The period is complete. Cases were not hand-picked. | Count, and what was excluded only for access or policy |
| Mix matches today: common paths, edge cases, known hard variants | Counts for each |
| Each expected answer keeps its reason | Where the reason is stored |
| The set is versioned and locked for a round of improvement | Version id |
| A held-out slice is unused during improvement and checked before release | How the slice was chosen |
| A wrong expected answer is corrected or removed, and the score comparison says so | Case id and what changed |

## Comparing two runs

Compare runs on the same version of the set. When a case was corrected or removed, report the score on the shared cases and the score after the correction separately. Treat a change in the set as a change in the yardstick, and keep it separate from a change in the agent.

New cases, including errors found later in shadow mode or in live review, go into the next version. They do not rewrite the version a round already used.

## Graders

| Acceptance criterion | Code or rubric | Weight (cost of the error) | Who checks a sample, if model-graded |
| --- | --- | --- | --- |
| | | | |

Critical errors outweigh false alarms unless the signed criteria say otherwise.

## Improvement round

| Item | Record |
| --- | --- |
| Set version and trial count | |
| Most common failure cluster | |
| Change made (prompt, tool, or skill) and release version | |
| Full-set result, including regressions | |
| Held-out result, before release | |
| Expected answers corrected this round | |
| Budget remaining and stop rule | |
