---
title: State the stage-report shape spacedock enforces
status: proposed
started: 2026-12-06
completed:
verdict:
rests_on: [ci-node-test, add-todo]
expects: minutes down
after: 3
baseline: "learn.py numbers LEARNING.md, 2026-12-06, 3 entries: minutes median 67, estimate median 60, asked median 2, returns median 0, findings median 7"
task: stage-report-shape-line
gates:
    version: 1
    records:
        - id: gate:stage-report-shape:proposed
          stage: proposed
          attempts:
            - id: gate-attempt:stage-report-shape-proposed-1
              briefing:
                id: briefing:stage-report-shape:proposed:attempt-1:revision-1
                digest: sha256:9836fc158cff9b91efdf18eb8c1ae28d782a6546865c6da87910d57dad20084e
                room-ref: '@review/proposed/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:stage-report-shape:proposed:1
                briefing: briefing:stage-report-shape:proposed:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T09:10:03.277685Z"
                decision: approve
                reason: Captain replied 'Q10 A' in this conversation, 2026-12-06
              application:
                target-stage: trial
                state: pending
---

## Change

- **File:** `docs/dev/README.md`, end of the paragraph under `## Stages`'s heading area (a new line before `### \`scope\``).
- **Line added:** "Every stage report, the first officer's own included, is headed `## Stage Report: <stage>` (`(cycle N)` when the stage repeats), lists `- DONE: `, `- SKIPPED: ` or `- FAILED: ` items each followed by an indented evidence line, and ends with a non-empty `### Summary`."
- Reworded on his Q12 A, 2026-12-06: the enforcement half-sentence was false without a worktree.
- **Answers the `Hurt:` seen twice:** ci-node-test ("the verifier wrote `- DONE —` and spacedock refused the advance until the FO rewrote the markers") and add-todo ("spacedock refused the first officer's review-stage report four times, one missing part each").
- **Removes:** nothing; the page states no report shape today, so workers and the first officer learn it from refusals.
- **Expects:** `minutes` down over the next three closed tasks; read with `learn.py numbers`.
