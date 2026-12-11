# Runtime record

Fill this in during `design-tools-and-skills`. It is the handoff to production setup.

## Platform

- [ ] First platform for this business unit, designed with this use case
- [ ] Reusing the existing shared runtime and connector gateway

Where it runs (model-vendor hosted runtime, third-party host, or our infrastructure):

Why, from data-residency, what the platform team already operates, who maintains it after handover, and how much infrastructure the team can run:

## Tools by system

| Source system | Server | Task the tool performs | Read or write | Response cap and filters |
| --- | --- | --- | --- | --- |
| | | | | |

## Skills

| Skill | Procedure it holds | Other skills it calls | Which agent loads it |
| --- | --- | --- | --- |
| | | | |

## Isolation

Sandbox boundary:

Who manages container lifecycle:

Where session state is stored:

## Credentials

Where credentials are handled:

How test credentials stay apart from production credentials:

Agent identity, matched to the acceptance criteria:

| Tool | Access granted | Acceptance-criteria entitlement |
| --- | --- | --- |
| | | |

## Network

| Path | Confirmed in readiness | Open in test | Mirrors production |
| --- | --- | --- | --- |
| | | | |

## Observability

Where traces are stored:

What a trace includes (prompt chain, decision path, retrieved context, tool calls, intermediate results, token use, and delegation when several agents run):

How cost per run is recorded:

Who can read a trace during review:
