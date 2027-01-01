# Tasks

**Workers change only `[ ]` -> `[x]`, never rewrite task wording.**

Every task also requires `node tests/check.mjs` to exit 0.

## Slice 1: Base and Home polish

- [x] S1.1 `controls.js` applies `data-i18n-alt`, and all keys, page titles/headings and `alt`s are translated. Check: `node tests/check.mjs --i18n` exits 0. Accept: on `easter-egg.html` the photo `alt` switches EN/ES both ways.
- [x] S1.2 Unkeyed `aria-label`s (`Main`, `Explore`) are translated. Accept: both switch EN/ES both ways.
- [x] S1.3 Home works at 1280, 900 and 375 px, light and dark. Accept: no horizontal scroll, no overlap of header, doodles, intro and corner.
- [x] S1.4 Keyboard and reduced motion on Home. Accept: every link and button is reachable with visible focus; with reduced motion the rows start paused and do not wiggle (reacting to live `prefers-reduced-motion` changes).
- [x] S1.5 Shared 1-row header across all pages (`index.html`, `projects.html`, `cv.html`, `about.html`, `easter-egg.html`): all nav links on the left (`Projects`, `CV`, `About me`, `Contact` -> Linktree), `Carmen Ballester` centered, and controls (EN/ES, theme, plus pause on `index.html`) on the top right; bottom corner controls removed. Accept: clean single row at 1280 and 900 px with centered name, clean mobile header at 375 px with no overlap or horizontal scroll.

## Slice 2: Projects (structure first)

- [x] S2.1 `projects.html` implements the approved minimalist technical-notebook layout with clean structural placeholders (no invented personal claims).
- [x] S2.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S2.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 3: CV (structure first)

- [x] S3.1 `cv.html` implements the approved minimalist technical-notebook CV layout with clean structural placeholders.
- [x] S3.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S3.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 4: About (structure first)

- [x] S4.1 `about.html` implements the approved minimalist technical-notebook layout with clean structural placeholders.
- [x] S4.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S4.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 5: Contact (structure first, replaces Linktree)

- [x] S5.1 Create `contact.html` (notebook-style links/contact hub: email, socials, featured videos/links with clean placeholders) and point the nav `Contact` link to `contact.html` across all pages.
- [x] S5.2 All visible strings are translated EN/ES. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S5.3 Accept: readable at 1280, 900 and 375 px in light and dark, no horizontal scroll.

## Slice 6: Real content & final doodles (owner-supplied)

- [ ] S6.1 Replace structural placeholders in `projects.html`, `cv.html`, `about.html`, and `contact.html` with owner-provided content (EN/ES). Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S6.2 Replace provisional SVGs with final hand-drawn / photo-derived technical doodles (light + dark pairs). Check: `node tests/check.mjs` exits 0.
- [ ] S6.3 Record/polish better demo videos for the 3 projects and embed the YouTube links in `projects.html` (`<iframe>` inside each `.slide`, with a `title` in EN/ES). Check: `node tests/check.mjs --i18n` exits 0.

## Later ideas (not tasks yet)

- Gallery of lab work and milestones. It can reuse the 2020, 2021 and 2022 Polaroids in `imgs/about/`; the clothesline markup is in git history (`about.html` before its removal).
