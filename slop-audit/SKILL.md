---
name: slop-audit
description: >-
  Use when a codebase needs a periodic or one-off review for dead,
  redundant, or generated clutter, and for real bugs found along the way.
  Read every source and test file in full, record candidate findings, then
  run an independent pass that tries to prove each finding is still needed
  before calling it removable. Optionally test deletions in a throwaway
  clone. Deliver a ranked report and a plan of small pull requests, and
  wait for the owner's approval before changing anything.
---

# Audit a codebase for slop

Review a whole codebase for code that can go, and for bugs found while reading. The audit is read-only. It ends with a report and a pull request plan for the owner to approve. To clean the diff of a single branch before review, use `deslop-branch`.

Use [refute-checklist.md](refute-checklist.md) during the second pass.

## 1. Prepare

1. Record the commit under review and confirm the working tree is clean.
2. Build the slop catalog. Start from the patterns in `deslop-branch` ([slop-catalog.md](../deslop-branch/slop-catalog.md)) and add patterns specific to this codebase, such as unused feature flags, replaced modules, duplicate helpers, or generated files checked in by mistake.
3. List the repository's lint, typecheck, test, and build commands.
4. Split the repository into slices that one reader can finish in full, for example by package, directory, or feature. Give every source and test file to exactly one slice, and list configuration, scripts, and generated files as context for every slice.

## 2. Read

Read every source and test file in its slice from the first line to the last. Do not sample.

For each candidate, record:

- The file and exact line range.
- The pattern from the catalog.
- Why it looks removable.
- The line count.
- What would prove it is still needed.

Record real bugs separately, with the observed behavior, the expected behavior, and a severity.

Keep a coverage list of files read, so gaps are visible before the next phase.

## 3. Refute

Run a second pass, independent from the readers, that tries to prove each candidate is still needed before it is marked removable. Work through [refute-checklist.md](refute-checklist.md).

For each candidate, the outcome is one of:

- **Confirmed.** No use was found after checking every item on the checklist.
- **Corrected.** Part of the finding holds. Narrow the line range or the claim.
- **Dropped.** A use was found. Record where.

Then deduplicate. When two findings cover the same lines, count those lines once.

When checking live traffic or usage, read counts and metrics only. Never print, log, or copy production secrets, tokens, or credentials into the report or the transcript. If a check would expose a secret, skip it and record that the check was not run.

## 4. Trial in a throwaway clone (optional)

To measure how much of the cleanup holds up, copy the repository to a separate throwaway clone and apply the confirmed low-risk deletions there.

- Run lint, typecheck, tests, and builds in the clone.
- Record which deletions passed and which broke a check.
- Delete the clone when done.

The real working tree stays untouched. Confirm with `git status` at the end.

## 5. Report

Deliver one report, in this order:

1. **Scope.** Commit reviewed, files and lines read, and coverage gaps if any.
2. **Real bugs.** First, ordered by severity, each with file, lines, and evidence.
3. **Cleanup groups.**
   - Low risk: deletions with no caller found and no behavior change.
   - Medium or high risk: removals that touch shared code, public interfaces, or runtime wiring.
   - Owner decisions: code that may be intentionally kept, such as unfinished features, compatibility paths, or code behind a flag.
4. **Findings.** For each one, the file, exact line range, reason, and risk.
5. **Counts.** Candidate findings, dropped, corrected, confirmed, and net lines removable per group, with overlaps counted once.
6. **Pull request plan.** Small, independent pull requests, each with its files, expected line change, and the checks that prove it.
7. **Out-of-code alerts.** Configuration, secrets, licenses, or documentation problems noticed during the read.

Wait for the owner's approval before editing, opening pull requests, or merging. Never merge.

## Done when

Every source and test file was read in full, every candidate went through the refute pass, overlaps are counted once, the real working tree is unchanged, and the owner has a ranked report with a plan of small pull requests. No change is made until the owner approves.
