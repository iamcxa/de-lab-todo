---
title: Add a to-do that survives a reload
status: build
started: 2026-12-06
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/1
estimate: 240
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:add-todo:scope
          stage: scope
          attempts:
            - id: gate-attempt:add-todo-scope-1
              briefing:
                id: briefing:add-todo:scope:attempt-1:revision-1
                digest: sha256:835e1b7de3f4fae4e08a87e5c82d6ebca3ac81fea648d5fe63fded3f81095155
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:add-todo:scope:1
                briefing: briefing:add-todo:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T08:02:39.525672Z"
                decision: approve
                reason: Captain replied 'Q3 A' in this conversation, 2026-12-06
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-add-todo
---

Plan: docs/plan/todo-loop-first-round.md

## Scope

- **Outcome:** he opens `index.html` straight from disk in a browser (no install, no server), types a to-do, presses Enter (or clicks the add button), and sees it at the bottom of the list. A blank or spaces-only entry adds nothing. After reloading the page, every to-do he added is still listed, in the same order.
- **How it is proved:**
  1. `node --test` in the repository root runs tests of the list logic (add, ignore blank, save, load) and prints `# fail 0`.
  2. A headless browser run (`agent-browser`) opens `file://…/index.html`, adds "buy milk" and "call mom", adds a blank entry, reloads, and reads exactly those two items back in that order; the run's output and a screenshot are recorded in the pull request.
- **Not included:** ticking done, deleting, editing, reordering, dates, projects, sync, styling beyond the mock-up (`docs/plan/_archive/todo-loop-first-round/mockup.html`), any build step or dependency.

