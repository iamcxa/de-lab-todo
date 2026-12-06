---
title: Add the stale-data clause to the scope stage's Bad line
status: build
started: 2026-12-06T15:33:51Z
completed:
pr:
estimate: 20
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:stale-data-scope-line:scope
          stage: scope
          attempts:
            - id: gate-attempt:stale-data-scope-line-scope-1
              briefing:
                id: briefing:stale-data-scope-line:scope:attempt-1:revision-1
                digest: sha256:186fd8501755ece7b4c5d7b74120d8cc7cc24937edabaca60e206ae190d63d4d
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:stale-data-scope-line:scope:1
                briefing: briefing:stale-data-scope-line:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T15:33:51.17586Z"
                decision: approve
                reason: Captain replied 'Q19 A' in this conversation, 2026-12-06; Q19 approved the exact line this task adds
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-stale-data-scope-line
---

From the learning change `stale-data-scope` (`docs/learn/stale-data-scope.md`), approved Progress Q19 A on 2026-12-06. That answer approved the exact line below, so it also settles this scope.

## Scope

- **Outcome:** in `docs/dev/README.md`, the scope stage's line "- **Bad:** a proof nobody can run." becomes "- **Bad:** a proof nobody can run; a task that reads or writes saved data with no word on what happens when that data changed since the page loaded (another tab, another device)." Nothing else in the file changes.
- **How it is proved:** `git diff origin/main...HEAD -- docs/dev/README.md` shows that one line replaced and nothing else; the new line is byte-equal to the "Line changed" text in `docs/learn/stale-data-scope.md`; CI passes.
- **Not included:** any other change to the method's pages, `learn.py`, or PROTOCOL.md.
