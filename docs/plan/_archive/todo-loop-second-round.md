---
title: A second small round that completes the learning loop
status: filed
started: 2026-12-06
completed: 2026-12-06T14:27:23Z
gates:
    version: 1
    records:
        - id: gate:todo-loop-second-round:intent
          stage: intent
          attempts:
            - id: gate-attempt:todo-loop-second-round-intent-1
              briefing:
                id: briefing:todo-loop-second-round:intent:attempt-1:revision-1
                digest: sha256:6a7adf57c88cb9dcf2f7133b8a8e2dc2127353a4afe1111037e3056743186f83
                room-ref: '@review/intent/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:todo-loop-second-round:intent:1
                briefing: briefing:todo-loop-second-round:intent:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T14:25:21.667088Z"
                decision: approve
                reason: Captain replied 'Q16 A' in this conversation, 2026-12-06
              application:
                target-stage: cut
                state: consumed
        - id: gate:todo-loop-second-round:cut
          stage: cut
          attempts:
            - id: gate-attempt:todo-loop-second-round-cut-1
              briefing:
                id: briefing:todo-loop-second-round:cut:attempt-1:revision-1
                digest: sha256:5bc4d6759629001300de6112823047b552d56e3342903e29cfdb5fd589d1e666
                room-ref: '@review/cut/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:todo-loop-second-round:cut:1
                briefing: briefing:todo-loop-second-round:cut:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T14:27:14.246501Z"
                decision: approve
                reason: Captain replied 'Q17 A' in this conversation, 2026-12-06
              application:
                target-stage: filed
                state: consumed
verdict: PASSED
archived: 2026-12-06T14:27:23Z
---

## Intent

- **Outcome, his words** (Progress Q16, 2026-12-06): he chose A, 「再做一小輪待辦清單，把學習環節跑完」. Close two more small tasks so the running learning trial `stage-report-shape` (after 3 closed tasks, 1 done) can be read and kept or reverted. Then the experiment moves to its next step, 「看守」.
- **For whom:** himself, the same Lab Todo page.
- **What he would see to say yes:** two more tasks merged, each with a `LEARNING.md` entry, and the trial closed with its numbers beside the baseline (Q16 option A).
- **Bound:** about 3 hours (Q16 option A).
- **What he does not want:** not stated.
- **Read first** (`LEARNING.md`, 2026-12-06): the last entry's `Hurt:` was a scope that never named two open tabs, and the verify prompt then tested them for three rounds. Each task's scope here says what happens with two tabs.

## Tasks

Both change only `index.html`, `todo.js` and `test/`. The saved format stays as PR #4 left it.

1. **keyboard-and-screen-reader**: a screen reader names each checkbox and each delete button after its to-do, for example 「完成：buy milk」 and 「刪除：buy milk」. After a tick, keyboard focus stays on that checkbox. After a delete, focus moves to the next row's checkbox, or to the input when no row is left.
   - Two tabs: nothing new; each tab acts as it does today.
   - Proved by: `node --test` reports fail 0. One `agent-browser` run reads the accessibility names from its snapshot, presses Space on the second checkbox and finds focus still there, then deletes a row and finds focus on the next row.
   - Waits for: nothing.
   - Estimate: 1 hour.
2. **open-count**: under the list, one line reads 「還有 N 件未完成」. It changes at once on add, tick, untick and delete, and reads 「全部完成」 when the list has items and none is open. Nothing is shown when the list is empty.
   - Two tabs: each tab's line counts the list that tab shows, which is refreshed on reload, as the rows are today. There is no live update across tabs.
   - Proved by: `node --test` covers the count. One `agent-browser` run adds three to-dos, ticks one, deletes one and reloads, reading the line after each step.
   - Waits for: keyboard-and-screen-reader (both change the list's rendering).
   - Estimate: 1 hour.

Deliberately not in this round: editing text, reordering, filters, a clear-done button, live cross-tab updates.
