---
title: Tick a to-do done and delete one
status: done
started: 2026-12-06T13:19:05Z
completed: 2026-12-06T14:11:37Z
pr: pr-merge:4
estimate: 120
asked: 3
returns: 2
findings: 5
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
verdict: PASSED
archived: 2026-12-06T14:11:37Z
---

Plan: docs/plan/todo-loop-first-round.md

## Scope

- **Outcome:** each to-do in `index.html` has a checkbox and a delete button. Ticking the checkbox shows the to-do struck through as done (unticking shows it open again); pressing delete removes that to-do from the list. After reloading the page, every done mark and every deletion is still there, in the same order.
- **How it is proved:**
  1. `node --test` in the repository root runs tests of the list logic (mark done, unmark, delete, save, load, and loading a list saved by the add-todo version) and reports `fail 0`.
  2. A headless browser run (`agent-browser`) opens `file://…/index.html`, adds "buy milk", "call mom" and "pay rent", ticks "call mom", deletes "pay rent", reloads, and reads back "buy milk" (open) and "call mom" (struck through), in that order; the run's output and a screenshot are recorded in the pull request.
- **Known limit (his ruling, Progress Q14 A, 2026-12-06):** a to-do's id comes from the clock and a random value. If an id repeats, which a verifier showed only by forcing both to fixed values, a stale tab's click may act on the newer to-do that carries it. This is accepted, not fixed.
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

## Stage Report: verify (cycle 2)

- DONE: Confirm the head of PR #4 against the local branch.
  On 2026-12-06, `gh pr view 4 --repo iamcxa/de-lab-todo --json headRefOid` and `git rev-parse HEAD` both returned `9f3eb3ef8b0bc4b0865f608c5eb496a2159245ff`. The worktree was clean. Both the committed and working-tree comparisons with that head were empty for `index.html`, `todo.js` and `test/`.
- DONE: Run both proofs from Scope.
  `node --test` reported `tests 16`, `pass 16`, `fail 0`. In headless `agent-browser` 0.32.0 at `file://…/index.html`, clearing local storage and reloading gave `[]`. I added “buy milk”, “call mom” and “pay rent”, ticked “call mom”, deleted “pay rent” and reloaded. The browser returned `[["buy milk",false,"none"],["call mom",true,"line-through"]]` in display order (text, checkbox, computed decoration).
- DONE: Untick and reload, delete the first and only items, and tick then delete the same item.
  Unticking “call mom” and reloading opened both rows. Deleting the first and reloading left `[["call mom",false,"none"]]`. Ticking the remaining row showed `[["call mom",true,"line-through"]]`. Deleting it and reloading gave `[]`.
- DONE: Render HTML as text and load legacy or corrupt saved data.
  After reload, the label and its child element count were `["<b>milk</b>",0]`. An array of two strings under `lab-todo.items` displayed two open rows in order. Ticking the second and reloading preserved only its strike-through. Malformed JSON displayed `[]`, and adding a new item then reloading returned `[["recovered",false,"none"]]`.
- DONE: Verify same-text delete, tick and untick in two real tabs.
  `agent-browser tab list` showed `t1` and `t2` on the same file. Each of the 84 explicit switches was confirmed by reading the destination's distinct `window.name` before acting. With two rows named “repeat”, deleting the open row in the first tab and deleting its stale copy in the second left `[["repeat",true,"line-through"]]` in both tabs after reload. A stale tick on a deleted row left the open survivor open. A stale untick on a deleted row left the checked survivor checked. Ticking or unticking the surviving row at its former position changed only that row. With distinct labels, a repeated stale delete left “middle” and “last” in order.
- DONE: Exercise both older save formats with stale actions.
  I repeated the two-tab checks starting from plain strings and from `{text, done}` objects without IDs. Both tabs loaded the original ID-less save before the first deletion in each format's shifted-row test. The survivor kept its persisted ID after moving to the first position. Both tabs reloaded to `[["repeat",true,"line-through"]]` after ticking the moved row and `[["repeat",false,"none"]]` after unticking it.
- DONE: Check for ID collisions during rapid additions.
  I submitted 250 items through the page form in one loop, using the unmodified clock and random source. After reload the browser reported `{"maxInSameMillisecond":14,"ordered":true,"rows":250,"unique":250}`. No IDs collided in this run.
- FAILED: Keep actions on one row when stored or generated IDs collide.
  **Material.** With three displayed rows (“alpha”, “beta”, “keep”) and the first two sharing an ID, ticking “alpha” also ticked “beta”, and unticking “beta” reopened both. Deleting only “alpha” and reloading left `[["keep",false,"none"]]`. A stored `old-1` next to an ID-less second row produced the same collision during loading. Deleting the second row left `[]`. Numeric and null IDs alone received distinct positional IDs, and a lone empty ID remained individually deletable.
  In a separate empty list, I held the clock and random value constant for two form submissions, then restored both. The app saved “first added” and “second added” with the same ID, `mywpiww0-i`. Deleting the second and reloading left `[]`. This was a forced collision. In `removeTodo`, `return items.filter(function (item) { return item.id !== id; });` removes every match. In `setDone`, `item.id === id` updates every match. This violates the scoped promise that pressing delete “removes that to-do from the list.”
- DONE: Review the product diff, the PR's recorded proof and the committed screenshot.
  `git diff origin/main...9f3eb3e -- index.html todo.js test/` showed the controls, mock-up styles, persistence and tests for this outcome. The other changed paths contain workflow records (including `LEARNING.md`) and the proof PNG. I inspected the committed image. My screenshot after the Scope run had the identical Git blob `085b61c6a7a7758174c08c8c3ff15c1aa7317a01`. The PR body links the image and records the expected two rows.
  **Non-material evidence discrepancy.** The PR body's raw storage example shows `{"text":"buy milk","done":false}` without an ID, while the live save held a string ID for each row. Its untick reference says “test 7”, while the PR's own output numbers that test 8.
- DONE: Check CI once on the verified PR head.
  One `gh pr checks 4 --repo iamcxa/de-lab-todo` call on 2026-12-06 reported `GitGuardian Security Checks  pass` and `node-test  pass`.

Verdict: REJECTED

Head checked: `9f3eb3ef8b0bc4b0865f608c5eb496a2159245ff`

**Tool friction (non-material).** The first browser batch could not write its daemon socket in the sandbox (“Operation not permitted”). The approved retry completed. A scratch evidence reader initially expected `id` in the tab list. Reading its actual `tabId` field resolved that without repeating the browser run.

### Summary

The Scope proofs passed, and the cycle 1 stale-delete failure stayed fixed in two real tabs for current and legacy saves. Verification is rejected because a single delete permanently removes two displayed to-dos when their IDs collide, including a collision created by the app under controlled conditions.
- Cycle 2: verify REJECTED on 9f3eb3e. When two stored to-dos share an id, one delete removes both and one tick changes both (`removeTodo` and `setDone` act on every match). Shared ids came from a hand-made save (two equal ids, or a stored `old-1` beside an id-less row) or from a forced clock-and-random collision. PROTOCOL 10 applies: this is the second miss on the same problem, which is which row an action hits.
  - Pain now: a wrong extra row is lost only when ids repeat. The app's own ids (`Date.now` in base 36 plus the `Math.random` digits) repeat only when the verifier forces them. By reading the code (not run), saves written by the app never mix stored and derived ids, so the realistic path is a corrupt or hand-edited save.
  - Shared assumption of both tries: every id in storage is unique. Nothing enforces it at load, so each fix still trusts the stored data.
  - Does it need solving: the scope promises delete removes "that to-do", and enforcing unique ids at load costs a few lines. The next try therefore enforces unique ids on both sides: a new id is checked against the freshly reloaded list, and load repairs repeats the same way in every tab. Repair at load alone would not be enough: two app-written rows sharing an id would be renamed at the click's reload, and the click would hit the other row.

## Stage Report: build (cycle 3)

- DONE: Hold the rule that one click changes at most one row, either the one clicked or none, for any save the page can read or write.
  Commit 2d97b35 makes ids unique where they are made. `addTodo` checks each new id against the ids in the list just reloaded from storage. If the id is taken, it adds a `-n` suffix (`freeId`). `loadTodos` keeps a stored id unless it is missing or repeats an earlier row. Such a row gets `old-<position>`, suffixed until it matches no stored id and no id already given. The result depends only on the save, so every tab derives the same ids.
- DONE: Required test 1: two equal stored ids, tick one, then delete one.
  Test 17 stores "alpha" and "beta" with one id, plus "keep". It ticks alpha, deletes alpha, then ticks beta from a stale second tab, and expects exactly one row to change each time. It fails on 9f3eb3e, and it fails when load stops renaming repeated ids.
- DONE: Required test 2: a stored `old-1` beside an id-less row.
  Test 18 puts a stored `old-1` first and expects the id-less row to get a different id. Test 19 puts a stored `old-1` after two id-less rows and expects it to keep `old-1`, with all three ids distinct. Both fail on 9f3eb3e. Test 19 also fails when a derived id is not checked against stored ids.
- DONE: Required test 3: two adds given the same id, then deleting each one without a reload.
  Test 20 holds `Date.now` and `Math.random` constant, adds two to-dos and expects different ids. Deleting the second leaves only the first; deleting the first then leaves none. It fails on 9f3eb3e, and it fails when `addTodo` stops checking taken ids.
- DONE: Keep the cycle-1 tests passing, and rerun `node --test` and the scope browser run.
  On 2026-12-06, `node --test --test-reporter=tap` on Node v24.18.0 printed `# tests 20`, `# pass 20`, `# fail 0`; the cycle-1 stale-tab test (14) passes. In the agent-browser 0.32.0 scope run, after the reload the rows read `[["buy milk",false,"none"],["call mom",true,"line-through"]]`. The screenshot has the same Git blob as the committed one (`085b61c`), so the PNG did not change.
- DONE: Rerun case 1 and the two-tab same-text case in the browser.
  Case 1 stored alpha and beta with one id, plus keep. Ticking alpha changed only alpha. Ticking then unticking beta left alpha done and beta open. Deleting alpha and reloading left `[["beta",false,"none"],["keep",false,"none"]]`. In the two-tab case (tabs t1 and t2, each confirmed by `window.name`), the stale tab's delete left `[["repeat",true,"line-through"]]` in both tabs after a reload.
- DONE: Fix the PR body: the storage example and the untick test number.
  The storage example now shows the stored value captured on 2026-12-06, with an `id` on each item. "test 7" now reads "test 8", the untick test's number. No other part of the body was changed, so its Proof 1 block still lists the 16 tests from cycle 2.
- DONE: Commit, push, and read `gh pr checks 4` once.
  The checks result is in the hand-back message, because it is read after this report is pushed.

### Summary

Both earlier fixes assumed stored ids were unique. Now new ids are checked against the reloaded list, and load renames missing or repeated ids the same way in every tab, never reusing a stored id. Each of the four new tests fails on 9f3eb3e and passes now, and the browser runs confirm one click changes one row. The PR is still a Draft and is not merged.

## Stage Report: verify (cycle 3)

- DONE: Confirm the head of PR #4 and compare the local product files.
  On 2026-12-06, `gh pr view 4 --repo iamcxa/de-lab-todo --json headRefOid` and `git rev-parse HEAD` both returned `b880ad8278511b7884b0cdab134fb3144c311791`. The worktree was clean on `complete-and-delete`. The diff between that head and the working copies of `index.html`, `todo.js` and `test/` was empty.
- DONE: Run both Scope proofs.
  `node --test` reported `tests 20`, `pass 20`, `fail 0`. In headless `agent-browser` 0.32.0 at `file://…/index.html`, clearing local storage and reloading returned `[]`. I added “buy milk”, “call mom” and “pay rent”, ticked “call mom”, deleted “pay rent” and reloaded. The rendered text, checkbox state and computed decoration were `[["buy milk",false,"none"],["call mom",true,"line-through"]]`.
- DONE: Untick in the browser and reload.
  Unticking “call mom” and reloading returned `[["buy milk",false,"none"],["call mom",false,"none"]]`.
- DONE: Delete the first item and the only item. Tick then delete the same item.
  Deleting the first row and reloading left `[["call mom",false,"none"]]`. Ticking that last row gave `[["call mom",true,"line-through"]]`. Deleting it and reloading returned `[]`.
- DONE: Render HTML in a to-do as text.
  After adding `<b>milk</b>` and reloading, the label text was exactly `<b>milk</b>` and its `childElementCount` was `0`.
- DONE: Load a list saved by the previous version.
  With `["old first","old second"]` under `lab-todo.items`, both rows opened unchecked in that order. After ticking the second and reloading, the browser returned `[["old first",false,"none"],["old second",true,"line-through"]]`.
- DONE: Load corrupt saved data.
  The malformed value `{truncated` loaded as `[]`. Adding a to-do and reloading gave `[["recovered",false,"none"]]`.
- DONE: Rerun the cycle 1 same-text stale delete and tick in two real tabs. Confirm each tab switch.
  `tab list` showed `t1` and `t2` on the same file. All 30 explicit switches were followed by a successful check of the destination URL and its distinct `window.name` before any action. After tab A deleted the first “repeat”, tab B still displayed both copies. Deleting the stale copy left `[["repeat",true,"line-through"]]` in both tabs after reload. In a separate run with both copies open, ticking the stale copy left `[["repeat",false,"none"]]` in both tabs after reload.
- DONE: Tick, untick and delete each of two rows with equal stored IDs.
  I started each row's run with “alpha” and “beta” both saved as `x`, alongside “keep”. The first click persisted IDs `["x","old-1","k"]` in both runs. After each tick and untick, the other two rows stayed open after reload. Deleting “alpha” left “beta”, “keep”. Deleting “beta” from a fresh copy left “alpha”, “keep”.
- DONE: Load a stored `old-1` before and after ID-less rows, including a save with occupied suffixes.
  Ticking the ID-less row and reloading gave IDs `["old-1","old-1-1"]` with the stored ID first and `["old-0","old-1-1","old-1"]` with it last. With both `old-1-1` and `old-1-2` reserved too, the repaired row received `old-1-3`. In all three runs only the clicked row was checked, and deleting it preserved the others in order after reload.
- DONE: Force equal clock and random values for two adds, then delete each.
  With both rows still present, two form submissions produced IDs `["1-i","1-i-1"]`. I tried both deletion orders without reloading between clicks. Each first delete left just the other row. After each second delete, reload returned `[]`.
- DONE: Act from a stale tab after both tabs load the same repeated IDs.
  Both tabs initially loaded “alpha” and “beta” with ID `x`, plus “keep”. Tab A deleted “alpha”. In separate runs, tab B deleted its stale “alpha” or ticked its surviving “beta” at its old position. After reload both tabs showed “beta”, “keep” in order. Only the latter run showed “beta” checked.
- FAILED: A stale click must change only the clicked to-do or none when a later add reuses a deleted ID.
  **Material.** The original and replacement were both added through the form. With the clock and random value fixed, the original had ID `1-i`. Tab A deleted it and added “replacement”, also saved with `1-i`. Tab B still showed `[["original",false,"none"]]`, while A showed `[["replacement",false,"none"]]`. Clicking delete on “original” left `[]` after reload in both tabs. Repeating the sequence and clicking its checkbox instead left `[["replacement",true,"line-through"]]` in both tabs. The forced inputs establish the failure when an ID recurs. Its frequency with ordinary clock and random values was not measured.
  In `addTodo`, `freeId(Date.now().toString(36) + '-' + Math.random().toString(36).slice(2), idsOf(items))` checks only IDs still present. The old tab's handlers call `todos.remove(item.id)` and `todos.setDone(item.id, box.checked)`, so they act on the replacement carrying the reused ID.
- DONE: Review the product diff and inspect the committed proof screenshot.
  `git diff origin/main...b880ad8 -- index.html todo.js test/` showed the checkbox and delete controls, their styling, persistence, ID handling and tests. Other changed paths contain workflow records and the proof PNG. I inspected the committed PNG and captured the same state in the Scope run. Both images had Git blob ID `085b61c6a7a7758174c08c8c3ff15c1aa7317a01`. The PR body records the expected browser output and links that screenshot.
  **Non-material.** The PR body's earlier test block ends with `# tests 16`. The head checked here ran 20.
- DONE: Check CI once on the verified head.
  One `gh pr checks 4 --repo iamcxa/de-lab-todo` call reported `GitGuardian Security Checks` pass and `node-test` pass.

Verdict: REJECTED

Head checked: `b880ad8278511b7884b0cdab134fb3144c311791`

**Tool friction (non-material).** The job runner could not open its own log in the sandbox (`EPERM: operation not permitted`). The approved retry ran the full browser batch.

### Summary

Both Scope proofs and the earlier collision cases passed. Verification is rejected because a stale tab can delete or check a different to-do after the app reuses the deleted row's ID.
- Cycle 3: verify REJECTED on b880ad8. With the clock and random value forced equal, a later add reused a deleted row's id, and a stale tab's click then hit the replacement. Its frequency under the real clock and random source was not measured. This is the third miss on the same problem, so per the feedback flow it goes to the Captain rather than a fourth round.
  He ruled Q14 A (2026-12-06): accept it as a known limit stated in ## Scope; no code change; verify cycle 4 checks the same head against the amended scope.

## Stage Report: verify (cycle 4)

- DONE: Confirm the head of PR #4 and compare it with the local branch.
  On 2026-12-06, `gh pr view 4 --repo iamcxa/de-lab-todo --json headRefOid` returned `b880ad8278511b7884b0cdab134fb3144c311791`. Local HEAD on `complete-and-delete` was `ef78d0cb1d057a0b8ef7fc0eed74994d6664aaeb`, four commits ahead. The worktree was clean. Only this task file differed.
- DONE: Confirm the product files match those verified in cycle 3.
  Cycle 3 recorded the same PR head. `git ls-tree` at that head and at local HEAD gave identical objects for `index.html` (`1141f55`), `todo.js` (`d7c4240`) and the entire `test/` tree (`2d04059`). The working-tree comparison against the PR head was also empty for all three paths.
- DONE: Run both Scope proofs.
  On Node v24.18.0, `node --test` reported `tests 20`, `pass 20`, `fail 0`. In headless `agent-browser` 0.32.0 at `file://…/index.html`, I cleared local storage, reloaded to `[]`, added “buy milk”, “call mom” and “pay rent”, ticked “call mom”, deleted “pay rent” and reloaded. The rendered text, checkbox state and computed decoration were `[["buy milk",false,"none"],["call mom",true,"line-through"]]`.
- DONE: Untick in the browser and reload.
  Unticking “call mom” and reloading returned `[["buy milk",false,"none"],["call mom",false,"none"]]`.
- DONE: Delete the first and only items, including ticking and deleting the same item.
  Deleting the first row and reloading left only “call mom”. Ticking it gave `[["call mom",true,"line-through"]]`. Deleting it and reloading gave `[]`.
- DONE: Render HTML in a to-do as text.
  After adding `<b>milk</b>` and reloading, the label contained that literal text and its `childElementCount` was `0`.
- DONE: Load a list saved by the previous version.
  With `["old first","old second"]` under `lab-todo.items`, both rows loaded open in order. Ticking the second and reloading gave `[["old first",false,"none"],["old second",true,"line-through"]]`.
- DONE: Load corrupt saved data.
  The malformed value `{broken` loaded as `[]`. Adding “recovered” and reloading gave `[["recovered",false,"none"]]`.
- DONE: Delete from a stale list in two real tabs and confirm each switch.
  `tab list` showed `t1` and `t2`. Each switch checked the file URL and the destination's distinct `window.name` before the next action. After the first tab deleted the open “repeat”, the second still showed both rows. Deleting its stale open row left `[["repeat",true,"line-through"]]` in each tab after reload.
- DONE: Review the product diff and inspect the proof screenshot.
  `git diff origin/main...b880ad8 -- index.html todo.js test/` showed the controls, the two CSS rules, persistence and compatibility logic, and their tests. The remaining paths contained workflow records and the proof PNG. I inspected the committed screenshot and captured the Scope result independently. Both images had Git blob ID `085b61c6a7a7758174c08c8c3ff15c1aa7317a01`.
- DONE: Check CI once on the verified head.
  One `gh pr checks 4 --repo iamcxa/de-lab-todo` call reported `GitGuardian Security Checks` and `node-test` both `pass`.
- DONE: Verify the product against the amended Scope, including the accepted limit.
  The amendment is in local commit `ef78d0c`. Cycle 3 recorded the original and replacement both receiving `1-i` with fixed clock and random values. At the same product head, `addTodo` still checks the IDs of the current items only. The amended Scope accepts the resulting stale click under Progress Q14 A. The fresh two-tab run above used ordinary clock and random values.
- DONE: Check the PR body against the head, the current test output and the known limit.
  `gh pr view 4 --repo iamcxa/de-lab-todo --json body` includes “If an id repeats, a stale tab's click may act on the newer to-do that carries it.” The body lists all 20 current tests, reports `# pass 20` and `# fail 0`, gives the verified browser result and links the matching PNG. Its test heading has the attribution error below.

Verdict: PASSED

Head checked: `b880ad8278511b7884b0cdab134fb3144c311791`

**Non-material finding.** The PR test heading says “head 3322da4” above `# tests 20`. Running the test file from that revision against its own implementation yielded `tests 16`. The following sentence, “Rerun on b880ad8”, identifies the revision that actually produced 20 passes.

**Method friction.** The conflicting revision labels required a separate run of the earlier test file to establish which result belonged to each head.

### Summary

The unchanged product passed both proofs against the amended Scope. A stale delete preserved the completed same-text row in both tabs, and the PR discloses the accepted risk of reusing a deleted ID.

## Stage Report: review

- DONE: Review pr-4 on head b880ad8 listed and disposed every finding; verdict PASSED; PR #4 squash-merged as e345cb2 after his Q15 A.
  `docs/review/_archive/pr-4.md`: 5 findings from Paseo Codex (auto-review). F1 (an old-version tab overwrites the new format) went to him as the stored-data merge question, Q15 A. F2 and F4 were declined. F3 and F5 were declined here and filed as `keyboard-and-screen-reader`. Verify cycle 4 PASSED, CI passed and review passed, all on b880ad8278511b7884b0cdab134fb3144c311791; merged with `--match-head-commit`.

### Summary

The PR merged on the head that verify, CI and review all checked, with his word on the changed saved format.

## Stage Report: learn

- DONE: One entry appended to LEARNING.md for this task.
  `## complete-and-delete …` with `Hurt:` and `Skipped:` filled. This is the first closed task of the stage-report-shape trial (1 of 3).

### Summary

Recorded what this task cost. The trial reads after two more closed tasks.
