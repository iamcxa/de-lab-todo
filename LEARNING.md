# Learning

One entry per closed task, newest last, written by `delegated-engineering:learn`. Facts only.

## Trials

## Kept

## Reverted

# Entries

## ci-node-test 2026-12-06T09:03:08Z minutes=23 estimate=60 asked=2 returns=0 findings=7

Hurt: the review of PR #2 sent five workflow fixes back (retarget trigger, npm caching, mutable checkout tag, persisted credentials, no timeout; `docs/review/_archive/pr-2.md` F1–F5), all standard hardening the scope did not name; the builder waited on CI with `gh run watch` and a `sleep 3` loop, which a PostToolUse hook flagged as spending the shared GitHub budget, because the method's build and watcher skills name no CI wait (`follow_wait_for_checks` is the host's); the verifier wrote `- DONE —` and spacedock refused the advance until the FO rewrote the markers; this task's merge needed his word (Q9) because it changes the merge rules, one question beyond scope; the entry cannot carry minutes because `completed` is set only by the merge guard after the entry must exist.
Skipped: nothing

## add-todo 2026-12-06T09:07:51Z minutes=67 estimate=240 asked=4 returns=0 findings=5

Hurt: no route in the method for a worker on another model family; the first officer used `codex exec`, which auto mode refused at full access, ran sandboxed into a REJECTED verify for an evidence gap (agent-browser socket "Operation not permitted"), and cost him Q4, Q5 and a run card until he ruled "用 Paseo 開 Codex" (`docs/plan/_archive/todo-loop-first-round/friction.md`); inline task state lives on the task branch, so every stage-report commit and the merge of main moved PR #1's head after verify and review passed, needing an extra final-head check before H1 held; spacedock refused the first officer's review-stage report four times, one missing part each (heading, DONE item, evidence line, Summary), and earlier refused `gate prepare` on an uncommitted plan file; two spacedock binaries on PATH (0.29-pre first, skills need 0.28); no merge record and no CI in the repository surfaced only at merge time (Q6), adding task ci-node-test.
Skipped: nothing
