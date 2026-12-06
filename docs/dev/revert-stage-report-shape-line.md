---
title: Revert the stage-report shape line
status: scope
started:
completed:
pr:
estimate: 30
asked: 0
returns: 0
findings: 0
---

From the learning change `stage-report-shape`, read REJECTED on 2026-12-06 (`docs/learn/stage-report-shape.md` § Reading): its closing rule reverts the change by a development task.

## Scope

- **Outcome:** `docs/dev/README.md` no longer carries the line that begins "Every stage report, the first officer's own included, is headed"; nothing else in the file changes.
- **How it is proved:** `git diff origin/main...HEAD -- docs/dev/README.md` shows that one line (and its blank separator) removed and nothing added; CI passes.
- **Not included:** any other change to the method's pages, `learn.py`, or the trial and revert rules.
