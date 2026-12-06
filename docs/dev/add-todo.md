---
title: Add a to-do that survives a reload
status: scope
started: 2026-12-06
completed:
pr:
estimate: 240
asked: 1
returns: 0
findings: 0
---

Plan: docs/plan/todo-loop-first-round.md

## Scope

- **Outcome:** he opens `index.html` straight from disk in a browser (no install, no server), types a to-do, presses Enter (or clicks the add button), and sees it at the bottom of the list. A blank or spaces-only entry adds nothing. After reloading the page, every to-do he added is still listed, in the same order.
- **How it is proved:**
  1. `node --test` in the repository root runs tests of the list logic (add, ignore blank, save, load) and prints `# fail 0`.
  2. A headless browser run (`agent-browser`) opens `file://…/index.html`, adds "buy milk" and "call mom", adds a blank entry, reloads, and reads exactly those two items back in that order; the run's output and a screenshot are recorded in the pull request.
- **Not included:** ticking done, deleting, editing, reordering, dates, projects, sync, styling beyond the mock-up (`docs/plan/_archive/todo-loop-first-round/mockup.html`), any build step or dependency.

