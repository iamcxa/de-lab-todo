---
title: Run the tests on every pull request and record merge authority
status: build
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
