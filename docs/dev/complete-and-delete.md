---
title: Tick a to-do done and delete one
status: verify
started: 2026-12-06T13:19:05Z
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/4
estimate: 120
asked: 1
returns: 1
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

## Stage Report: verify

- DONE: Confirm the head of PR #4 and compare the local product files.
  On 2026-12-06, `gh pr view 4 --repo iamcxa/de-lab-todo --json headRefOid` returned `d78b4b763d913739b4f9a9f5e6f84bbe5763c6b3`. Local HEAD was `0d90e1e`, two commits ahead (`e1f9d62` records the PR and `0d90e1e` advances the stage). Both touched only this task file. Comparing the PR head with local HEAD and with the working tree returned empty diffs for `index.html`, `todo.js` and `test/`. The working tree was clean before verification.
- DONE: Run the two proofs from Scope.
  On 2026-12-06, `node --test` reported `tests 12`, `pass 12`, `fail 0`. In headless `agent-browser`, I opened `file://…/index.html`, cleared local storage, reloaded and saw `[]`. I added “buy milk”, “call mom” and “pay rent”, ticked “call mom”, deleted “pay rent” and reloaded. The browser returned `[["buy milk",false,"none"],["call mom",true,"line-through"]]` (text, checkbox, computed decoration).
- DONE: Untick in the browser, then reload.
  Unticking “call mom” and reloading returned `[["buy milk",false,"none"],["call mom",false,"none"]]`.
- DONE: Delete the first item and the only item. Tick and delete the same item.
  Deleting “buy milk” and reloading left only “call mom”. I ticked that remaining row, observed `["call mom",true,"line-through"]`, deleted it and reloaded to `[]`.
- DONE: Render HTML in a to-do as text.
  After adding `<b>milk</b>` and reloading, the text was exactly `<b>milk</b>` and the text span's `childElementCount` was `0`.
- DONE: Load a list saved by the previous version.
  I set `lab-todo.items` to `["old first","old second"]` and reloaded. Both rows were open, in order. Ticking the second and reloading returned `[["old first",false,"none"],["old second",true,"line-through"]]`.
- DONE: Load corrupt saved data.
  Setting the same key to `{broken` and reloading produced `[]`. Adding “recovered” and reloading produced `[["recovered",false,"none"]]`.
- FAILED: Delete from a stale list in two real tabs and confirm each switch.
  On 2026-12-06, `agent-browser tab list` showed `t1` and `t2`. A distinct `window.name` in each tab confirmed every switch before the next action. With distinct labels, a stale delete at a shifted position preserved “middle” and “last”. With two rows named “repeat”, one open and one done, both tabs initially showed the same pair. Deleting the open row in the first tab left `[["repeat",true,"line-through"]]`. The second tab still showed both rows. Pressing delete on its open row erased the completed row. Reloading each tab returned `[]`.
- DONE: Review the product diff and inspect the committed screenshot.
  `git diff origin/main...d78b4b7 -- index.html todo.js test/` showed checkbox and delete controls, their styling, storage compatibility and list tests. The full diff also carried workflow documents, including the root `LEARNING.md`. The PR body records the browser output and links the screenshot. I inspected the PNG and independently captured the same view. Both files had Git blob ID `085b61c6a7a7758174c08c8c3ff15c1aa7317a01`.
- DONE: Check CI once on the PR head.
  On 2026-12-06, one `gh pr checks 4 --repo iamcxa/de-lab-todo` call reported `GitGuardian Security Checks` pass and `node-test` pass.

Verdict: REJECTED

Head checked: `d78b4b763d913739b4f9a9f5e6f84bbe5763c6b3`

**Material finding.** A stale delete can permanently remove a different to-do with the same text. In `createTodoList.change`, the condition `current[index].text !== seen.text` cannot distinguish two such rows. The browser showed the completed survivor as `["repeat",true,"line-through"]` before the stale click and `[]` after reload. This violates the Scope requirement that delete “removes that to-do from the list.”

**Tool friction (non-material).** The sandboxed browser daemon exited during startup. After an approved launch, the next batch opened on `about:blank` and reported `Storage error: Uncaught`. Explicitly opening the file in the same batch as the checks allowed the full run to finish.

### Summary

The prescribed proofs passed, and the independent screenshot matched the committed PNG byte for byte. Verification is rejected because deleting the same open row from two tabs also deleted a separate completed row.

### Feedback Cycles

- Cycle 1: verify REJECTED on d78b4b7. A stale delete from a second tab removed a different to-do with the same text, because `createTodoList.change` guards on `current[index].text !== seen.text` alone (two "repeat" rows, one open and one done; the done one was erased). Returned to the builder by message; the status field stays at verify until the new head is verified.

## Stage Report: build (cycle 2)

- DONE: Make tick and delete act only on the exact to-do the user clicked, even when another to-do has the same text and a stale tab acts.
  Commit 3322da4 gives every to-do an `id` saved with it. Tick and delete name the to-do by id, and `createTodoList` applies them to the list just reloaded from storage, then saves, then updates memory. When the id is gone, delete removes nothing and tick changes nothing, so no other row is touched. The cycle-1 same-text check is removed, because matching by id makes it unnecessary.
- DONE: Lists saved by the add-todo version (plain strings) and by the d78b4b7 version (`{text, done}` without an id) still load.
  `loadTodos` gives an item without an id the id `old-<position>`. Every tab reading the same save gets the same ids, and the next save stores them. Tests 11, 12 and 16 cover this; replacing the position id with a random one made tests 4 and 10 to 16 fail.
- DONE: Add a test that fails on d78b4b7 and passes after the fix.
  Tests 15 and 16 set up two "repeat" rows, one open and one done (new and old-format saves). Tab A deletes the open row, then the stale tab B deletes and unticks its copy of it. Both tests expect only the done "repeat" to remain. The d78b4b7 API takes a position, so the same scenario was run against d78b4b7's `todo.js` in a temporary file outside the repo, and it reported `not ok` (`fail 1`). On the fix, making delete always remove the first row made tests 9, 10, 12 and 14 to 16 fail.
- DONE: Rerun `node --test` and the scope browser run.
  On 2026-12-06, `node --test --test-reporter=tap` on Node v24.18.0 printed `# tests 16`, `# pass 16`, `# fail 0`. In the agent-browser 0.32.0 scope run, after the reload the rows read `[["buy milk",false,"none"],["call mom",true,"line-through"]]`. The new screenshot has the same Git blob as the committed one (`085b61c`), so the PNG did not change.
- DONE: Rerun the two-tab same-text case in the browser.
  `tab list` showed t1 and t2, and each read printed that tab's `window.name`. Tab one deleted its open "repeat" row. Stale tab two still showed both rows and pressed delete on its open row. Tab two then showed `[["repeat",true,"line-through"]]`. After reloading, both tabs showed the same, and storage held one done "repeat".
- DONE: Commit, push, and read `gh pr checks 4` once.
  The checks result is in the hand-back message, because it is read after this report is pushed.

### Summary

The stale-delete bug came from naming a row by position and text. Rows are now named by a saved id, and ids for older saves come from their position, so all tabs derive the same ids. The fix was checked in unit tests and in two real browser tabs. The PR is still a Draft and is not merged.
