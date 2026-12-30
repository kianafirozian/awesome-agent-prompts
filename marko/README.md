# Marko’s reliability audits

These six prompts are adaptations of [Marko Marinovic’s post](https://x.com/markomarinovic/status/2136861596882231364). The [original collection](https://theo-prompts-3yjpl7.jartifacts.dev/marko) includes the exact wording.

## How to run an audit

Use a fresh thread for each selected prompt. Keep the audit read-only. Report findings with file paths, line numbers and reproduction steps. Ask a second agent to challenge each finding before making changes. For a full review, finish all six audits before starting fixes.

| # | Adapted prompt | Original |
|---|---|---|
| 01 | [Invalid state transitions](01-implicit-states.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#implicit-states) |
| 02 | [Retries and concurrent writes](02-retries-and-races.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#retries-and-races) |
| 03 | [Recovery after partial completion](03-half-finished-work.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#half-finished-work) |
| 04 | [Rolling releases and rollback](04-deploy-safety.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#deploy-safety) |
| 05 | [Failures that escape detection](05-silent-failures.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#silent-failures) |
| 06 | [Conflicting copies of data](06-sources-of-truth.txt) | [Original](https://theo-prompts-3yjpl7.jartifacts.dev/marko#sources-of-truth) |
