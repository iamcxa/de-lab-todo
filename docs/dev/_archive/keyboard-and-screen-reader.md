---
title: Keyboard and screen-reader use of the list
status: done
started: 2026-12-06T14:27:30Z
completed: 2026-12-06T14:45:50Z
pr: pr-merge:5
estimate: 60
asked: 1
returns: 1
findings: 2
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
verdict: PASSED
archived: 2026-12-06T14:45:50Z
---

From review pr-4 (F3, F5), 2026-12-06: each checkbox and delete button carries no to-do name for a screen reader, and ticking a box re-renders the list and drops keyboard focus.

Plan: docs/plan/_archive/todo-loop-second-round.md (approved Q17 A, which also approves this scope as written).

## Scope

- **Outcome:** a screen reader names each checkbox and each delete button after its to-do, for example 「完成：buy milk」 and 「刪除：buy milk」. After a tick, keyboard focus stays on that checkbox. After a delete, focus moves to the next row's checkbox, or to the input when no row is left.
- **Two tabs:** nothing new; each tab acts as it does today.
- **How it is proved:** `node --test` reports fail 0. One `agent-browser` run reads the accessibility names from its snapshot, presses Space on the second checkbox and finds focus still there, then deletes a row and finds focus on the next row.
- **Not included:** editing text, reordering, filters, a clear-done button, live cross-tab updates, any change to the saved format.

## Stage Report: build

- DONE: The outcome in ## Scope is built in the worktree: each checkbox and delete button carries its to-do's name for a screen reader; focus stays on a ticked checkbox and moves to the next row (or the input) after a delete; nothing outside the scope added and the saved format unchanged.
  ef1dce4 changes only the DOM block of todo.js (aria-label 完成：/刪除：<text>; render(focus) restores focus by id after a tick, by row position after a delete). Unspecified case, reading taken: deleting the bottom row while rows remain sends focus to the input; stated in the PR body for a ruling.
- DONE: Both proofs from ## Scope were actually run and their output recorded: node --test reporting fail 0, and one agent-browser run reading the accessibility names, pressing Space on the second checkbox and finding focus there, then deleting a row and finding focus on the next row.
  node --test at ef1dce4: tests 20, pass 20, fail 0 (logic and saved format only; the DOM block is not loaded by these tests). agent-browser 2026-12-06: snapshot names 完成：/刪除： for all three rows; Space on 2nd box gives active "完成：call mom", checked true; Enter on row 1 delete gives focus on "完成：call mom" (now first row). Falsifier: same Space step on unchanged code leaves focus on BODY with no label. Full output in the PR body.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with the proof output in its body, and its URL is given in the stage report so the FO can set pr.
  https://github.com/iamcxa/de-lab-todo/pull/5 (Draft). gh pr checks read once after opening: node-test pending; this reading predates the report commit.

### Summary

Added screen-reader names and focus restore to the list rows in todo.js only; data layer, saved format, id logic and two-tab behaviour untouched, no new node test since the behaviour is DOM-only and proved by the agent-browser run. The PR diff also carries local-main workflow commits (docs/ and a LEARNING.md entry), disclosed in the PR body. PR not marked ready and not merged.

First officer's reading, 2026-12-06: deleting the bottom row while other rows remain has no next row, and rows are still left, so the scope does not name a target. The builder's reading, focus to the input, is accepted. It is not a finding.

## Stage Report: verify

Verdict: REJECTED

Checked PR #5 head `9721e1f73539c1480c9785dfba33febbac285ee7` on 2026-12-06 UTC.

- DONE: Confirm the PR head and compare the local product files.
  `gh pr view 5 --repo iamcxa/de-lab-todo --json headRefOid` returned the checked SHA. The clean local branch was two commits ahead at `e1b570c` (`6635e5d` recorded the PR, then `e1b570c` advanced the stage). Only this task record differed. `git diff 9721e1f HEAD -- index.html todo.js test/` was empty.
- FAILED: Run both scope proofs and try the additional browser cases.
  `node --test` reported “tests 20”, “pass 20”, “fail 0”. In a fresh headless `agent-browser` session at `file://…/index.html`, clearing localStorage returned length 0. I added five rows with Enter. The accessibility snapshot named all five checkboxes and all five delete buttons with the matching to-do text, including the checked row `checkbox "完成：<b>茶 & milk</b>"` and its `button "刪除：<b>茶 & milk</b>"`.
  Tab reached the second checkbox. Space changed its checked state from false to true and focus stayed there. A mouse click checked Alpha and Space unchecked it, with focus on “完成：Alpha” after both actions.
  Enter on the first delete focused the second row’s checkbox. Space on the middle delete (Middle) focused “完成：Next”. Deleting Bottom with Enter focused the add input with two rows left. Enter on the only row’s delete focused the same input with zero rows left.
  The only localStorage key was `lab-todo.items`. Its JSON array held five distinct string IDs, string text and boolean done values, with exactly those three fields per row (`id`, `text`, `done`). Reload preserved the saved bytes, row order and checked state. Two tabs retained their own displayed lists until a local edit or reload. A stale deletion removed the intended item from shared storage and preserved both surviving rows. Its focus target failed the outcome as detailed below.
- DONE: Read the product diff, the other non-docs change and the committed screenshot.
  `git diff origin/main...9721e1f -- index.html todo.js test/` changed only the DOM rendering in `todo.js`. The PR also carries workflow records, including a prior task’s retrospective in `LEARNING.md`. I inspected `after-reload.png`: it shows an open “buy milk” and a checked “call mom”. The archive move is `R100`, with the same blob `085b61c` on both sides.
- DONE: Check CI once on the verified head.
  `gh pr checks 5 --repo iamcxa/de-lab-todo` returned “GitGuardian Security Checks  pass” and “node-test  pass” (Actions run `47661222782`).

### Finding

**Material — a keyboard delete in a stale tab skips the next surviving checkbox.** Open Alpha, Bravo, Charlie and Delta in two tabs. In the second tab, delete Alpha. In the first tab, where the four original rows are still visible, press Space on Bravo’s delete button. The browser returned `"rows": ["Charlie", "Delta"]` and `"focus": "完成：Delta"`. Charlie followed Bravo both on screen and in storage before the delete. The handler calculates Bravo’s position from the old list with `boxes.findIndex`, then selects `boxes[focus.index]` in the shorter, refreshed list. This violates the next-row focus requirement on an ordinary local delete and can be reproduced without live cross-tab updates.

### Method friction

The first command batch hit “Operation not permitted” on the browser session socket after the browser had started. Running the batch with socket access allowed the same session to continue.

### Summary

The screen-reader names and all single-tab keyboard and mouse checks passed. The stale-tab delete preserved the saved list but placed keyboard focus one row past the required checkbox.

### Feedback Cycles

- Cycle 1: verify REJECTED on 9721e1f. In a stale tab whose list another tab had shortened, a keyboard delete moved focus past the next surviving row (Bravo deleted, focus on Delta, not Charlie). The delete handler takes the deleted row's position from the old list and applies it to the reloaded, shorter list. Sent back to the builder by message; the status field stays at verify until the new head is verified.

## Stage Report: build (cycle 2)

- DONE: The outcome in ## Scope is built in the worktree: each checkbox and delete button carries its to-do's name for a screen reader; focus stays on a ticked checkbox and moves to the next row (or the input) after a delete; nothing outside the scope added and the saved format unchanged.
  66397d3 fixes the verify finding: a delete now records the ids of the rows after it in this tab's list and focuses the first one still present after the reload; none left, the input. Only the DOM block of todo.js changed; saved format, id logic and read-reload-save order untouched; bottom-row delete still goes to the input.
- DONE: Both proofs from ## Scope were actually run and their output recorded: node --test reporting fail 0, and one agent-browser run reading the accessibility names, pressing Space on the second checkbox and finding focus there, then deleting a row and finding focus on the next row.
  node --test at 66397d3: tests 20, pass 20, fail 0 (logic only). agent-browser at 66397d3: names 完成：/刪除： on all rows; Space on 2nd box keeps focus on "完成：call mom", checked; row-1 delete focuses "完成：call mom"; bottom-row delete focuses the input. Verifier two-tab case: 9721e1f gives focus "完成：Delta" (skips Charlie), 66397d3 gives "完成：Charlie".
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with the proof output in its body, and its URL is given in the stage report so the FO can set pr.
  https://github.com/iamcxa/de-lab-todo/pull/5, still Draft; body updated with the cycle-2 proof. gh pr checks read once after the push: result recorded in the handback, it predates this report commit.

### Summary

Cycle 2 replaces the position-based focus choice after a delete with an id-based one, so a stale tab no longer skips the next surviving row; the two-tab case was run on both the old and fixed code. The branch carries the verify report and feedback-cycle state commits; not marked ready, not merged.

## Stage Report: verify (cycle 2)

Verdict: PASSED

Checked PR #5 head `9775a45beddd8abad92ab959d273e8027574b57a` on 2026-12-06 UTC.

- DONE: Confirm the checked head is the head of PR #5 and compare it with the local branch.
  `gh pr view 5 --repo iamcxa/de-lab-todo --json headRefOid` and `git rev-parse HEAD` returned the checked SHA. The working tree on `keyboard-and-screen-reader` was clean. The local and PR product files matched.
- DONE: Run both proofs from Scope and try the additional keyboard, mouse, storage and two-tab cases.
  `node --test` reported “tests 20”, “pass 20”, “fail 0”. In a fresh headless `agent-browser` session at `file://…/index.html`, clearing localStorage returned `0`. I added Alpha, `<b>茶 & milk</b>`, Middle, Next and Bottom with Enter. The accessibility snapshot named all five checkboxes and all five delete buttons after their own row, including `checkbox "完成：<b>茶 & milk</b>" [checked=true, ref=e6]` and `button "刪除：<b>茶 & milk</b>" [ref=e7]`.
  Tab reached the second checkbox. Space checked it and kept focus there. A mouse click checked Alpha and Space unchecked it. Both actions returned `"focus": "完成：Alpha"`.
  Enter on the first delete moved focus to the second row’s checkbox. Space on Middle’s delete returned `"focus": "完成：Next"`. Enter on Bottom’s delete returned `"focus": "t"` with two rows left. Space on the only remaining row’s delete returned the same add input with `"rows": []`.
  The only localStorage key was `lab-todo.items`. Its JSON array contained five distinct string IDs, string text and boolean done values, with exactly the keys `id`, `text` and `done` on each row. Reload preserved the saved bytes, display order and checked state.
  In two tabs showing Alpha, Bravo, Charlie and Delta, deleting Alpha in the second tab left all four rows visible in the first. Space on Bravo’s delete in the first tab then left Charlie and Delta in that order. The rejected head `9721e1f` returned `"focus": "完成：Delta"` in a scratch copy. The checked head returned `"focus": "完成：Charlie"` for the same steps.
  On fresh lists, deleting Charlie in the second tab before deleting Bravo in the first focused Delta. Removing both Charlie and Delta before deleting Bravo focused the add input with only Alpha left. A stale Space on Bravo’s checkbox after the other tab removed Alpha and checked Delta focused Bravo and saved both Bravo and Delta as done. When the other tab had removed Bravo itself, the same Space focused the input and preserved the saved rows and their done values.
- DONE: Read the product diff, the other non-docs change and the committed screenshot.
  `git diff origin/main...9775a45 -- index.html todo.js test/` showed changes only to row labels and focus in the DOM rendering in `todo.js`. The separate `LEARNING.md` entry records the previous complete-and-delete task. I inspected `after-reload.png`: “buy milk” is open and “call mom” is checked. The archive move is `R100`, blob `085b61c6a7a7` on both sides.
- DONE: Check CI once on the verified head.
  `gh pr checks 5 --repo iamcxa/de-lab-todo` returned “GitGuardian Security Checks  pass” and “node-test  pass” (Actions run `47661800203`).

### Findings

The material cycle-1 finding is resolved. With the same surviving rows, the old head focused “完成：Delta” and the checked head focused “完成：Charlie”. No new material finding arose in the cases above. The previous task’s retrospective and archived screenshot are non-material to the product outcome.

### Method friction

Driving each keypress and focus read in a separate shell call added a round trip per action. `agent-browser batch --bail` grouped the remaining actions with their observations.

### Summary

The checkbox and delete names, tick focus and delete focus passed the browser checks. The two-tab cases preserved shared edits and placed focus on the first surviving following checkbox, or on the add input when none survived.

## Stage Report: review

- DONE: Review pr-5 on head 9775a45 listed and disposed every finding; verdict PASSED; PR #5 squash-merged as 4b3d2a2.
  `docs/review/_archive/pr-5.md`: 2 findings from Paseo Codex (auto-review), both declined (a stale tab's focus target among rows it never showed; focus after a delete that fails on full storage). Verify cycle 2 PASSED, CI passed and review passed, all on 9775a45beddd8abad92ab959d273e8027574b57a; merged with `--match-head-commit`. No stored-data change, so no merge question was needed.

### Summary

Merged on the head that verify, CI and review all checked.

## Stage Report: learn

- DONE: One entry appended to LEARNING.md for this task.
  `## keyboard-and-screen-reader …` with `Hurt:` and `Skipped:` filled. This is the second closed task of the stage-report-shape trial (2 of 3).

### Summary

Recorded what this task cost; one more closed task before the trial is read.
