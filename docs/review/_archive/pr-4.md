---
title: Review of PR 4
status: closed
repository: iamcxa/de-lab-todo
pr: pr-merge:4
head: b880ad8278511b7884b0cdab134fb3144c311791
round: 1
findings: 5
verdict: PASSED
task: complete-and-delete
started: 2026-12-06
completed: 2026-12-06
archived: 2026-12-06T14:11:06Z
---

## Findings

Intake 2026-12-06, `python3 scripts/pr_comments.py iamcxa/de-lab-todo 4`: head b880ad8278511b7884b0cdab134fb3144c311791; 0 comment(s) by others, 0 left out (the author's own, or empty).

Review round 1, Paseo Codex gpt-6.2-astra (auto-review), head b880ad8278511b7884b0cdab134fb3144c311791:

F1 | reviewer | risk | todo.js:78 | `saveTodos(storage, next);` — an old-version tab reads the new rows as no list and its next add overwrites them; reproduced: after a tick in the new tab and an add in the old tab, only the new add remained | his: Q15 A (2026-12-06), merge with the changed format; the merge question on the changed saved format (PROTOCOL 11, stored data); already stated in the PR body's Known limit
F2 | reviewer | risk | todo.js:77 | `var next = apply(loadTodos(storage));` — two tabs acting at the same moment can bring back a deleted item; reproduced only by pausing one tab's save between its read and its write | declined: needs a pause injected inside one synchronous click handler; localStorage offers no lock across tabs, and it is the same two-tabs-at-once class he accepted in Q14 A
F3 | reviewer | risk | todo.js:129 | `li.appendChild(box);` — checkboxes (and the delete buttons) carry no to-do name for a screen reader | declined: accessibility is outside this PR's scope; filed as development task keyboard-and-screen-reader
F4 | reviewer | risk | todo.js:58 | `var taken = Object.assign(Object.create(null), stored, used);` — loading thousands of id-less rows copies ids per row (quadratic) | declined: only saves from the add-todo version lack ids, and that version existed in this repository for one day; no long list can exist
F5 | reviewer | unclear | todo.js:119 | `try { todos.setDone(item.id, box.checked); } finally { render(); }` — re-rendering drops keyboard focus after a tick | declined: outside scope; filed with F3 as keyboard-and-screen-reader

Close 2026-12-06: `pr_comments.py` re-read, head b880ad8278511b7884b0cdab134fb3144c311791, 0 comments by others. Verdict PASSED.
