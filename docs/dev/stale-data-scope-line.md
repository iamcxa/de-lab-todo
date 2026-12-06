---
title: Add the stale-data clause to the scope stage's Bad line
status: scope
started:
completed:
pr:
estimate: 20
asked: 1
returns: 0
findings: 0
---

From the learning change `stale-data-scope` (`docs/learn/stale-data-scope.md`), approved Progress Q19 A on 2026-12-06. That answer approved the exact line below, so it also settles this scope.

## Scope

- **Outcome:** in `docs/dev/README.md`, the scope stage's line "- **Bad:** a proof nobody can run." becomes "- **Bad:** a proof nobody can run; a task that reads or writes saved data with no word on what happens when that data changed since the page loaded (another tab, another device)." Nothing else in the file changes.
- **How it is proved:** `git diff origin/main...HEAD -- docs/dev/README.md` shows that one line replaced and nothing else; the new line is byte-equal to the "Line changed" text in `docs/learn/stale-data-scope.md`; CI passes.
- **Not included:** any other change to the method's pages, `learn.py`, or PROTOCOL.md.
