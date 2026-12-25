# Git and pull requests

Keep history easy to read and every change easy to review, test, and revert.

## Branches

- Start each branch from the latest default branch and keep it to one purpose.
- Name it after the change: `feat/export-csv`, `fix/login-redirect`, `docs/setup-guide`.
- If you find an unrelated problem on the way, open a separate branch or issue for it.
- Never commit directly to the default branch.

## Commits

- Use Conventional Commits: `type(scope): summary`, for example `fix(auth): reject expired sessions`.
- Write the subject in the imperative mood and under 72 characters.
- Use the body to explain why the change is needed. The diff already shows what changed.
- Make each commit one logical step that passes the checks by itself.
- Stage specific files. Read the staged diff before you commit.

## History

- Never force-push a shared branch. Someone else may have work based on it.
- On a branch only you use, prefer `git push --force-with-lease` to `--force`, because it refuses to overwrite commits you have not seen.
- To undo a change that was already merged, use `git revert`.

## Before opening a pull request

1. Update the branch with the latest base branch and resolve conflicts.
2. Run the repository's own lint, typecheck, tests, and build.
3. Exercise the change yourself, including one failure case.
4. Read the full diff as a reviewer would. Remove debug output, dead code, and unrelated edits.

Do not claim that a check passed if you did not run it. If a check could not run, say so in the pull request.

## Pull requests

- Keep each one small enough to review in one sitting. Split large work into steps that can merge independently.
- Separate refactors and formatting from behavior changes.
- Describe the problem, the approach, how it was verified, and any risk. The [pull request template](../templates/pull-request.md) covers these.
- Link the issue it closes.
- Answer every review comment with a change or a reason.
