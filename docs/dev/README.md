---
commissioned-by: spacedock@0.28.0
entity-type: task
id-style: slug
entity-label: task
entity-label-plural: tasks
trunk: main
extensions: [progress]
state: $inline
stages:
  defaults:
    concurrency: 2
    worktree: false
  states:
    - name: scope
      initial: true
      gate: true
    - name: build
      worktree: true
    - name: verify
      worktree: true
      fresh: true
      feedback-to: build
    - name: review
    - name: learn
    - name: done
      terminal: true
---

# Development workflow

A repository adopts this file as `docs/dev/README.md`. One task is one outcome he can accept. He decides once, at `scope`; after that the mechanism carries it to the merge (PROTOCOL 11) and every task passes through `learn` before it closes. What binds: PROTOCOL.md at the plugin root.

## Schema

Frontmatter: `title`, `status`, `started`, `completed`, `pr`, `estimate` (minutes, set at `scope`), `asked` (questions put to him, counted as they are asked), `returns` (times `verify` sent it back), `findings` (how many the review listed).

## Stages

Every stage report, the first officer's own included, is headed `## Stage Report: <stage>` (`(cycle N)` when the stage repeats), lists `- DONE: `, `- SKIPPED: ` or `- FAILED: ` items each followed by an indented evidence line, and ends with a non-empty `### Summary`; spacedock refuses to advance the task otherwise.

### `scope`

The first officer states the task and he confirms it (PROTOCOL 4).

- **Outputs:** `## Scope`: the outcome, how it is proved (a command and what it prints, or what he will see), what is not included, and `estimate`.
- **Gate content:** the `## Scope` section. His approval starts the build and is his only decision on this task unless a hard stop, a narrowing of the scope (PROTOCOL 5) or one of the three cases of PROTOCOL 11 comes up.
- **Bad:** a proof nobody can run.

### `build`

A worker builds the outcome in its own worktree and opens a Draft pull request.

- **Outputs:** the change; the proof from `## Scope` run and its output recorded; `pr` set.
- **Good:** what exists was read first and reused; nothing added that the scope does not ask for.
- **Bad:** work outside the scope; a proof described and not run.

### `verify`

A fresh worker on a model of another family checks the exact head against `## Scope` (PROTOCOL 9).

- **Outputs:** `Verdict: PASSED` or `Verdict: REJECTED` with the head it checked and each finding quoted from the code or the output.
- **Good:** it ran the proof itself and tried to break the outcome.
- **Bad:** a verdict from reading the builder's report.

A rejection returns to `build` once without asking him and adds one to `returns`; a second rejection is the second time the same problem is met (PROTOCOL 10).

### `review`

The first officer opens a review of the task's pull request in the review workflow (`delegated-engineering:review`) and waits for its verdict; findings to fix return to `build`.

- **Outputs:** the review's slug and its `verdict: PASSED`; `findings` copied from it.
- **Bad:** a review by the worker that built it, or on the builder's model family.

### `learn`

Every task passes here. The first officer runs `delegated-engineering:learn` on the task. On Claude Code a hook of this plugin (`scripts/learn.py guard`) refuses the command that closes a task with no entry in `LEARNING.md`; on a host without hooks nothing refuses it.

- **Outputs:** one entry appended to the project's `LEARNING.md`, with the task's numbers; where the entry count calls for it, one change opened in the learning workflow (`docs/learn`); where a trial is due, it is read and closed.
- **Bad:** an entry with no evidence; a rule added with no line removed or pain named.

### `done`

Terminal. The pull request merged under PROTOCOL 11; `completed` set; the task archived.

## Task template

```yaml
---
title: Task name here
status: scope
started:
completed:
pr:
estimate:
asked: 0
returns: 0
findings: 0
---

## Scope
```
