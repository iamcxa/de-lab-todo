---
title: A small to-do list that runs the method's loop end to end
status: filed
started: 2026-12-06
completed: 2026-12-06T08:00:42Z
gates:
    version: 1
    records:
        - id: gate:todo-loop-first-round:intent
          stage: intent
          attempts:
            - id: gate-attempt:todo-loop-first-round-intent-1
              briefing:
                id: briefing:todo-loop-first-round:intent:attempt-1:revision-1
                digest: sha256:f058e043ab6a7281a505f1e1de731409991831a792277ea4795f0d9115173a03
                room-ref: '@review/intent/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:todo-loop-first-round:intent:1
                briefing: briefing:todo-loop-first-round:intent:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T07:58:15.169732Z"
                decision: approve
                reason: Captain replied 'Q1 A' in this conversation, 2026-12-06
              application:
                target-stage: cut
                state: consumed
        - id: gate:todo-loop-first-round:cut
          stage: cut
          attempts:
            - id: gate-attempt:todo-loop-first-round-cut-1
              briefing:
                id: briefing:todo-loop-first-round:cut:attempt-1:revision-1
                digest: sha256:0dac2c3c77f5fac993be8eb8a07be71f076db327d965403f5b53f7ba87c6f6d6
                room-ref: '@review/cut/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:todo-loop-first-round:cut:1
                briefing: briefing:todo-loop-first-round:cut:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T08:00:28.912835Z"
                decision: approve
                reason: Captain replied 'Q2 A' in this conversation, 2026-12-06
              application:
                target-stage: filed
                state: consumed
verdict: PASSED
archived: 2026-12-06T08:00:42Z
---

## Intent

- **Outcome, his words** (said to the setup agent in its conversation, 2026-12-06; relayed, awaiting his confirmation here): 「我想要你開一個小 repo：1. 我們那個 to-do list 的這個卡。2. 你用這個 repo 做東西。3. 目標是可以做出一個 to-do list 這樣子的東西，然後用它來 document 整個流程。那這樣子實驗環境它是可控的。」 and 「你要繼續做這個 todoist replica 的小產品的迭代」.
- **Restated:** build a small to-do list product in this repository, one small iteration at a time, each iteration going through plan, build, verify, review and learn for real, so the loop itself is documented on something controllable before it is used on his real projects.
- **For whom:** himself. Example he gave: none. His words on the bar: 「我想要確保這個實驗夠強、夠可控，但是又不可以是假的。」 Order of work: 「照這個順序：待辦清單跑通 → 看守 → 產品地圖 → SD review」; this plan is the first step only.
- **What he would see to say yes:** he did not say. Proposed (inference, needs his word): one feature of the to-do list he can open and use himself, merged on main, with one closed `LEARNING.md` entry showing what that round cost and what hurt.
- **Bound:** he set none.
- **What he does not want:** not stated. Inference, needs his word: the product is our own small to-do list, not a copy of an existing product's name or look, despite the word "replica".

## Tasks

Product shape for all tasks: one page, `index.html` plus one script, opened directly in a browser with no install and no server; to-dos are kept in the browser's own storage. Name: "Lab Todo". Clickable mock-up: `todo-loop-first-round/mockup.html`.

1. **add-todo** — He opens `index.html`, types a to-do, presses Enter, sees it in the list; after reloading the page it is still there. Proved by: a script test of the list logic (command and output recorded) plus a browser run that adds one item, reloads and finds it. Waits for: nothing. Estimate: under a day.
2. **complete-and-delete** — He can tick a to-do as done (it shows struck through) and delete one; both survive a reload. Proved by: the same kind of test and browser run. Waits for: add-todo.

Deliberately not in this plan: due dates, projects, sync, accounts. Each later iteration is its own plan.


Filed 2026-12-06: `docs/dev/add-todo.md`, `docs/dev/complete-and-delete.md`.
