# Go-live and ownership record

Fill this in during `ship-and-maintain-agent`. The acceptance criteria stay the ones locked before production testing.

## Production promotion

- [ ] Connector servers, containers, and runtime deployed from test
- [ ] Tools pointed at production systems of record, with production credentials
- [ ] Reads and writes connected (case management, ticketing, document stores, or the equivalents)
- [ ] Trigger implemented (schedule, upstream event, or user request)
- [ ] Review interface deployed
- [ ] Agent identity and entitlements match the acceptance criteria

## Smoke test

Case used:

Tools reached:

Case completed:

Gaps:

## Shadow mode

Period and case types:

The agent's outputs were not acted on:

Same rubric used for the agent and the current process:

| Measure | Agent | Current process |
| --- | --- | --- |
| Rubric score | | |
| Critical errors | | |
| Cost per case | | |
| Latency | | |

Errors added to the next version of the case set:

Integration problems absent from the test environment:

Case types where the agent did best (candidates for the first rollout slice):

## Go or no-go

| Agreed criterion | Evidence | Met or missed |
| --- | --- | --- |
| | | |

Decision:

Decision owner (one person):

Business sponsor sign-off:

Governance sign-off:

Operations ready (named owner, rollback trigger, trained team, governance documents match the new process):

## Rollout

Shape (all at once, case types first, or time-boxed pilot):

First slice, taken from the strongest shadow-mode case types:

Human review at launch (some or all of the output):

Evidence that allows a smaller sample later:

Cutover plan for cases already in flight:

## Rollback trigger

Signal:

Threshold:

Who is on call:

Action (stop writes, return in-flight cases to the current process):

## Owner and maintenance

Tech lead:

Subject-matter lead:

Runbooks, eval suite, prompts, and rollback procedure location:

Release path for prompt, tool, and model changes (review, regression evals, staged rollout):

- [ ] Sampled review of live output
- [ ] Regression evals on every change, including model upgrades
- [ ] Drift alert
- [ ] Cost-per-case alert
- [ ] Wrong live cases added back to the reference set
- [ ] A procedure change updates the agent instructions in the same change
