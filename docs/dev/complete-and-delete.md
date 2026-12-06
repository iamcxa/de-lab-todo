---
title: Tick a to-do done and delete one
status: verify
started: 2026-12-06T13:19:05Z
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/4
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

## Stage Report: build

- DONE: The outcome in ## Scope is built in the worktree: each to-do has a checkbox (tick = struck through as done, untick = open) and a delete button; done marks and deletions survive a reload in order; a list saved by the add-todo version still loads; nothing outside the scope added.
  Commit 14b01cd changes only index.html (copies the mock-up's two CSS rules `li.done span` and `.del`), todo.js and test/todo.test.js. The storage key stays `lab-todo.items`. A string array saved by the old version loads as open to-dos. Tick and delete reload from storage, then save, then update memory, and apply only when storage still holds the same text at that position.
- DONE: Both proofs from ## Scope were actually run and their output recorded: node --test reporting fail 0, and the agent-browser run (add three, tick one, delete one, reload, read back two with the right done state, in order) with a screenshot.
  On 2026-12-06 under Node v24.18.0, `node --test --test-reporter=tap` printed `# tests 12`, `# pass 12`, `# fail 0`. Tests 7 to 9 cover tick, untick, delete and reload order; they fail if setDone or removeTodo changes the wrong row. Test 10 fails if the step that turns old string saves into to-dos is removed (checked by disabling it). Tests 11 and 12 cover a failed save and a stale tab; test 12 fails if the same-text check is removed (checked by disabling it). On 2026-12-06, agent-browser 0.32.0 ran in a fresh session with storage cleared. After the reload it read back `buy milk` (unchecked, no strike-through) and `call mom` (checked, `line-through`), in that order. The screenshot is committed as docs/dev/complete-and-delete/proof/after-reload.png (commit 3667c66). The full output is in the PR body.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo carrying only the product change (index.html, todo.js, test/), with the proof output in its body, and its URL is given in the stage report so the FO can set pr.
  https://github.com/iamcxa/de-lab-todo/pull/4 is open as a Draft. Exception for the first officer to rule on: commit 3667c66 adds the proof screenshot under docs/dev/, outside the three product paths, as PR #1 did. The PR body says its diff also carries the unpushed `docs/` workflow commits and the proof screenshot. A single read of `gh pr checks 4` printed: node-test pending, GitGuardian Security Checks pass.

### Summary

Built tick-done and delete on top of the add-todo code. Saved items changed from plain strings to `{text, done}`, and lists saved in the old string form still load. Every change reloads from storage, then saves, then updates memory, and a same-text check stops a stale tab from changing the wrong row. Both proofs were run and recorded in Draft PR #4.

Not done: the PR is not marked ready and not merged, and the browser run did not untick a box (the unit tests cover unticking). Known limit, also stated in the PR: a page still running the old version would read the new format as an empty list.
