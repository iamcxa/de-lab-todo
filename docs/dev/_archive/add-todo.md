---
title: Add a to-do that survives a reload
status: done
started: 2026-12-06T08:00:41Z
completed: 2026-12-06T09:07:51Z
pr: pr-merge:1
estimate: 240
asked: 4
returns: 0
findings: 5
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
verdict: PASSED
archived: 2026-12-06T09:07:51Z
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

## Stage Report: verify

- DONE: Confirm the head of PR #1 and compare it with the tested checkout.
  On 2026-12-06, `gh pr view 1 --repo iamcxa/de-lab-todo --json headRefOid` returned `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`. Local HEAD was `eae78ea9b4409e54b1a5af5c49a1d7b6e6a94f1c`, its direct child, titled `advance: add-todo entering verify`. Only the task status and PR URL differed. Comparing the working copies of `index.html`, `todo.js` and `test/` with the PR head using `git diff --exit-code` produced no output and exited 0.
- FAILED: Run both scope proofs and exercise the additional browser cases.
  On 2026-12-06, `node --test` reported `ℹ pass 4` and `ℹ fail 0`. With `--test-reporter=tap` it printed `# fail 0`. An additional Node run asserted the full list after save/load and printed `ordered round trip: 252/252, including trimmed emoji and literal markup`. Malformed JSON and a saved object each loaded as `[]`. A mixed array retained `["first","last"]` in order.
  After reading `agent-browser --help`, I ran headless `agent-browser 0.32.0` against the worktree's `file://…/index.html` with an isolated socket and profile. It stopped before navigation. Its debug log recorded `Daemon error: Failed to bind socket: Operation not permitted (os error 1)`. Clearing localStorage, submitting by Enter and button, rejecting blanks, checking Unicode and edge spaces, reloading many items, recovering from corrupt browser storage and rendering markup as text all lack independent browser evidence. PR #1 already contains the earlier output and a screenshot showing “buy milk” above “call mom”.
- DONE: Read the product and test diff for additions outside scope.
  On 2026-12-06, `git diff origin/main...HEAD -- index.html todo.js test/` showed the mock-up's input, add button and list, the submit handler, local storage and four list-logic tests. The page loads `<script src="todo.js"></script>` directly and writes input with `span.textContent = text;`. The reviewed diff contains no additional feature, dependency or build step.

Verdict: REJECTED

PR head checked: `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`

- Material evidence gap: `Operation not permitted` blocked the independent browser proof. The Node run establishes string preservation. Only a browser run can establish how those strings appear on the page and whether both submission paths survive reload.
- Non-material tooling friction: `agent-browser --debug` repeated `Daemon process exited during startup with no error output.` The error was in a separate daemon log. The escalation tool returned `approval request failed`. Node's default reporter also required a second run to obtain the scope's literal `# fail 0`.

### Summary

The PR's list logic passed, and the reviewed changes fit the approved scope. Verification remains open until a fresh browser run completes the file-open, submission, rendering and reload checks on this head.

## Stage Report: verify

- DONE: Confirm the head of PR #1 and compare it with the tested checkout.
  On 2026-12-06, `gh pr view 1 --repo iamcxa/de-lab-todo --json headRefOid` returned `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`. `git rev-parse HEAD` returned `27f402660bf6dbcfa748dcca80008a654f5bd8c8` on `add-todo`. The checkout was three commits ahead. `git diff --name-status 3d4fbdb HEAD` listed only `docs/dev/add-todo.md`, and `git diff --exit-code 3d4fbdb -- index.html todo.js test/` exited 0 with no output.
- DONE: Run both scope proofs and exercise the additional browser cases.
  On 2026-12-06, `node --test` reported `ℹ pass 4` and `ℹ fail 0`. Running with `--test-reporter=tap` printed `# fail 0`.
  After reading `agent-browser --help`, I opened the worktree's `file://…/index.html` in a fresh headless session, cleared localStorage and reloaded. The visible list was `[]`. Enter added “buy milk” and clicking 新增 added “call mom”. Submitting an empty input with Enter and three spaces with the button left exactly `["buy milk","call mom"]` before and after reload. The fresh screenshot and the screenshot linked from PR #1 both show those two rows in order.
  I submitted `買牛奶 🥛 é` with spaces on both ends, literal HTML and script tags, then 150 numbered items through the add button. Comparing every visible row with the expected strings before and after reload returned `154/154 rows match in order; markup elements: 0` both times. The markup row contained `<span>&lt;b&gt;draft&lt;/b&gt; &lt;script&gt;42&lt;/script&gt;</span>`.
  I set `lab-todo.items` to malformed JSON (`{broken`) and reloaded. The page showed `[]`. I added a new item by button and reloaded again, yielding `["recovered"]`. A saved object (`{}`) also yielded `[]`, and a mixed array (`["first",null,7,"last"]`) yielded `["first","last"]`.
- DONE: Read the product and test diff for changes outside scope.
  On 2026-12-06, `git diff origin/main...HEAD -- index.html todo.js test/` showed the mock-up's form and list, the direct `<script src="todo.js"></script>` load, the submit handler, local storage and four list-logic tests. The diff introduced no additional feature, dependency or build step.

Verdict: PASSED

PR head checked: `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`

- No material finding. The independent browser run returned `["buy milk","call mom"]` after reload and `154/154 rows match in order; markup elements: 0` on the extended case.
- Non-material tooling friction. The default Node reporter printed `ℹ fail 0`, so recording the scope's literal `# fail 0` required a second run.

### Summary

Both proofs passed on the product files from PR #1. The fresh browser run covered the earlier evidence gap and confirmed both submission paths, ordered persistence, literal text rendering and recovery from corrupt storage.

## Stage Report: verify

- DONE: Confirm the head of PR #1 and compare it with the tested checkout.
  On 2026-12-06, `gh pr view 1 --repo iamcxa/de-lab-todo --json headRefOid` returned `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`. Local `git rev-parse HEAD` returned `7a2ae96d7920aaf08ccf94e08ca5a3f78c5d1699` on `add-todo`. The four extra commits changed only `docs/dev/add-todo.md`. Comparing the tested files with the PR head using `git diff --exit-code 3d4fbdb -- index.html todo.js test/` produced no output and exited 0.
- DONE: Run both scope proofs and exercise the additional browser cases.
  On 2026-12-06, `node --test` reported `ℹ pass 4` and `ℹ fail 0`. The TAP reporter printed `# fail 0`.
  A fresh headless `agent-browser` session opened the worktree's `index.html` from disk. Clearing localStorage and reloading produced `"empty storage and list"`. Enter added “buy milk” and clicking 新增 added “call mom”. Empty input via Enter and three spaces via the button left the visible rows exactly `["buy milk","call mom"]` before and after reload. The fresh screenshot and the screenshot linked in PR #1 both showed those two rows in that order. The PR body also records the required browser output.
  The browser submitted `  買茶 🍵 café  `, literal `<b>tea</b> <script type="application/json">42</script>`, and 200 numbered items using the page's form. Before and after reload every row matched its expected text and position. The browser returned `"matchingRows": 204`, `"unicode": "買茶 🍵 café"`, `"nestedMarkup": 0` and `"last": "Row 200"`.
  Seeding `lab-todo.items` with `{broken` and reloading returned `[]`. Adding “recovered” by button and reloading returned `["recovered"]`. A saved object also produced `[]`. A mixed array preserved the valid strings as `["first","last"]`.
- DONE: Read the product and test diff for changes outside scope.
  On 2026-12-06, `git diff origin/main...HEAD -- index.html todo.js test/` showed the mock-up's form and list, the local script, ordered storage, and four list-logic tests. The page loads `<script src="todo.js"></script>` directly. The reviewed changes stay within scope.

Verdict: PASSED

PR head checked: `3d4fbdb33187cf3c0c6924f062c613dce19cfa43`

- Material findings: none. The browser returned the expected two rows after reload and `"matchingRows": 204` in the extended case.
- Non-material tooling friction: Node's default reporter used `ℹ fail 0`, requiring a TAP run for the literal scope output. The browser CLI sent a relative screenshot path to its cache. An absolute path saved the screenshot in the worktree.

### Summary

Both scope proofs passed independently on the PR's product files. The browser confirmed both submission paths, ordered persistence, literal markup rendering and recovery after corrupt saved data.

## Stage Report: review

- DONE: Review round 1 on head b42894a listed and disposed every finding.
  `docs/review/pr-1.md`: 4 findings; F1 (`todo.js:47`, stale list across tabs overwrites storage) and F2 (`todo.js:49`, item kept in memory when the save throws) disposed `fix`; F3 (storage disabled) and F4 (conversation excerpt in a private repo) declined. Verdict not yet written; back to build for F1 and F2.

### Summary

The cross-family review found two real persistence bugs to fix and two findings declined as outside the task's purpose.

## Stage Report: build

- DONE: Fix F1 (two tabs: the second tab's stale copy overwrote the first tab's saved item).
  936bfc2: new `createTodoList(storage)`; its `add` reads the list from storage, appends, then saves. It no longer starts from the page's in-memory copy.
- DONE: Fix F2 (a failed save left the unsaved item in memory).
  936bfc2: `add` updates the page's copy only after `saveTodos` returns. A throwing save leaves the copy unchanged and the text stays in the input box.
- DONE: Add a test that fails without each fix.
  "two tabs adding in turn keep both items": with `add` starting from the page's copy (F1 reverted) it fails, `not ok 5`, `# fail 1`. "a failed save leaves neither memory nor storage holding the item": with the assignment moved before the save (F2 reverted) it fails, `not ok 6`, `# fail 1`. Both reverts were run on 2026-12-06 and the fix restored afterwards.
- DONE: Rerun `node --test`.
  `node --test --test-reporter=tap` (Node 24.18.0, 2026-12-06): `# tests 6`, `# pass 6`, `# fail 0`.
- DONE: Rerun the agent-browser scope proof (add two, add blank, reload, read back two in order).
  agent-browser 0.32.0, file://, after clearing storage: count 2 before reload, count 2 after, texts `["buy milk","call mom"]`. Screenshot `docs/dev/add-todo/proof/after-reload.png`.
- DONE: Browser check of the two-tab case.
  Tabs t1 and t2 both opened the page on an empty list; t1 added "bread", then t2 added "tea"; after a reload: old code (todo.js from 3d4fbdb) gave `["tea"]` (F1 reproduced), the fix gave `["bread","tea"]`. Screenshot `docs/dev/add-todo/proof/two-tabs.png`.
- SKIPPED: F3 (storage disabled) and F4.
  The coordinator says both were declined in review round 1.

### Summary

Fixed F1 and F2 in one place: the new `createTodoList` reads the latest saved list before each add and changes the page's copy only after the save succeeds. Each fix has a unit test, and I watched each test fail when its fix was reverted. In the browser, the old code lost "bread" and the fix kept both items. One side effect: a blank Enter now refreshes the list from storage.

## Stage Report: verify

- DONE: Confirm the head of PR #1 and compare it with the tested worktree.
  On 2026-12-06, `gh pr view 1 --repo iamcxa/de-lab-todo --json headRefOid` returned `feea746891e7aec4cc76ae67ee19fcaff10fdf6c` before and after the browser runs. `git rev-parse HEAD` returned its direct child `fca74ab263ab66bface5d09ec79d58a53879660c` on `add-todo`. The extra `advance:` commit changed only this task file. `git diff --exit-code feea746891e7aec4cc76ae67ee19fcaff10fdf6c -- index.html todo.js test/` exited 0 with no output.
- DONE: Run both scope proofs, exercise the extra inputs, and verify both review fixes.
  On 2026-12-06, `node --test` reported `ℹ pass 6` and `ℹ fail 0`. The TAP reporter printed `# fail 0`, including passes for the stale-tab and failed-save tests.
  A fresh headless `agent-browser` session opened the worktree's `index.html` from disk. Clearing localStorage and reloading gave `[]`. Enter added “buy milk” and the add button added “call mom”. Submitting empty input by Enter and spaces by button left exactly `["buy milk","call mom"]` before and after reload. The fresh screenshot and the screenshot linked in PR #1 both showed those two rows in order. The PR body also contains the reload output.
  The browser compared every row against its expected text and position before and after reload. Both checks returned `"ordered": 132`, ending at `"last": "Task 128"`. The form trimmed spaces around `帶藥 🧑🏽‍⚕️ é` and retained the emoji and combining accent. The row containing `<b>sample</b> <script type="application/json">42</script>` displayed the literal text with `"nested": 0` elements inside its span. Malformed saved JSON (`{broken`) reloaded as `[]`. After adding one item and reloading, the rows were `["recovered"]`.
  For F1, two real tabs opened with empty lists. After every switch I asserted a distinct `window.name` before acting. After tab 1 saved “library”, tab 2 still showed `[]` while its localStorage held `["library"]`. Clicking add in that stale tab appended “post office”. Both tabs showed `["library","post office"]` after their own reload. In `createTodoList.add`, `var current = loadTodos(storage);` supplies the list passed to `addTodo` on every submission.
  For F2, a browser probe retained a reference to the list instance mounted by the actual form. I made its storage write throw once and clicked add. The browser returned `"attempts": 1`, `"error": "QuotaExceededError"` and `"draft": "unsaved draft"`. The mounted list, visible rows and saved JSON each contained only `["already saved"]`. After restoring writes and submitting a different item, reload returned `["already saved","next saved"]`. In `createTodoList.add`, `if (next !== current) saveTodos(storage, next);` runs before `items = next;`.
- DONE: Read the product and test diff for anything outside scope.
  On 2026-12-06, `git diff origin/main...HEAD -- index.html todo.js test/` showed the form, add button and list, the direct script load, local persistence, and six list-logic tests. The renderer uses `span.textContent = text;`. The diff adds no other task operation, build step or dependency.

Verdict: PASSED

PR head checked: `feea746891e7aec4cc76ae67ee19fcaff10fdf6c`

- Material findings: none. Both tabs reloaded `["library","post office"]`, and the forced failed save left `"memory": ["already saved"]`.
- Non-material tooling friction: the browser CLI initially reported `Socket directory '~/.agent-browser' is not writable: Operation not permitted (os error 1)`. The normal permission request succeeded and the browser checks ran. Node's default reporter required a TAP run for the literal `# fail 0`.

### Summary

The PR head passed both scope proofs. A second tab with a stale list preserved the first tab's saved item, and a failed write left the draft available without adding it to memory or storage.

## Stage Report: review (cycle 2)

- DONE: Review `pr-1` closed with verdict PASSED.
  Round 2 on 04d8fc3: F1 and F2 fixed, F5 declined; 5 findings in all. Final-head check on 6ca785a (after the path removal and the merge of main) PASSED. PR #1 squash-merged as 9306446 at 2026-12-06T09:07:06Z under the README merge authority (H1: review PASSED, verify PASSED, CI green on the merged head).

### Summary

Review passed after one repair round; merged.

## Stage Report: learn

- DONE: One entry appended to LEARNING.md for this task.
  `## add-todo … asked=4 returns=0 findings=5` with `Hurt:` and `Skipped:` filled (commit "docs(learn): entry for add-todo"). Second entry; a spacedock report-format refusal appears in both entries' `Hurt:`, which the learn skill counts as a repeat.

### Summary

Recorded what this task cost.
