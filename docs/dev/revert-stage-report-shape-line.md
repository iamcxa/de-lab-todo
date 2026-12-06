---
title: Revert the stage-report shape line
status: build
started: 2026-12-06T15:10:28Z
completed:
pr:
estimate: 30
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:revert-stage-report-shape-line:scope
          stage: scope
          attempts:
            - id: gate-attempt:revert-stage-report-shape-line-scope-1
              briefing:
                id: briefing:revert-stage-report-shape-line:scope:attempt-1:revision-1
                digest: sha256:028a5750c1a7a18e4105971169329a21ef981e39eaa4578457e7e6f53cce2134
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:revert-stage-report-shape-line:scope:1
                briefing: briefing:revert-stage-report-shape-line:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T15:10:28.6802Z"
                decision: approve
                reason: Captain replied 'Q18 A' in this conversation, 2026-12-06
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-revert-stage-report-shape-line
---

From the learning change `stage-report-shape`, read REJECTED on 2026-12-06 (`docs/learn/stage-report-shape.md` § Reading): its closing rule reverts the change by a development task.

## Scope

- **Outcome:** `docs/dev/README.md` no longer carries the line that begins "Every stage report, the first officer's own included, is headed"; nothing else in the file changes.
- **How it is proved:** `git diff origin/main...HEAD -- docs/dev/README.md` shows that one line (and its blank separator) removed and nothing added; CI passes.
- **Not included:** any other change to the method's pages, `learn.py`, or the trial and revert rules.
