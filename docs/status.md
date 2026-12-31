# Status

- Current: Slice 1 (1-row header, `es`/`en` target-language toggle, i18n & Home polish) + 20/20 custom doodles complete (`mano-ua`, `puente-eps`, `sabatini-uc3m`, `tudelft`, `gifu`, `little-me` 2004, `guitar` 2021, `carmen-lab` 2022, `lab-photo` 2026, `nylon`, `elbow`, `sensor`, `sewing-machine`, `soldering-iron`, `pliers`, `muscle`, `uncertainty`, `actuator` humerus + SMA, `sma-phase`, `holidays` 2020 beach Polaroid) on `html-css`. All Polaroids link to `about.html`.
- Palette: brand palette applied as a live trial (all section strokes `#84BEAC`); tokens in `docs/contract.md`. Pending owner visual check.
- Dark mode main ink is off-white `#F3F1F2` (headings, doodles, `ink-light.svg`), body text `#D5E0E4`. All pages declare `<meta name="color-scheme" content="light dark">` and `style.css` pairs `color-scheme` (`light dark`, `only light` for explicit light, `dark` for dark) with `@media (prefers-color-scheme: dark)` fallbacks so mobile browsers like Samsung Internet do not apply Force Dark Mode over light pages. The underline strokes (`imgs/strokes/`) are traced from real marker lines, all with the same thickness; `line-5` to `line-12` are extra variations that `.hub` links cycle through (12 sage strokes in total).
- Base branch: `html-css`.
- Domain: custom domain `carmenballester.me` configured in `CNAME` and `og:url` metadata across all pages (`easter-egg.html` removed).
- Favicon: `favicon.svg` (handwritten `CB`, light/dark), linked from all pages.
- Home shows only header + carousel (intro removed; `intro`/`note` ES texts kept in `controls.js` for the final copy). Row size is set only in `style.css`.
- Slice 5 structure (branch `slice-5-contact`): `contact.html` hub (email + copy button in `scripts/contact.js`, conference spotlight, profiles), nav `Contact` -> `./contact.html` on all pages. `contact.html` now has the real email and profile links (Scholar, LinkedIn, GitHub, ORCID; ResearchGate pending owner decision). Pending: S5.3 visual check (layout not checked in a browser).
- Slice 4 structure (branch `slice-4-about`): `about.html` has two zig-zag story rows (2026, 2004) and a clothesline with 2020, 2021 and 2022; all five Polaroids hang from a string with a clothespin (`--pin`, `--drop` and `--tilt` in `style.css` place each one). Each clothespin is two inline SVGs that share position and tilt: `.peg-back` (rear leg, behind the photo) and `.peg-front` (front leg, spring and string, over it); `--lean`, `--flip` and `--slope` vary it per photo. Every Polaroid has exactly one sticker (the sun was removed from `holidays`). The 2026 row shows `Work in progress!` (`wip` key) until its text is written; the 2004 row shows the `.hardhat` doodle. The `<h1>` is visually hidden (`.sr-only`). The clothesline has no heading. Tapeless Polaroids live in `imgs/about/` (light) and `imgs/about/dark/`; if a photo changes in `imgs/doodles/`, update its copy there too. Pending: S4.3 owner visual check.
- Conference CLI: `node tools/conference.mjs` updates the spotlight block of `contact.html` (guide in Spanish: `tools/README.md`). The spotlight is reset (only the Projects link). `--publish` merges the whole current branch into `main` and pushes: the first run from `html-css` puts the full redesign online.
- Next: Owner visual check of Slice 1, then Slice 2 (`projects.html` structure in `docs/tasks.md`).
- Frozen check suite: `tests/check.mjs` (`sha256: a0dc41d9b7b3c60ba302a6d211e443d8244164d51e2fa9634ce236191408ec6e`).
- `node tests/check.mjs --i18n` passes (5/5).

## Settled owner decisions

- **Header layout:** 1-row header on all pages: nav links on the left, `Carmen Ballester` centered, controls (EN/ES, theme, pause on index) on the top right. `Contact` links to `contact.html`, which replaces Linktree.
- **Structure before content:** build layout and structure of Projects, CV and About with clean placeholders first; real copy is added last.
- **Doodles:** all 20 light/dark SVG pairs are final.
- **Branch and deploy:** all work stays local on `html-css`, via isolated task worktrees merged back into it. No merge to `main` and no deploy until the owner explicitly asks.
