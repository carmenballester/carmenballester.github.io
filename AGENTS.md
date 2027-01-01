# AGENTS.md

Personal site of Carmen Ballester (`carmenballester.me`): a minimalist technical notebook with hand-drawn doodles.
Static HTML/CSS/JS on GitHub Pages. Zero build step, no dependencies.

## Start here

1. Read `docs/status.md` and check `git status`.
2. Read `docs/contract.md` (design, constraints, i18n).
3. Take your task from `docs/tasks.md`.

## Layout

- `index.html`: home with moving doodles.
- `projects.html`, `cv.html`, `about.html`: text pages.
- `contact.html`: link hub (its URL is on printed QR codes).
- `style.css`: the only stylesheet.
- `scripts/prefs.js`: theme and language, loaded in `<head>`.
- `scripts/controls.js`: top-right header controls (`es`/`en` language toggle, theme toggle) and Spanish texts (`TEXTS.es`).
- `scripts/menu.js`: phone menu.
- `scripts/doodles.js`: doodle rows and pause (home only).
- `scripts/contact.js`: copy-email button (contact only).
- `scripts/projects.js`: click-to-zoom photo lightbox (projects only; loaded before `controls.js`).
- `tools/conference.mjs`: CLI that updates the conference block of `contact.html` (guide: `tools/README.md`).
- `videos/`: self-hosted web videos and their posters (H.264 720p, no audio).
- `fonts/`, `imgs/` (`doodles/`, `doodles/dark/`, `strokes/`).
- `docs/`, `tests/`.

## Commands

- Checks: `node tests/check.mjs`
- Checks + i18n: `node tests/check.mjs --i18n`
- Conference links: `node tools/conference.mjs --help` (`--publish` pushes to `main`: owner only)
- Preview: `python3 -m http.server <port>`, then open `http://localhost:<port>/`.

## Rules

- Run the checks before committing.
- Never weaken or edit `tests/check.mjs` to make a change pass.
- In `docs/tasks.md`, only flip `[ ]` to `[x]`.
- Update `docs/status.md` (and changed topic docs) before ending a session.
- Base branch is `html-css`. Do not merge to `main` without the owner's decision.
- Never open visible macOS GUI windows or browsers during checks (no `AppKit`/`NSWindow`/`open`); let the owner inspect visually in their own browser.
