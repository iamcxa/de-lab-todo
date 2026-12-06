---
title: Show how many to-dos are still open
status: done
started: 2026-12-06T14:45:57Z
completed: 2026-12-06T14:56:08Z
pr: pr-merge:6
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
verdict: PASSED
archived: 2026-12-06T14:56:08Z
---

Plan: docs/plan/_archive/todo-loop-second-round.md (approved Q17 A, which also approves this scope as written). Waits for keyboard-and-screen-reader.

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

First officer's reading, 2026-12-06: the scope asks for no screen-reader announcement when the line changes, so the missing live region is accepted and is not a finding.

## Stage Report: verify

Verdict: PASSED

Checked PR #6 head `9f5c676ce4ce033ba22eb4fd5de7089f50f73b28` on 2026-12-06 UTC.

- DONE: Confirm the PR head and compare it with the local branch.
  `gh pr view 6 --repo iamcxa/de-lab-todo --json headRefOid` returned the checked SHA. The clean local branch was two commits ahead at `6cdaa89`. Commit `a1d9d45` recorded the PR and `6cdaa89` advanced the stage. Only the task record differed. `git diff --exit-code 9f5c676 HEAD -- index.html todo.js test/` produced no output and exited 0.
- DONE: Run both scope proofs and check edits, empty and completed lists, older saves, two tabs and PR #5 accessibility.
  `node --test` reported “tests 23”, “pass 23”, “fail 0”. In headless `agent-browser` at `file://…/index.html`, clearing localStorage returned length 0. After reload the line was empty and had zero height. The browser assertions compared the visible line with the expected text, row order and checkbox states after each action, and checked the line was below the list.

  Adding Alpha, Bravo and Charlie with Enter showed “還有 1 件未完成”, “還有 2 件未完成” and “還有 3 件未完成”. Ticking Bravo showed 2 open. Deleting open Alpha showed 1, and reload still showed 1. Unticking Bravo showed 2, ticking Charlie showed 1, and deleting completed Charlie kept it at 1. Ticking the last open row showed “全部完成”, including after reload. Deleting that completed row left no rows, empty text and zero line height.

  Two strings loaded as two open rows. Three older objects without IDs, one marked done, loaded as two open rows and one checked row. Both loads showed “還有 2 件未完成” and preserved the original saved bytes.

  Both tabs began with Tea and Bread open and Milk done. Tab B deleted Tea and ticked Bread, showing “全部完成”. Tab A still showed its three rows and two open. Deleting the already-removed Tea in A displayed just Milk and Bread, both checked, with “全部完成”. Adding Oats in A left B showing its old completed list until reload, when B showed one open. Unticking Milk in B left A showing one open until its own reload, when it showed two.

  The accessibility snapshot named all three original rows’ controls, including `checkbox "完成：Bravo"` and `button "刪除：Bravo"`. Space on Bravo’s checkbox kept focus on “完成：Bravo”. Enter on Alpha’s delete moved focus to “完成：Bravo”, the next row. Deleting the last row returned focus to the add input.
- DONE: Read the product diff, the other change outside the docs directory and any committed screenshot.
  `git diff origin/main...9f5c676 -- index.html todo.js test/` added the count paragraph, its text calculation and render assignment, and three count tests. The storage and focus logic did not change. The five added lines in `LEARNING.md` record the previous task’s retrospective. The Git diff and the PR file list contained no added or changed screenshot.
- DONE: Check CI once on the verified head.
  `gh pr checks 6 --repo iamcxa/de-lab-todo` returned “GitGuardian Security Checks  pass” and “node-test  pass” (Actions run `47663066242`).

### Findings

No material finding in the checked cases. The `LEARNING.md` entry “## keyboard-and-screen-reader” is prior-task bookkeeping and is non-material to the count.

### Method friction

The sandboxed browser daemon exited at startup. The isolated browser then reported “Access is denied for this document.” on file-page storage. Starting it with `--allow-file-access` enabled the required storage and two-tab checks.

### Summary

The count matched the visible rows after every tested edit, reload and stale-tab action. Older saves loaded correctly, and the row names and keyboard focus from PR #5 passed the browser checks.

## Stage Report: review

- DONE: Review pr-6 on head 9f5c676 found nothing; verdict PASSED; PR #6 squash-merged as 7815165.
  `docs/review/_archive/pr-6.md`: Paseo Codex (auto-review) review-diff returned no findings. Verify PASSED, CI passed and review passed, all on 9f5c676ce4ce033ba22eb4fd5de7089f50f73b28; merged with `--match-head-commit`.

### Summary

Merged on the head that verify, CI and review all checked.

## Stage Report: learn

- DONE: One entry appended to LEARNING.md for this task.
  `## open-count …` with `Hurt:` and `Skipped:` filled. Third closed task of the stage-report-shape trial (3 of 3), so the trial is read now.

### Summary

Recorded what this task cost; the trial is due.
