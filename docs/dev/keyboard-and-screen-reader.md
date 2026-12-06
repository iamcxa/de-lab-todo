---
title: Keyboard and screen-reader use of the list
status: build
started: 2026-12-06T14:27:30Z
completed:
pr:
estimate: 60
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:keyboard-and-screen-reader:scope
          stage: scope
          attempts:
            - id: gate-attempt:keyboard-and-screen-reader-scope-1
              briefing:
                id: briefing:keyboard-and-screen-reader:scope:attempt-1:revision-1
                digest: sha256:d4d37115e202b18956085a831e79cb309ea7fd0578fd1ef2ab25b60887155445
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:keyboard-and-screen-reader:scope:1
                briefing: briefing:keyboard-and-screen-reader:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T14:27:22.487925Z"
                decision: approve
                reason: Captain replied 'Q17 A' in this conversation, 2026-12-06; Q17 approved this scope as written
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-keyboard-and-screen-reader
---

From review pr-4 (F3, F5), 2026-12-06: each checkbox and delete button carries no to-do name for a screen reader, and ticking a box re-renders the list and drops keyboard focus.

Plan: docs/plan/todo-loop-second-round.md (approved Q17 A, which also approves this scope as written).

## Scope

- **Outcome:** a screen reader names each checkbox and each delete button after its to-do, for example 「完成：buy milk」 and 「刪除：buy milk」. After a tick, keyboard focus stays on that checkbox. After a delete, focus moves to the next row's checkbox, or to the input when no row is left.
- **Two tabs:** nothing new; each tab acts as it does today.
- **How it is proved:** `node --test` reports fail 0. One `agent-browser` run reads the accessibility names from its snapshot, presses Space on the second checkbox and finds focus still there, then deletes a row and finds focus on the next row.
- **Not included:** editing text, reordering, filters, a clear-done button, live cross-tab updates, any change to the saved format.
