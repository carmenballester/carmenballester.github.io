# Tasks

**Workers change only `[ ]` -> `[x]`, never rewrite task wording.**

Every task also requires `node tests/check.mjs` to exit 0.

## Slice 1: Base and Home polish

- [ ] S1.1 `controls.js` applies `data-i18n-alt`, and all keys, page titles/headings and `alt`s are translated. Check: `node tests/check.mjs --i18n` exits 0. Accept: on `easter-egg.html` the photo `alt` switches EN/ES both ways.
- [ ] S1.2 Unkeyed `aria-label`s (`Main`, `Explore`) are translated. Accept: both switch EN/ES both ways.
- [ ] S1.3 Home works at 1280, 900 and 375 px, light and dark. Accept: no horizontal scroll, no overlap of header, doodles, intro and corner.
- [ ] S1.4 Keyboard and reduced motion on Home. Accept: every link and button is reachable with visible focus; with reduced motion the rows start paused and do not wiggle.

## Slice 2: Projects (needs owner content)

- [ ] S2.1 `projects.html` replaces the "Work in progress" text with the owner's projects. Accept: owner-provided content only, nothing invented.
- [ ] S2.2 New strings are translated. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S2.3 Accept: readable at 1280 and 375 px in light and dark, no horizontal scroll.

## Slice 3: CV (needs owner content)

- [ ] S3.1 `cv.html` replaces the "Work in progress" text with the owner's CV. Accept: owner-provided content only, nothing invented.
- [ ] S3.2 New strings are translated. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S3.3 Accept: readable at 1280 and 375 px in light and dark, no horizontal scroll.

## Slice 4: About (needs owner content)

- [ ] S4.1 `about.html` replaces the "Work in progress" text with the owner's text. Accept: owner-provided content only, nothing invented.
- [ ] S4.2 New strings are translated. Check: `node tests/check.mjs --i18n` exits 0.
- [ ] S4.3 Accept: readable at 1280 and 375 px in light and dark, no horizontal scroll.
