# Learning

One entry per closed task, newest last, written by `delegated-engineering:learn`. Facts only.

## Trials

## Kept

## Reverted

# Entries

## ci-node-test 2026-12-06T09:03:08Z minutes=23 estimate=60 asked=2 returns=0 findings=7

Hurt: the review of PR #2 sent five workflow fixes back (retarget trigger, npm caching, mutable checkout tag, persisted credentials, no timeout; `docs/review/_archive/pr-2.md` F1–F5), all standard hardening the scope did not name; the builder waited on CI with `gh run watch` and a `sleep 3` loop, which a PostToolUse hook flagged as spending the shared GitHub budget, because the method's build and watcher skills name no CI wait (`follow_wait_for_checks` is the host's); the verifier wrote `- DONE —` and spacedock refused the advance until the FO rewrote the markers; this task's merge needed his word (Q9) because it changes the merge rules, one question beyond scope; the entry cannot carry minutes because `completed` is set only by the merge guard after the entry must exist.
Skipped: nothing
