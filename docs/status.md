# Status

- Current: Milestone 0 (foundation) done on `feat/foundation`.
- Base branch: `html-css`.
- Next: Slice 1, Base and Home polish (`docs/tasks.md`).
- `node tests/check.mjs` passes. `--i18n` fails on known gaps until Slice 1.

## Settled owner decisions

- **Structure before content:** build layout and structure of Projects, CV and About with clean placeholders first; real copy is added last.
- **Doodles:** keep the 20 provisional light/dark SVG pairs during structural slices; final hand-drawn / photo-derived technical SVG doodles (light + dark pairs) replace them later.
- **Branch and deploy:** all work stays local on `html-css`, via isolated task worktrees merged back into it. No merge to `main` and no deploy until the owner explicitly asks.
