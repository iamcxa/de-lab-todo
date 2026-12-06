---
title: Run the tests on every pull request and record merge authority
status: verify
started: 2026-12-06
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/2
estimate: 60
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:ci-node-test:scope
          stage: scope
          attempts:
            - id: gate-attempt:ci-node-test-scope-1
              briefing:
                id: briefing:ci-node-test:scope:attempt-1:revision-1
                digest: sha256:27260455b950c17237be203c311df58e5c9ebbaa249e5f697e8c000f62ab0576
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:ci-node-test:scope:1
                briefing: briefing:ci-node-test:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T08:41:43.356886Z"
                decision: approve
                reason: Captain replied 'Q7 A' in this conversation, 2026-12-06
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-ci-node-test
---

Origin: his answer to Progress Q6 (2026-12-06), option B: "可以自己合併，但先加一個最小 CI — 另開一個小任務加 node --test 的 CI，T01 等它。"

## Scope

- **Outcome:** every pull request into `main` on iamcxa/de-lab-todo runs `node --test` on GitHub Actions and shows a pass or fail check; and `README.md` records, in one line, that the mechanism may merge pull requests in this repository once PROTOCOL H1 holds, citing his Q6 answer and its date.
- **How it is proved:**
  1. This task's own pull request shows the check running `node --test` and passing (the run's URL and log line recorded).
  2. The check is shown to fail: a throwaway commit on the task branch that breaks one test makes the check red (run URL recorded), then is reverted.
  3. The run time of the passing check is read from the run and recorded (cost per pull request).
- **Not included:** browser tests in CI, any other trigger (push to branches, schedules), caching, dependencies, branch protection settings.

## Stage Report: build

- DONE: A GitHub Actions workflow runs `node --test` on every pull request into main (no other trigger, no dependencies), and README.md carries one line recording that the mechanism may merge PRs here once PROTOCOL H1 holds, citing his Progress Q6 answer B on 2026-12-06.
  d38f29c: `.github/workflows/test.yml` (`on: pull_request: branches: [main]` only, ubuntu-latest, actions/checkout@v7.0.1 + actions/setup-node@v7.2.0, both tags verified via `gh api .../git/ref/tags/...` 2026-12-06, Node 24, no cache, no deps) and the README "Merge authority" line.
- DONE: The three proofs in ## Scope were run and recorded: the passing check on this task's PR (run URL and log line), a red run from a throwaway commit that breaks one test (run URL) then reverted, and the passing run's duration.
  Pass: https://github.com/iamcxa/de-lab-todo/actions/runs/47629454453 on 35dc33f (log `ℹ tests 0` / `ℹ fail 0`, exit 0). Red: https://github.com/iamcxa/de-lab-todo/actions/runs/47629335811 on b9cf861 (step `Run node --test`, `ℹ tests 1` / `ℹ fail 1`, `Process completed with exit code 1`), reverted by 35dc33f. Duration: run 7 s, job 5 s (`gh run view 47629454453 --json createdAt,updatedAt,jobs`, 2026-12-06); billed minutes not read.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with that evidence in its body, and its URL is given in the stage report.
  https://github.com/iamcxa/de-lab-todo/pull/2 (Draft; final-head run in its body).

Known limit: on the runner's Node v24.22.3, `node --test` with zero test files exits 0 and reports `tests 0`, so until PR #1 (branch add-todo, `test/todo.test.js`, which matches the default `**/*.test.js` pattern) merges, the green check proves only that the workflow runs. No guard added (out of scope).

### Summary

Added a pull-request-only `node --test` workflow and the README merge-authority line, then proved the check green, forced it red with a throwaway failing test, and reverted. The PR diff also carries 32 docs-only workflow-state commits that local main has ahead of origin/main. Friction: the watcher skill registers Paseo agent watches and has no CI-run wait; its launcher is not on PATH, so CI waits used `gh run watch` in background Bash.
