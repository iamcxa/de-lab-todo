---
title: Keyboard and screen-reader use of the list
status: verify
started: 2026-12-06T14:27:30Z
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/5
estimate: 60
asked: 1
returns: 0
findings: 0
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
---

From review pr-4 (F3, F5), 2026-12-06: each checkbox and delete button carries no to-do name for a screen reader, and ticking a box re-renders the list and drops keyboard focus.

Plan: docs/plan/todo-loop-second-round.md (approved Q17 A, which also approves this scope as written).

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
