# Refute checklist

Use this list during the refute pass of `audit-repo`. For each candidate, try to find a use. Mark it removable only when every applicable check finds none.

## Indirect callers

- [ ] **Configuration.** Referenced in config files, environment variable names, manifests, or lockfiles.
- [ ] **Framework conventions.** Loaded by file name, route, decorator, annotation, plugin registration, or naming convention.
- [ ] **Entry points.** Exported from a package entry, a public API, a CLI command, or a library index.
- [ ] **Build and deploy scripts.** Used by build steps, bundler config, Dockerfiles, CI workflows, deploy scripts, or code generation.
- [ ] **Webhooks and callbacks.** Reached by an external service calling in, even if nothing in the repository calls it.
- [ ] **Scheduled jobs.** Run by cron, queues, workers, or schedulers.
- [ ] **Dynamic references.** Loaded by dynamic import, string key, registry, reflection, or dependency injection.
- [ ] **External integrations.** Used by other repositories, published packages, stored data formats, or clients outside this codebase.
- [ ] **Tests and fixtures.** Used by tests, snapshots, mocks, or test setup.
- [ ] **Documentation and examples.** Part of a documented contract that users rely on.

## Live usage

- [ ] **Telemetry and metrics.** Check request counts, logs, or metrics for traffic to the code path over a representative period.
- [ ] **Documentation drift.** An outdated internal document is not proof that code is unused. Confirm with code or live usage.

When checking live systems, read counts only. Never print, log, or copy secrets, tokens, or credentials. If a check would expose a secret, skip it and note that it was not run.

## Outcome

| Outcome | When to use it | Record |
| --- | --- | --- |
| Confirmed | Every applicable check found no use | Checks run |
| Corrected | Part of the finding holds | New line range or narrowed claim |
| Dropped | A use was found | Where the use is |

## Counting

- Count overlapping line ranges once.
- Count lines removed net of any lines a replacement adds.
- Keep bugs out of the cleanup line counts.
