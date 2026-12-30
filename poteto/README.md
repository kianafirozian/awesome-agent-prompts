# your prompts should feel a little delusional

[lauren (@poteto)](https://x.com/poteto) · [Full post text](post.txt)

1. [make this 100x faster](01-performance.txt)
2. [delete half the codebase without breaking anything](02-code-reduction.txt)
3. [turn every bug we've ever fixed into a property test](03-property-tests.txt)
4. [find all implicit invariants, formally prove them or find counterexamples](04-invariants.txt)

## Using these prompts

Pick one challenge and name the part of your project you want to improve. For example, “Run #01 on the CSV importer using our largest test fixture.”

## Guidance for agents

Work on the selected challenge only. Treat the numbers as stretch goals. Preserve behavior and report what you verified.

- **Performance** — Benchmark the same workload before and after each change.
- **Code reduction** — Identify redundant code and verify callers and tests. Get approval before large deletions.
- **Property tests** — Derive a property from each past bug. Check that the test catches the original failure and passes on the fix.
- **Invariants** — State assumptions and provide a proof or a reproducible counterexample. Mark unresolved claims explicitly.

## Example request

```text
Read https://raw.githubusercontent.com/kianafirozian/awesome-agent-prompts/main/poteto/README.md
Apply challenge #03 to my current project. Start with one bug fix from the Git history and show how the property test catches the original bug.
```
