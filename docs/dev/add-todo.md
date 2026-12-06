---
title: Add a to-do that survives a reload
status: verify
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


## Stage Report: build

- DONE: The outcome in ## Scope is built in the worktree: index.html opened from disk adds a to-do on Enter, ignores blank input, and keeps the list across reloads in order; nothing outside the scope added.
  Commit 30dcbd9: `index.html` (mock-up styles minus done/delete) loads classic script `todo.js` (addTodo, loadTodos, saveTodos over `localStorage`); `test/todo.test.js`. No checkbox, delete, or dependency.
- DONE: Both proofs from ## Scope were actually run and their output recorded: `node --test` printing `# fail 0`, and the agent-browser run (add two, add blank, reload, read back exactly two in order) with a screenshot.
  `node --test` (Node 24.18.0, 2026-12-06): 4 pass, `ℹ fail 0` with default reporter, `# fail 0` with `--test-reporter=tap`. Tests fail if add stops trimming/appending, accepts blank, or save/load loses order. agent-browser 0.32.0: count 2 before and after reload, texts `["buy milk","call mom"]`; screenshot `docs/dev/add-todo/proof/after-reload.png`.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with the proof output in its body, and its URL is given in the stage report so the FO can set `pr`.
  https://github.com/iamcxa/de-lab-todo/pull/1 (draft). Diff also carries the unpushed `docs/` workflow commits from local main, stated in the PR body.

### Summary

Built add-and-persist as one HTML page plus one classic script, list stored in `localStorage` as a JSON array of trimmed strings. Both proofs ran; only the Enter path was exercised in the browser, not the add-button click. Scope wording says `# fail 0`, but Node 24's default reporter prints `ℹ fail 0`; the TAP reporter gives the literal line.
