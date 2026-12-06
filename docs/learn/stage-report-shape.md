---
title: State the stage-report shape spacedock enforces
status: proposed
started: 2026-12-06
completed:
verdict:
rests_on: [ci-node-test, add-todo]
expects: minutes down
after: 3
baseline:
task:
---

## Change

- **File:** `docs/dev/README.md`, end of the paragraph under `## Stages`'s heading area (a new line before `### \`scope\``).
- **Line added:** "Every stage report, the first officer's own included, is headed `## Stage Report: <stage>` (`(cycle N)` when the stage repeats), lists `- DONE: `, `- SKIPPED: ` or `- FAILED: ` items each followed by an indented evidence line, and ends with a non-empty `### Summary`; spacedock refuses to advance the task otherwise."
- **Answers the `Hurt:` seen twice:** ci-node-test ("the verifier wrote `- DONE —` and spacedock refused the advance until the FO rewrote the markers") and add-todo ("spacedock refused the first officer's review-stage report four times, one missing part each").
- **Removes:** nothing; the page states no report shape today, so workers and the first officer learn it from refusals.
- **Expects:** `minutes` down over the next three closed tasks; read with `learn.py numbers`.
