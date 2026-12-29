# Tasks

**Workers change only `[ ]` -> `[x]`, never rewrite task wording.**

Every task also requires `node tests/check.mjs` to exit 0.

## Slice 1: Base and Home polish

- [ ] S1.1 `controls.js` applies `data-i18n-alt`, and all keys, page titles/headings and `alt`s are translated. Check: `node tests/check.mjs --i18n` exits 0. Accept: on `easter-egg.html` the photo `alt` switches EN/ES both ways.
- [ ] S1.2 Unkeyed `aria-label`s (`Main`, `Explore`) are translated. Accept: both switch EN/ES both ways.
- [ ] S1.3 Home works at 1280, 900 and 375 px, light and dark. Accept: no horizontal scroll, no overlap of header, doodles, intro and corner.
- [ ] S1.4 Keyboard and reduced motion on Home. Accept: every link and button is reachable with visible focus; with reduced motion the rows start paused and do not wiggle.

## Slice 2: Projects (structure first)

- [ ] S2.1 `projects.html` implements the approved minimalist technical-notebook layout with clean structural placeholders (no invented personal claims).
- [ ] S2.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S2.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 3: CV (structure first)

- [ ] S3.1 `cv.html` implements the approved minimalist technical-notebook CV layout with clean structural placeholders.
- [ ] S3.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S3.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 4: About (structure first)

- [ ] S4.1 `about.html` implements the approved minimalist technical-notebook layout with clean structural placeholders.
- [ ] S4.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S4.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 5: Real content & final doodles (owner-supplied)

- [ ] S5.1 Replace structural placeholders in `projects.html`, `cv.html`, and `about.html` with owner-provided content (EN/ES). Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S5.2 Replace provisional SVGs with final hand-drawn / photo-derived technical doodles (light + dark pairs). Check: `node tests/check.mjs` exits 0.
