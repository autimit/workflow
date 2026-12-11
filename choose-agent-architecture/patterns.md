# Pattern choice

Use this with `choose-agent-architecture`. Pick the simplest row that covers the measured gap.

## Single agent with specialized skills

Choose it when the path is not known up front, the work is one domain, or a skill can carry the expertise. It fits well-defined service requests, document handling with clear rules, ordinary code review, and routine reporting.

Leave it when a trial shows that skills on one agent still miss the accuracy bar, when the agent is pulled across two or more unrelated domains, or when the task must pursue several independent directions at once. The guide reports that a single agent falls off sharply once two or more distractor domains are in play.

## Sequential flow

Choose it when the work splits into fixed stages with a linear dependency, and a slower pipeline is acceptable because each model call is an easier task. It fits multi-step approval, draft then review then publish, data transformation where each stage feeds the next, and compliance checks with several criteria. Paths can be code-defined or chosen by a model from intermediate results. You can map the flow, estimate the cost, and debug a single stage. The stages need known availability, and a delay in one stage has to be tolerable.

Leave it when a single agent already finishes the few stages, when the workers must collaborate on the same case at the same time, or when the flow must go backward and iterate. Iteration with a quality bar is the evaluator-optimizer pattern.

## Routing

Choose it when cases fall into types you can name, and each type should go to a different skill, agent, or path. The router classifies and hands off, including handing the user conversation to the specialist. A sequence can route in the middle: classify, then send an easy case to a light agent and a hard case to a heavier team.

Leave it when the cases follow one path and do not need different skills or different agents.

## Parallel flow

Choose it when the subtasks are independent and simultaneous work saves time, or when separate perspectives raise confidence. Two forms from the guide: sectioning, where one call does the task and another checks a constraint, and voting, where several prompts judge the same work and a threshold balances false alarms against misses. Agents do not hand results to each other. Calls may be fixed, or selected for the task.

Leave it when a later step needs an earlier result, when the steps must run in a fixed order, when agents would write the same shared state at the same time, when contradictory results have no resolution, when merging the results would lower quality, or when model quotas make parallel calls wasteful.

## Orchestrator with specialists

Choose it when a supervisor must break the task up, delegate to specialists, and combine their work. Specialists are tools the supervisor calls. A specialist may lead its own sub-specialists; the supervisor talks to that lead. Full orchestration keeps the supervisor on the user conversation. Routing-only variants hand the conversation off. Use this when one generalist would be overwhelmed, when the work pursues several independent directions, or when moderate oversight is required. The guide's research found multi-agent systems ahead by a wide margin on complex tasks that pursue several independent directions at once. Plan on roughly 10 to 15 times the tokens of a single agent, then measure. The cost can still be justified for high-value work that needs specialized knowledge or that overflows one context window.

The supervisor's context is the hard part. It overflows, reasoning degrades, and coordination fails. Drop stale tool results as the limit approaches, store memory outside the window, and make tools paginate, filter, and truncate.

Leave it when a single agent with skills meets the bar, when the measured token cost is not covered by the value of the task, or when you cannot trace how work was delegated. Simple queries stay off this pattern.

## Evaluator-optimizer

Choose it when clear criteria exist and a second pass measurably improves the output. One agent generates. Another scores the result against the criteria and returns specific feedback. The loop repeats until the bar is met. It fits nuanced writing, code with a security bar, communication where tone matters, and research that needs a check. The guide's documentation example typically ran two to four cycles.

Leave it when the first attempt already meets the bar, when the criteria are unclear or purely subjective, when the response must be immediate, when the task is a simple classification, when a deterministic check already exists, when the evaluator lacks the domain expertise to give useful feedback, or when the token budget cannot pay for the loop.
