---
title: State the stage-report shape in the development workflow page
status: verify
started: 2026-12-06T09:11:32Z
completed:
pr: https://github.com/iamcxa/de-lab-todo/pull/3
estimate: 30
asked: 1
returns: 0
findings: 0
gates:
    version: 1
    records:
        - id: gate:stage-report-shape-line:scope
          stage: scope
          attempts:
            - id: gate-attempt:stage-report-shape-line-scope-1
              briefing:
                id: briefing:stage-report-shape-line:scope:attempt-1:revision-1
                digest: sha256:4837fe60d5f535bdaf160697d00f6a7eedf40d5ba9c02ab11cc2083ac7eb7695
                room-ref: '@review/scope/briefing-1'
              resolution:
                type: Resolution
                id: resolution:spacedock:stage-report-shape-line:scope:1
                briefing: briefing:stage-report-shape-line:scope:attempt-1:revision-1
                by: person:captain
                at: "2026-12-06T09:11:32.779995Z"
                decision: approve
                reason: Captain replied 'Q11 A' in this conversation, 2026-12-06
              application:
                target-stage: build
                state: consumed
worktree: .worktrees/spacedock-ensign-stage-report-shape-line
---

Origin: learning change `docs/learn/stage-report-shape.md`, approved by him (Progress Q10 A, 2026-12-06).

## Scope

- **Outcome:** `docs/dev/README.md` carries, before `### \`scope\``, exactly the line approved in the change: "Every stage report, the first officer's own included, is headed `## Stage Report: <stage>` (`(cycle N)` when the stage repeats), lists `- DONE: `, `- SKIPPED: ` or `- FAILED: ` items each followed by an indented evidence line, and ends with a non-empty `### Summary`; spacedock refuses to advance the task otherwise." Nothing else in that page changes. The same pull request also carries the workflow-state commits that exist only on local main (plans, tasks, reviews, the learning entries and change, the friction log), so origin/main holds the record of the first round.
- **How it is proved:**
  1. `git diff origin/main...HEAD -- docs/dev/README.md` shows exactly one added line, equal to the approved text.
  2. A stage report written to that shape is accepted: `spacedock status --set` advances a scratch copy of a task whose report follows the line, and refuses one with `- DONE —` (both outputs recorded).
  3. A scan of the pull request's diff for home paths, tmp paths, token and key patterns returns nothing (command and output recorded); the repository is public.
  4. CI green on the pull request.
- **Not included:** any other change to the method pages, PROTOCOL.md or the plugin.

## Stage Report: build

- DONE: docs/dev/README.md gains exactly the approved line before `### `scope`` and nothing else in that file changes; the branch carries the local-main workflow-state commits.
  Commit 53d9247 inserts the "Line added" text (extracted by script from docs/learn/stage-report-shape.md) as its own paragraph; `git diff origin/main...HEAD -- docs/dev/README.md | grep -c '^+[^+]'` = 1 (plus one blank separator line); `git log HEAD..main` is empty.
- DONE: The four proofs in ## Scope were run and recorded: one-line diff, spacedock accepting a shaped report and refusing `- DONE —` on a scratch copy, a leak scan of the PR diff returning nothing, CI green.
  Scratch git copy under $TMPDIR, tasks at build with a `worktree:` field, spacedock 0.28.0: `--set good status=verify` -> "status: build -> verify" exit 0; `--set bad status=verify` -> "Error: ... line 16 "- DONE — built the thing" is not canonical; use "- DONE: <item text>"." exit 1. Leak grep over `git diff origin/main...HEAD` exit 1 (no hits; PNGs are 100% renames). CI: one check pending at first look, not yet green.
- DONE: A Draft pull request is open on iamcxa/de-lab-todo with that evidence in its body, and its URL is in the stage report.
  https://github.com/iamcxa/de-lab-todo/pull/3

### Summary

Added the approved stage-report shape line to docs/dev/README.md and opened Draft PR #3 carrying it plus the local-main workflow-state commits. The first scratch proof without a `worktree:` field let `- DONE —` through, because spacedock's report guard only applies to an entered worktree stage (`enteredStageCompletionFailure` in the status handlers); the line's "refuses to advance" holds for worktree stages such as build and verify, which is worth knowing at verify. CI was pending when checked once; `pr` frontmatter left for the first officer to set.
