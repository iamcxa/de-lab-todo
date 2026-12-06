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

## Stage Report: build

- DONE: The outcome in ## Scope is built in the worktree: under the list one line reads 還有 N 件未完成, changes at once on add, tick, untick and delete, reads 全部完成 when the list has items and none is open, and shows nothing when the list is empty; each tab counts the list it shows; nothing outside the scope added and the saved format unchanged.
  Commit 665f12e touches only index.html (one empty `<p id="c">` under the list), todo.js (plain `openCountLine(items)`, written by `render` after the rows) and test/todo.test.js; storage key, saved shape, id logic, change order and #5's focus and labels untouched; no cross-tab code.
- DONE: Both proofs from ## Scope were actually run and their output recorded: node --test covering the count and reporting fail 0, and one agent-browser run adding three to-dos, ticking one, deleting one and reloading, reading the line after each step.
  2026-12-06, Node v24.18.0 on 665f12e: tests 23, pass 23, fail 0; the three new tests (empty list gives empty line; open count and 全部完成; line follows add/tick/untick/delete to empty) fail 2 each when the open filter is inverted or the empty-list guard removed. agent-browser 0.32.0 read "", 還有 1/2/3 件未完成 on the adds, 2 after tick, 1 after delete, 1 after reload (a superset run also untick/re-tick, 全部完成, empty ""); full transcript in the PR body.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with the proof output in its body, and its URL is given in the stage report so the FO can set pr.
  https://github.com/iamcxa/de-lab-todo/pull/6 (Draft; body says the diff also carries the unpushed docs/ workflow commits). One read of `gh pr checks 6` on 665f12e: node-test pending.

### Summary

Added a count line under the list, computed by a plain `openCountLine` function that `node --test` exercises, with the screen code only writing its text on each render. Both proofs ran on 2026-12-06 and are recorded in Draft PR #6. Not done: the line is not announced to screen readers when it changes (no live region; scope did not ask), the PR is not marked ready and not merged.
