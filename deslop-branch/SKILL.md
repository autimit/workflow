---
name: deslop-branch
description: >-
  Use before opening a pull request, after an AI-heavy coding session, or
  when someone asks to clean up a branch. Review the diff of the current
  branch against its base branch, remove generated clutter such as
  redundant comments, defensive try/catch on trusted paths, any casts,
  premature abstractions, deep nesting, compatibility leftovers, and
  unrequested changes, then run the repository's own lint, typecheck, and
  tests before reporting.
---

# Deslop the branch

Remove clutter from the current branch before it goes to review, and keep behavior the same. The scope is the diff of this branch against its base. For a review of a whole codebase, use `slop-audit`.

Check each candidate against [slop-catalog.md](slop-catalog.md).

## 1. Get the diff

```bash
git fetch origin main
git status
git diff origin/main...HEAD --stat
git diff origin/main...HEAD
```

Use the repository's base branch if it is not `main`. Include uncommitted and staged changes in the review, since they are part of what the pull request will contain.

Read the whole diff. Read new files on their own, because a new file has no earlier version to compare against.

## 2. Scan for slop

Go through each changed hunk and each new file, and mark every match from the catalog as a candidate:

- Comments that restate the code, or that do not match the style of nearby files.
- Defensive `try/catch` on trusted internal paths.
- Error handling for cases that cannot happen.
- Casts to `any` that only silence a type error.
- Abstractions built for logic used once.
- Deep nesting that early returns would flatten.
- Backwards-compatibility leftovers, such as renamed `_vars`, unused re-exports, and `// removed` comments.
- Features, docstrings, or type annotations added to code the task did not ask to change.

A match is a candidate. Keep it when it has a reason: a comment that explains why the code works this way, a `try/catch` at a real boundary such as I/O, the network, or user input, or a cast the surrounding types require.

## 3. Apply minimal edits

Fix each confirmed candidate with the smallest edit that works.

- Keep behavior unchanged, unless the edit fixes an obvious bug. Name that bug in the report.
- Prefer a small edit over a rewrite.
- Three similar lines beat a premature abstraction.
- Before deleting a symbol, export, parameter, or branch, verify it is unused. Search callers, tests, configuration, and dynamic references such as string lookups or reflection.
- Leave formatting, naming, and style alone outside the lines you are cleaning.
- Stay inside the branch diff. Do not clean code the branch did not touch.

## 4. Verify with the repository's own checks

Find the lint, typecheck, test, and build commands the repository uses, in its package manifest, Makefile, task runner, or CI workflow. Run them. Do not replace them with a command that checks less.

Then review what changed:

```bash
git diff
git diff --cached
```

Confirm the cleanup contains only the intended edits and no unrelated work.

If a check fails, is missing, or runs zero tests, say so. Report the branch as clean only when the checks that exist have passed.

## 5. Report

In a few sentences, state what was removed, what was kept and why, and which checks ran with their results. List any candidate left for the owner to decide.

Commit, push, or open a pull request only when asked. Never merge. Merging waits for the owner's approval.

## Done when

The full diff against the base branch has been read, each catalog match was removed with a minimal edit or kept with a reason, behavior is unchanged apart from any named obvious bug, and the repository's lint, typecheck, and tests have run with their results reported. Nothing is merged.
