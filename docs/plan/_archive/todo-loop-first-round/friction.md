# Friction log (feeds the learning entry)

- 2026-12-06 `spacedock gate prepare` refused an uncommitted plan file ("selected source is not the exact committed file"); the plan skill does not say to commit before preparing. Cost: one failed call and an extra commit.
- 2026-12-06 Handoff said workflow state is inline, but `docs/plan/README.md` declares `state: .spacedock-state` (only `docs/dev` is `$inline`). Gate room was written under `docs/plan/todo-loop-first-round/review/`. Not yet checked whether that is intended.
- 2026-12-06 Two places to ask him one question (Paseo Progress `question ask` per the plan skill, Follow-up `follow_ask_question` per the host): asked once, on Progress, to avoid two cards for one decision.
- 2026-12-06 Two spacedock binaries on PATH: `~/.local/bin/spacedock` 0.29.0-pre1 (runs first) and `/opt/homebrew/bin/spacedock` 0.28.0; the first-officer skill requires minor 0.28. Plan and scope gates were prepared with 0.29; from the build dispatch on, `SPACEDOCK_BIN=/opt/homebrew/bin/spacedock`. `spacedock doctor` also reports the edge plugin not installed for Claude Code.
- 2026-12-06 Inline workflow state commits land on local main, so local main ran 12 commits ahead of origin before the first build; the method does not say who pushes trunk state or when. The build PR may carry those docs commits.
- 2026-12-06 Scheduler put complete-and-delete's scope gate ahead of add-todo's build (gate-first rule); deferred it deliberately because the task waits for add-todo, to avoid a second question to him now.
