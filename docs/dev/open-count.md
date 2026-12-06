---
title: Show how many to-dos are still open
status: build
started: 2026-12-06T14:45:57Z
completed:
pr:
estimate: 60
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:open-count:scope
          stage: scope
          attempts:
            - id: gate-attempt:open-count-scope-1
              briefing:
                id: briefing:open-count:scope:attempt-1:revision-1
                digest: sha256:9d582382f3c83d1fb093d26bad236bdc7be5c4da01b15a6e0891217b94c2ccea
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:open-count:scope:1
                briefing: briefing:open-count:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T14:27:23.011927Z"
                decision: approve
                reason: Captain replied 'Q17 A' in this conversation, 2026-12-06; Q17 approved this scope as written
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-open-count
---

Plan: docs/plan/todo-loop-second-round.md (approved Q17 A, which also approves this scope as written). Waits for keyboard-and-screen-reader.

## Scope

- **Outcome:** under the list, one line reads 「還有 N 件未完成」. It changes at once on add, tick, untick and delete, and reads 「全部完成」 when the list has items and none is open. Nothing is shown when the list is empty.
- **Two tabs:** each tab's line counts the list that tab shows, which is refreshed on reload, as the rows are today. There is no live update across tabs.
- **How it is proved:** `node --test` covers the count. One `agent-browser` run adds three to-dos, ticks one, deletes one and reloads, reading the line after each step.
- **Not included:** editing text, reordering, filters, a clear-done button, live cross-tab updates, any change to the saved format.
