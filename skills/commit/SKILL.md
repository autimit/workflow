---
name: commit
description: >-
  Use when the user asks to commit changes, save work to git, or prepare a
  commit after finishing a task. Inspect the working tree for sensitive or
  unintended files, scan for leftovers, run the repository's own lint,
  typecheck, and tests, draft a Conventional Commit message explaining why,
  stage specific files instead of everything, and confirm before committing.
---

# Create a focused commit

Turn finished work into a clean, verified git commit. Keep each commit focused on one change, and never push or skip checks unless the user explicitly asks.

## 1. Inspect the working tree

```bash
git status
git diff --stat
```

Check for:

- Unstaged changes that belong in this commit, and unrelated edits that should stay out.
- Files that must not be committed: `.env`, credentials, private keys, tokens, or large binaries.

If the diff is large or came from an AI-heavy session, consider running [deslop](../deslop/SKILL.md) first.

## 2. Scan for leftovers

Read the diff of the files you plan to commit and flag:

- Debug statements such as `console.log`, `print`, or `debugger`.
- `TODO`, `FIXME`, or `HACK` comments left behind without a tracked issue.
- Hardcoded secrets, API keys, or local paths.
- Leftover test-only code, `.only`, or skipped tests.

Fix or remove any unintended leftovers before proceeding.

## 3. Run quality gates

Find the lint, typecheck, test, and build commands the repository uses, in its package manifest, Makefile, task runner, or CI workflow. Run them and check exit codes and test counts.

- If a check fails, fix it before committing.
- If a check is missing or runs zero tests, report it as unverified.
- Never skip checks or use `--no-verify` unless the user explicitly asks.

## 4. Draft the commit message

Write a Conventional Commit message based on the diff:

```text
type(scope): short summary under 72 characters

Explain why this change is needed, not what the diff already shows.
Reference issue numbers when applicable (for example, Closes #142).
```

Allowed types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`, `ci`, `style`.

Rules:

- Keep the subject line under 72 characters and in the imperative mood.
- Omit the scope if it adds no clarity.
- Explain *why* in the body when the reason is not obvious from the subject.
- Avoid generic subjects such as `fix bug` or `update code`.

## 5. Stage specific files and commit

Stage only the files that belong to this change. Do not run `git add -A` or `git add .` blindly.

```bash
git add path/to/file1 path/to/file2
git diff --cached --stat
```

Show the user:

1. Which quality checks ran and their results.
2. The staged files and line counts.
3. The proposed commit message.

Ask for confirmation before running `git commit`, unless the user already asked you to commit immediately without preview. After committing, report the commit hash and subject line.

Do not amend previous commits or push to a remote unless the user explicitly asks.

## Done when

Sensitive and unrelated files are excluded, leftovers are cleaned up, the repository's own checks have run with their results reported, only the intended files are staged, and the commit is created with a clear Conventional Commit message. Nothing is pushed unless asked.
