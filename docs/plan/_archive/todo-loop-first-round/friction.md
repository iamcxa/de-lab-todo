# Friction log (feeds the learning entry)

- 2026-12-06 `spacedock gate prepare` refused an uncommitted plan file ("selected source is not the exact committed file"); the plan skill does not say to commit before preparing. Cost: one failed call and an extra commit.
- 2026-12-06 Handoff said workflow state is inline, but `docs/plan/README.md` declares `state: .spacedock-state` (only `docs/dev` is `$inline`). Gate room was written under `docs/plan/todo-loop-first-round/review/`. Not yet checked whether that is intended.
- 2026-12-06 Two places to ask him one question (Paseo Progress `question ask` per the plan skill, Follow-up `follow_ask_question` per the host): asked once, on Progress, to avoid two cards for one decision.
