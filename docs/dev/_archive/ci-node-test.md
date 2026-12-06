---
title: Run the tests on every pull request and record merge authority
status: done
started: 2026-12-06T08:40:35Z
completed: 2026-12-06T09:03:08Z
pr: pr-merge:2
estimate: 60
asked: 2
returns: 0
findings: 7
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
verdict: PASSED
archived: 2026-12-06T09:03:08Z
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

## Stage Report: verify

- DONE: Verified the exact head of PR #2 on 2026-12-06.
  - `gh pr view 2 --repo iamcxa/de-lab-todo` reported `ci-node-test` into `main` at `c90287f6605d1c1c844515524d2ddaadcb1848da`. Local HEAD was one commit ahead, `4cfc3b610808d8fd302bec96b51e5f8757da45e6`. It only updated the task status and PR URL. `git diff --exit-code c90287f HEAD -- .github/ README.md` exited 0.
- DONE: Verified the three Scope proofs and challenged the test discovery and failure behavior.
  - `gh run list` and `gh run view --log` on 2026-12-06 tied the [passing run](https://github.com/iamcxa/de-lab-todo/actions/runs/47629506316) to the PR head. The log shows “Run node --test”, “ℹ tests 0” and “ℹ fail 0”. From `gh run view 47629506316 --json createdAt,updatedAt,jobs`, elapsed time was 9 s for the run (08:45:19–08:45:28 UTC) and 7 s for the job (08:45:21–08:45:28 UTC). These are elapsed times. Billed minutes were not measured.
  - The [failed run](https://github.com/iamcxa/de-lab-todo/actions/runs/47629335811) on `b9cf861` logged “ℹ fail 1” and “Process completed with exit code 1.” The test step and job both failed. The [revert run](https://github.com/iamcxa/de-lab-todo/actions/runs/47629454453) passed on `35dc33f`. `git diff --exit-code b9cf861^ 35dc33f` confirmed the revert restored the entire pre-failure tree.
  - In a temporary archive of the PR head, `node --test` on Node v24.18.0 exited 0 with zero tests. Restoring the throwaway test from `b9cf861` produced “1 !== 2” and exit 1. Replacing it with a passing `test/sample.test.js` produced “ℹ pass 1” and exit 0.
  - The workflow has only `pull_request` with `branches: [main]` and no path filter. `gh api repos/actions/setup-node/git/ref/tags/v7.2.0` returned `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`. The passing log shows the same action SHA and Node “v24.22.3” for the requested major 24.
- DONE: Reviewed the product diff against Scope.
  - `git diff origin/main...HEAD -- .github README.md` showed one workflow and one README line. The workflow configures no dependency installation, caching or browser tests. The README says “the mechanism may merge pull requests in this repository once PROTOCOL H1 holds” and cites “the Captain's answer B to Progress question Q6, 2026-12-06”.

Verdict: PASSED

Head checked: c90287f6605d1c1c844515524d2ddaadcb1848da

Finding (not material): “ℹ tests 0” on the passing PR head. The check runs as scoped. The failed run independently demonstrates that a discovered failing test makes the job fail.

### Summary

PR #2 meets Scope at the checked head. The test failure was reverted, and the README records the approved merge condition.

## Stage Report: review

- DONE: Review round 1 on head f6ea52e listed and disposed every finding.
  `docs/review/pr-2.md`: 7 findings; F1–F5 in `.github/workflows/test.yml` disposed `fix` (PR retarget skipped, npm caching, mutable checkout tag, persisted credentials, no timeout); F6 and F7 declined. Back to build.

### Summary

The review found five small workflow hardening fixes and declined two documentation findings.

## Stage Report: build (cycle 2)

- DONE: F1 run on retarget: `types: [opened, synchronize, reopened, edited]`, still `branches: [main]` only.
  c0414b5 `.github/workflows/test.yml`; parsed with `yaml.safe_load`, trigger keys confirmed.
- DONE: F2 no automatic caching: `package-manager-cache: false` on setup-node.
  Input exists in actions/setup-node v7.2.0 `action.yml` (default true), read via `gh api` 2026-12-06.
- DONE: F3 checkout pinned to commit sha `3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1`; setup-node kept at `v7.2.0`.
  `gh api repos/actions/<a>/commits/<tag>` gave the sha; `releases/tags/<tag> .immutable`: checkout false, setup-node true (so its tag pin stands per F3).
- DONE: F4 `persist-credentials: false` on checkout.
  Input exists in actions/checkout v7.0.1 `action.yml`.
- DONE: F5 `timeout-minutes: 5` on the job.
  c0414b5.
- DONE: Check on the new head, with duration.
  Checked once with `gh pr checks 2` after pushing the head that carries this report; result and run URL are in the completion report (not waited on, per instruction).

### Summary

Applied all five review findings in one commit (c0414b5); no other change. F6 and F7 were declined by the reviewer and not touched. The check on the final head was read once, not waited on.

## Stage Report: verify

- DONE: Confirmed the head of PR #2 and the local product files on 2026-12-06.
  - `gh pr view 2 --repo iamcxa/de-lab-todo` returned `ci-node-test` into `main` at `3e8bf32b72c277b935c26fcae79001527704d73b`. The only additional local commit, `a1457005352546e632d370ec75fd1f0ce4b97905`, changed the task status from build to verify. `git diff --exit-code 3e8bf32 HEAD -- .github README.md` exited 0.
- DONE: Verified the green run, its elapsed time, and the reverted failure on 2026-12-06.
  - `gh run list` returned “success” for the [PR head run](https://github.com/iamcxa/de-lab-todo/actions/runs/47630279276). It took 11 seconds from creation at 08:54:20 UTC to completion at 08:54:31 UTC. Billed minutes were not measured. `gh run view 47630279276 --log` showed “Run node --test”, “ℹ tests 0” and “ℹ fail 0” on Node v24.22.3.
  - `gh run list` returned “failure” for the [throwaway commit's run](https://github.com/iamcxa/de-lab-todo/actions/runs/47629335811). `gh run view 47629335811 --log` showed “1 !== 2”, “ℹ fail 1” and “Process completed with exit code 1.” The [revert run](https://github.com/iamcxa/de-lab-todo/actions/runs/47629454453) passed. `git diff --exit-code b9cf861^ 35dc33f` exited 0, and `git merge-base --is-ancestor 35dc33f 3e8bf32` exited 0.
  - In a temporary `git archive` of the checked head, `node --test` on v24.18.0 exited 0. Restoring only `red.test.js` from `b9cf861` made the same command exit 1 with “1 !== 2”. The workflow runs that command directly and the parsed job and step both propagate failure.
- DONE: Checked all five review fixes against the workflow and the pinned action definitions on 2026-12-06.
  - F1 and F5. Parsing `.github/workflows/test.yml` confirmed a single `pull_request` trigger with `branches: [main]` and `types: [opened, synchronize, reopened, edited]`, including base-branch edits. The `node-test` job sets `timeout-minutes: 5`.
  - F2. `gh api` resolved the immutable setup-node release `v7.2.0` to `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`. Its `action.yml` declares both `node-version` and `package-manager-cache`. The passing job logged that SHA, “node-version: 24” and “package-manager-cache: false”.
  - F3 and F4. `gh api repos/actions/checkout/commits/v7.0.1 --jq .sha` returned `3d3c42e5aac5ba805825da76410c181273ba90b1`, matching the workflow pin and the passing job log. The `action.yml` at that SHA declares `persist-credentials`. The job logged “persist-credentials: false” and “Removing credentials config” before running Node.
- DONE: Reviewed the product diff against Scope on 2026-12-06.
  - `git diff origin/main...HEAD -- .github README.md` contained one workflow and one README sentence. The workflow adds no dependency installation, browser tests or package caching. The README grants merge authority “once PROTOCOL H1 holds” and cites “the Captain's answer B to Progress question Q6, 2026-12-06”.

Verdict: PASSED

Head checked: 3e8bf32b72c277b935c26fcae79001527704d73b

Finding (not material): “ℹ tests 0” limits the green run to proving that the workflow executes. The historical red job and the local replay demonstrate failure propagation.

### Summary

PR #2 meets Scope at the checked head. All five review fixes are present.

## Stage Report: learn

- DONE: One entry appended to LEARNING.md for this task.
  `## ci-node-test … asked=2 returns=0 findings=7` with `Hurt:` and `Skipped:` filled (commit "docs(learn): entry for ci-node-test"). First entry of the project; no proposal due (every third entry) and no repeated `Hurt:` yet.

### Summary

Recorded what this task cost; nothing to propose yet.
