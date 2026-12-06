# Learning

One entry per closed task, newest last, written by `delegated-engineering:learn`. Facts only.

## Trials


## Kept

## Reverted

- stage-report-shape: read REJECTED on 2026-12-06 (minutes 67 to 53, returns 0 to 1); reverted by `revert-stage-report-shape-line`, PR #7 merged as a133db2 on 2026-12-06 (`docs/learn/stage-report-shape.md`).

# Entries

## ci-node-test 2026-12-06T09:03:08Z minutes=23 estimate=60 asked=2 returns=0 findings=7

Hurt: the review of PR #2 sent five workflow fixes back (retarget trigger, npm caching, mutable checkout tag, persisted credentials, no timeout; `docs/review/_archive/pr-2.md` F1–F5), all standard hardening the scope did not name; the builder waited on CI with `gh run watch` and a `sleep 3` loop, which a PostToolUse hook flagged as spending the shared GitHub budget, because the method's build and watcher skills name no CI wait (`follow_wait_for_checks` is the host's); the verifier wrote `- DONE —` and spacedock refused the advance until the FO rewrote the markers; this task's merge needed his word (Q9) because it changes the merge rules, one question beyond scope; the entry cannot carry minutes because `completed` is set only by the merge guard after the entry must exist.
Skipped: nothing

## add-todo 2026-12-06T09:07:51Z minutes=67 estimate=240 asked=4 returns=0 findings=5

Hurt: no route in the method for a worker on another model family; the first officer used `codex exec`, which auto mode refused at full access, ran sandboxed into a REJECTED verify for an evidence gap (agent-browser socket "Operation not permitted"), and cost him Q4, Q5 and a run card until he ruled "用 Paseo 開 Codex" (`docs/plan/_archive/todo-loop-first-round/friction.md`); inline task state lives on the task branch, so every stage-report commit and the merge of main moved PR #1's head after verify and review passed, needing an extra final-head check before H1 held; spacedock refused the first officer's review-stage report four times, one missing part each (heading, DONE item, evidence line, Summary), and earlier refused `gate prepare` on an uncommitted plan file; two spacedock binaries on PATH (0.29-pre first, skills need 0.28); no merge record and no CI in the repository surfaced only at merge time (Q6), adding task ci-node-test.
Skipped: nothing

## stage-report-shape-line 2026-12-06T12:47:21Z minutes=216 estimate=30 asked=2 returns=1 findings=11

Hurt: the approved learning line claimed "spacedock refuses to advance the task otherwise", true only when the task has a `worktree:` field; Codex verify REJECTED it, the build went round a second cycle, and the rewording needed his word (Q12), which he first could not follow and asked to have explained before answering; the builder's leak scan hit the scan regex quoted inside a committed report and held the push for a ruling, and the command it recorded does not reproduce those hits (`docs/review/_archive/pr-3.md` F8); the task record said CI was green while one check was pending and "Routed to build" while the status stayed at verify, both caught only by the PR review (F6, F7); the reviewer rated high that the line lists `- FAILED: ` as a valid item while a FAILED report cannot advance (F1).
Skipped: the PR review of pr-3 returned 11 findings and changed nothing in the pull request (all declined, `docs/review/_archive/pr-3.md`).

## complete-and-delete 2026-12-06T14:11:37Z minutes=53 estimate=120 asked=3 returns=2 findings=5

Hurt: verify rejected three times on one problem, which row a click acts on. Cycle 1: matching by text let a stale tab delete a same-text row. Cycle 2: rows sharing an id were all hit. Cycle 3: a reused id was hit, and that needed his ruling (Q14 A, accepted as a known limit). Cycles 2 and 3 were found only by forcing ids to repeat. The stale-tab checks came from the first officer's verify prompt, not from ## Scope, which never named two open tabs. The scope question (Q13) was asked only after he asked why work had stopped: the first officer ended two turns saying "next: ask the scope" without asking. The changed saved format made the merge need his word (Q15), which nobody saw at scope. The CI-polling hook fired a second time on a heredoc that only wrote a prompt (`docs/plan/_archive/todo-loop-first-round/friction.md`).
Skipped: nothing

## keyboard-and-screen-reader 2026-12-06T14:45:50Z minutes=18 estimate=60 asked=1 returns=1 findings=2

Hurt: verify rejected the first head because a keyboard delete in a stale tab placed focus by position in the old list, so focus skipped a row. The scope's two-tab line, "nothing new; each tab acts as it does today", did not say where focus goes when another tab has changed the list, and the verifier tested exactly that. The scope also named no focus target for deleting the bottom row while rows remain; the first officer chose one before verify. Review then raised two more focus edge cases: a row added by another tab, and a delete that fails on full storage. Both were declined.
Skipped: the PR review of pr-5 returned 2 findings and changed nothing in the pull request; both were declined (`docs/review/_archive/pr-5.md`).

## open-count 2026-12-06T14:56:08Z minutes=10 estimate=60 asked=1 returns=0 findings=0

Hurt: nothing
Skipped: the PR review of pr-6 returned no findings and changed nothing in the pull request (`docs/review/_archive/pr-6.md`); the same as pr-3 and pr-5, where every finding was declined.

## revert-stage-report-shape-line 2026-12-06T15:17:37Z minutes=7 estimate=30 asked=1 returns=0 findings=4

Hurt: the minutes number could not be split into worker, CI and waiting time because no watcher wait was registered in any task (friction log); the review found four errors in workflow records the first officer wrote (a wrong path, an over-broad claim, a command that only runs from the plugin), so its own record-keeping needed a reviewer.
Skipped: nothing
