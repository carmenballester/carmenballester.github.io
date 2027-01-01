# Contract

## Design system

- Minimalist technical notebook with doodle illustrations.
- Every doodle is a pair: `imgs/doodles/x.svg` and `imgs/doodles/dark/x.svg`.
- Letter/number annotations inside doodle SVGs use glyph outlines from `Letra de Carmen` (never stick letters).
- One brush stroke per section (`imgs/strokes/`): projects, cv, about, contact, plus `line-5` for alumni; ink for the rest. All are `#84BEAC`; `ink-light.svg` is `#F3F1F2` (same shape as `ink.svg`). Strokes are smooth Bézier outlines, each section with its own silhouette. Mint underlines are only for interactive elements (hover, focus, current page); section headings have none.

Brand colors: `#003B50` navy, `#3384A9` ocean (spare accent, 3.7:1 on light: not for small text), `#84BEAC` sage, `#A3D1E7` sky, `#F3F1F2` off-white.
Light doodle tints are `#A3D1E7` (`fill-opacity="0.45"` on fills). Dark doodle lines are `#F3F1F2`.

Palette (tokens in `style.css`):

| token | light | dark |
|---|---|---|
| `--background` | `#F3F1F2` | `#10242E` |
| `--highlight` | `#003B50` | `#F3F1F2` |
| `--ink` | `#2E3638` | `#D5E0E4` |
| `--paper` | `#FFFFFF` | (same) |
| `--pencil` | `#5A717B` | `#8BA3AC` |
| `--tint` | `#A3D1E7` at 45% | `#3384A9` at 35% |

- `--hand`: `'Letra de Carmen', 'Comic Sans MS', cursive` (woff2 400 and 700). Headings, names, notes, doodle labels.
- `--mono`: `'Courier New', Courier, monospace`. Body text.
- Breakpoints: `max-width: 700px` (phone menu, smaller doodles).
- `prefers-reduced-motion: reduce`: no wiggle, doodle rows start paused.

## Technical constraints

- Static HTML/CSS/JS for GitHub Pages. No build step, no external JS frameworks.
- Shared 1-row header on every page: all nav links on the left (`Projects`, `CV`, `Alumni`, `About me`, `Contact`), `Carmen Ballester` truly centered, and controls on the top right (single `ES`/`EN` toggle button showing the target language like the sun/moon toggle, dark/light toggle, plus pause/play on `index.html`). On phone (`<= 700px`), menu button on the left, name centered, controls on the right.
- `Contact` points to `./contact.html`, the link hub that replaces Linktree. Its URL is printed in poster QR codes: never rename or move it. The conference links are swapped in its spotlight cards with `tools/conference.mjs`, which generates the block between the `conference:start` / `conference:end` markers.
- Theme and language persist in `localStorage` (`scripts/prefs.js`).
- Pages stay readable without JavaScript.
- Paths are relative and case-exact.

## i18n contract

- English is the default, written in the HTML. Spanish lives in `TEXTS.es` in `scripts/controls.js`.
- Covers every visible string, `<title>`, `aria-label` and meaningful `alt`.
- Text and `<title>`: `data-i18n="key"`.
- `aria-label`: `data-i18n-label="key"`.
- `alt`: `data-i18n-alt="key"`.
- Strings set from JS use `translate(key, english)`.
- Exceptions: the person's name, the email address and the `ES`/`EN` label on the language toggle button (its `aria-label`/`title` are translated).
- Identical words in both languages (e.g. UA, UC3M) still need an ES entry if keyed.
- `--i18n` does not detect unkeyed text or `aria-label`s: review those by hand.

## Slices (in order)

1. Base and Home polish (1-row header + i18n + motion/responsive polish).
2. `projects.html` (structure first).
3. `cv.html` (structure first).
4. `about.html` (structure first).
5. `contact.html` (structure first, replaces Linktree).
6. Real content & final doodles (owner-supplied).

## Settled owner decisions

- **No middle dots:** never use `·` (U+00B7) in any text of the site, including `alt`, `aria-label` and `TEXTS.es`. Use a comma, a colon or parentheses. Check: `grep -rn '·' *.html scripts/*.js` finds nothing.
- **Structure before content:** build layout and structure of Projects, CV and About with clean placeholders first; real copy is added last.
- **Doodles:** keep the 20 provisional light/dark SVG pairs during structural slices; final hand-drawn / photo-derived technical SVG doodles (light + dark pairs) replace them later.
- **Branch and deploy:** all work stays local on `html-css`, via isolated task worktrees merged back into it. No merge to `main` and no deploy until the owner explicitly asks.
