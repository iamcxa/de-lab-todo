---
title: Scope names what happens when saved data changes underneath
status: proposed
started: 2026-12-06
completed:
verdict:
rests_on: [complete-and-delete, keyboard-and-screen-reader]
expects: returns down
after: 3
baseline:
task:
---

## Change

- **File:** `docs/dev/README.md`, the `### \`scope\`` section's **Bad:** line.
- **Line changed:** "- **Bad:** a proof nobody can run." becomes "- **Bad:** a proof nobody can run; a task that reads or writes saved data with no word on what happens when that data changed since the page loaded (another tab, another device)."
- **Answers the `Hurt:` seen twice:** complete-and-delete (three verify returns on which row a click acts on in a stale tab; "## Scope ... never named two open tabs") and keyboard-and-screen-reader (one verify return on focus in a stale tab; the scope's two-tab line "did not say where focus goes when another tab has changed the list").
- **Removes:** nothing; it extends the existing Bad line rather than adding a rule.
- **Expects:** `returns` down over the next three closed tasks; read with `learn.py numbers`.
- **Not chosen now:** the `Skipped:` line seen three times (pr-3, pr-5, pr-6: the PR review changed nothing). Deleting the review would touch PROTOCOL H1, which changes only with his confirmation; one change at a time.
