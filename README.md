# Awesome Agent Prompts

[Browse the prompt library](https://kianafirozian.github.io/awesome-agent-prompts/)

26 unique coding prompts. Choose a task below or open an author's collection for instructions and sources.

| Collection | Prompts | Focus |
|---|---:|---|
| [Theo](theo%27s%20enhance%20code%20base/) | 10 | Agent workflows and codebase maintenance |
| [Lauren (@poteto)](poteto/) | 4 | Ambitious engineering challenges |
| [Marko Marinovic](marko/) | 6 | Read-only reliability audits, adapted from [the originals](https://theo-prompts-3yjpl7.jartifacts.dev/marko) |
| [Standalone prompts](standalone/) | 1 | Runtime performance |

## Curated lists

- [My favourite prompts](favourite-prompts/) — six prompts, including four shared with Lauren’s collection.
- [Avoid scope creep](scope-control/) — three prompts for keeping changes focused.

## Give your agent a task

Paste this into your coding agent with the project open.

```text
Read https://raw.githubusercontent.com/kianafirozian/awesome-agent-prompts/main/marko/README.md
Run audit #02 on my current project. Keep it read-only and report any duplicate or lost writes with evidence.
```

For a different task, paste the link to any prompt below and name the part of your project to review.

## Browse by topic

### Agent workflows

- [History retention](theo%27s%20enhance%20code%20base/01-agent-history.txt) · Theo #01
- [CPU and memory usage](theo%27s%20enhance%20code%20base/02-compute-bottlenecks.txt) · Theo #02
- [Tool latency](theo%27s%20enhance%20code%20base/03-tool-latency.txt) · Theo #03
- [Evaluations from past failures](theo%27s%20enhance%20code%20base/05-agent-evaluations.txt) · Theo #05
- [Markdown handoff for another agent](favourite-prompts/handoff.txt) · Standalone

### Performance and cost

- [Find a 10× runtime speedup](standalone/10x-runtime.txt) · Standalone
- [Runtime profiling](theo%27s%20enhance%20code%20base/04-runtime-performance.txt) · Theo #04
- [100× speed challenge](poteto/01-performance.txt) · Lauren #01
- [Infrastructure costs](theo%27s%20enhance%20code%20base/07-infrastructure-costs.txt) · Theo #07

### Scope and simplicity

- [Could this be simpler?](favourite-prompts/simpler.txt) · Standalone
- [Make the minimal patch](scope-control/minimal.txt) · Standalone

### UI and design decisions

- [Remove unnecessary UI](scope-control/ui.txt) · Standalone
- [Record design decisions and alternatives](scope-control/decisions.txt) · Standalone

### Maintenance and triage

- [Redundant code audit](theo%27s%20enhance%20code%20base/06-code-audit.txt) · Theo #06
- [Code reduction challenge](poteto/02-code-reduction.txt) · Lauren #02
- [Issues and pull requests](theo%27s%20enhance%20code%20base/08-issue-and-pr-triage.txt) · Theo #08

### Tests and correctness

- [Test suite cleanup](theo%27s%20enhance%20code%20base/09-test-suite-cleanup.txt) · Theo #09
- [Property tests from past bugs](poteto/03-property-tests.txt) · Lauren #03
- [Invariant proofs and counterexamples](poteto/04-invariants.txt) · Lauren #04
- [Invalid state transitions](marko/01-implicit-states.txt) · Marko #01

### Data integrity and recovery

- [Retries and concurrent writes](marko/02-retries-and-races.txt) · Marko #02
- [Recovery after partial completion](marko/03-half-finished-work.txt) · Marko #03
- [Conflicting copies of data](marko/06-sources-of-truth.txt) · Marko #06

### CI, deployment and monitoring

- [Faster CI](theo%27s%20enhance%20code%20base/10-faster-ci.txt) · Theo #10 · [Prompt without heading](https://github.com/kianafirozian/awesome-agent-prompts/blob/main/theo%27s%20enhance%20code%20base/10-faster-ci.txt#L3-L15)
- [Rolling releases and rollback](marko/04-deploy-safety.txt) · Marko #04
- [Failures that escape detection](marko/05-silent-failures.txt) · Marko #05

## Website

Run `npm ci` and `npm run dev` to preview the Next.js app. The topic index above supplies each card's title, author and prompt file. After updating the index or prompt text, maintainers can run `npm run deploy` to rebuild and publish the static site to GitHub Pages.
