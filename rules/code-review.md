# Code review

Review to find problems that would hurt users or future maintainers. Approve when the change is correct, safe, and leaves the code in better shape, even if you would have written it differently.

## Before reading the diff

- Read the description and the linked issue. Know what the change is supposed to do.
- If the purpose is unclear or the diff mixes unrelated changes, ask for that to be fixed first.

## What to check

**Correctness**

- The code does what the description says, and callers of changed functions still work.
- Tests fail without the change and pass with it.

**Edge cases**

- Empty, missing, very large, and duplicate inputs.
- Failures partway through: timeouts, retries, partial writes.
- Concurrent requests, time zones, and boundary values.

**Security**

- Untrusted input is validated before use.
- Authorization is checked on the server for each resource, not only for each page.
- No secrets or personal data appear in code, logs, or error messages.
- See [security hygiene](security-hygiene.md) for the full list.

**Maintainability**

- Names and structure make the intent clear without extra explanation.
- The change follows patterns already used in the codebase.
- No abstraction, option, or fallback exists without a current need.

## How to give feedback

- Describe the concrete failure: the input, what happens, and what should happen.
- Suggest a fix, or ask a question when you are unsure.
- Mark what blocks the merge and what is optional.
- Comment on the code, never on the author.
- Point out good solutions too.

## What to leave out

- Formatting and style that a linter or formatter should enforce. If a style matters, automate it.
- Personal preferences with no effect on behavior or clarity.
- Requests to improve code the change does not touch. Open an issue instead.

If you found nothing wrong, say so and approve. Do not invent comments to show effort.
