---
title: Tick a to-do done and delete one
status: build
started: 2026-12-06T13:19:05Z
completed:
pr:
estimate: 120
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:complete-and-delete:scope
          stage: scope
          attempts:
            - id: gate-attempt:complete-and-delete-scope-1
              briefing:
                id: briefing:complete-and-delete:scope:attempt-1:revision-1
                digest: sha256:2afcee874de37910df1796a45a630661c5e121e1f448187b82042fc3f22fbae1
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:complete-and-delete:scope:1
                briefing: briefing:complete-and-delete:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T13:19:01.446621Z"
                decision: approve
                reason: Captain replied 'Q13 A' in this conversation, 2026-12-06
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-complete-and-delete
---

Plan: docs/plan/todo-loop-first-round.md

## Scope

- **Outcome:** each to-do in `index.html` has a checkbox and a delete button. Ticking the checkbox shows the to-do struck through as done (unticking shows it open again); pressing delete removes that to-do from the list. After reloading the page, every done mark and every deletion is still there, in the same order.
- **How it is proved:**
  1. `node --test` in the repository root runs tests of the list logic (mark done, unmark, delete, save, load, and loading a list saved by the add-todo version) and reports `fail 0`.
  2. A headless browser run (`agent-browser`) opens `file://…/index.html`, adds "buy milk", "call mom" and "pay rent", ticks "call mom", deletes "pay rent", reloads, and reads back "buy milk" (open) and "call mom" (struck through), in that order; the run's output and a screenshot are recorded in the pull request.
- **Not included:** editing a to-do's text, reordering, filtering, a confirm step before delete, styling beyond the mock-up (`docs/plan/_archive/todo-loop-first-round/mockup.html`), any build step or dependency.
