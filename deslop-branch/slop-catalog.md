# Slop catalog

Use this list during `deslop-branch`. Each row is a pattern to look for in the branch diff, the usual fix, and the case where the code should stay.

| Pattern | What it looks like | Usual fix | Keep it when |
| --- | --- | --- | --- |
| Obvious comments | `// increment the counter` above `count += 1`, or a comment style that differs from nearby files | Delete the comment | It explains why, records a constraint, or links to an issue or decision |
| Defensive try/catch on trusted paths | `try/catch` around an internal helper that cannot throw in normal use, or a catch that logs and swallows | Remove the wrapper and let the error surface where it is handled | The call crosses a boundary: I/O, network, parsing, user input, or a third-party library |
| Error handling for impossible cases | Null checks on values the types guarantee, fallbacks for states the caller rules out | Remove the check | The value comes from outside the type system, such as JSON, a database, or an API |
| Casts to any | `as any`, `(x as any).field`, or a cast added only to silence the compiler | Fix the type, narrow it, or correct the declaration | The cast is required by an untyped external API and is narrowed right after |
| Premature abstraction | A helper, factory, or generic wrapper used once, or a config object for a single case | Inline it. Three similar lines beat a premature abstraction | It is used in several places, or it names a concept the codebase already uses |
| Deep nesting | Several levels of `if` around the main path | Return early for the edge cases and keep the main path flat | Flattening would change evaluation order or skip cleanup |
| Backwards-compatibility leftovers | Parameters renamed to `_old`, re-exports nothing imports, `// removed` comments, aliases kept for callers that no longer exist | Delete the leftover after confirming nothing uses it | A published API, a stored data format, or an external consumer still depends on it |
| Unrequested changes | New features, options, docstrings, or type annotations added to code the task did not ask to change | Revert to the original, within the task's scope | The task or the owner asked for it, or it is required for the change to work |

## Before deleting anything

- Search for the name across the repository, including tests, configuration, build and deploy scripts, and generated files.
- Check for indirect use: dynamic imports, string keys, framework conventions, decorators, and reflection.
- If the search is inconclusive, keep the code and list it in the report.
