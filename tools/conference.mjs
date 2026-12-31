#!/usr/bin/env node
// Updates the conference spotlight of contact.html (zero dependencies, Node 20).
//   node tools/conference.mjs --help
// Everything between the conference:start and conference:end markers is generated here.
// The state lives in the conference:data comment inside them, so each flag keeps the rest.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PAGE = 'contact.html';
const START = '<!-- conference:start -->';
const END = '<!-- conference:end -->';

const HELP = `Conference links in contact.html

  node tools/conference.mjs [options]

  --name "ICRA 2026"       conference heading
  --video "https://..."    add or change the video card
  --video-title "..."      its title      (default: "Conference demo")
  --video-meta "..."       its small text (default: "YouTube" or "Video demo")
  --poster "https://..."   add or change the poster/paper card
  --poster-title "..."     its title      (default: "Latest paper & poster slides")
  --poster-meta "..."      its small text (default: "Poster / Paper")
  --clear-video            remove only the video card
  --clear-poster           remove only the poster card
  --reset                  remove name, video and poster (the Projects link stays)
  --status                 show what is set now, change nothing
  --publish                check, commit, merge this branch into main and push
  -h, --help               this help

Each option keeps everything else as it was. An empty text ("") goes back to the default.
The heading only shows while there is a video or a poster.
Your own titles are shown as written in both languages; the defaults are translated.

Examples
  Before:  node tools/conference.mjs --reset --name "ICRA 2026" --poster "https://doi.org/DOI"
  During:  node tools/conference.mjs --video "https://youtu.be/ID" --video-title "Live demo"
  After:   node tools/conference.mjs --reset
  Go live: node tools/conference.mjs --publish   (alone, or added to any line above)

--publish puts ALL the commits of the current branch online, not only the conference links.
`;

class Stop extends Error {}
const stop = (message) => { throw new Stop(message); };

// ----- Options -----

const text = { type: 'string' };
const flag = { type: 'boolean' };
const OPTIONS = {
    name: text,
    video: text, 'video-title': text, 'video-meta': text,
    poster: text, 'poster-title': text, 'poster-meta': text,
    'clear-video': flag, 'clear-poster': flag,
    reset: flag, status: flag, publish: flag,
    help: { ...flag, short: 'h' },
};

function readOptions() {
    try {
        return parseArgs({ options: OPTIONS, allowPositionals: false }).values;
    } catch (error) {
        const hint = error.code === 'ERR_PARSE_ARGS_UNEXPECTED_POSITIONAL' ? '\nTexts with spaces need quotes: --name "ICRA 2026"' : '';
        return stop(`${error.message.split('. ')[0]}${hint}\nSee: node tools/conference.mjs --help`);
    }
}

function checkUrl(option, value) {
    let valid = /^https?:\/\/[^\s]+$/i.test(value);
    try { new URL(value); } catch { valid = false; }
    if (!valid) stop(`--${option} needs a full link starting with https:// or http:// (got "${value}")`);
    return value;
}

// A new state with the options applied; whatever is not mentioned stays the same.
function update(state, options) {
    const clean = (value) => value.replace(/\s+/g, ' ').trim();
    const next = options.reset ? {} : structuredClone(state);
    if (options.name !== undefined) next.name = clean(options.name);
    for (const kind of ['video', 'poster']) {
        const url = options[kind];
        if (options[`clear-${kind}`]) {
            if ([kind, `${kind}-title`, `${kind}-meta`].some((o) => options[o] !== undefined)) {
                stop(`--clear-${kind} cannot be combined with the other --${kind} options`);
            }
            delete next[kind];
        }
        if (url !== undefined) next[kind] = { ...next[kind], url: checkUrl(kind, url.trim()) };
        for (const field of ['title', 'meta']) {
            const value = options[`${kind}-${field}`];
            if (value === undefined) continue;
            if (!next[kind]) stop(`--${kind}-${field} needs a ${kind}: add --${kind} "https://..."`);
            next[kind][field] = clean(value);
        }
    }
    return next;
}

// ----- HTML -----

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isYouTube = (url) => /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(new URL(url).hostname);

// Defaults with a key are translated by TEXTS.es (scripts/controls.js); texts without one are the same in both languages.
const DEFAULTS = {
    heading: () => ({ value: 'At the conference', key: 'spot.heading' }),
    video: {
        tag: 'Video',
        title: () => ({ value: 'Conference demo', key: 'spot.video.title' }),
        meta: (url) => (isYouTube(url) ? { value: 'YouTube' } : { value: 'Video demo', key: 'spot.video.meta' }),
    },
    poster: {
        tag: 'Poster',
        title: () => ({ value: 'Latest paper & poster slides', key: 'spot.poster.title' }),
        meta: () => ({ value: 'Poster / Paper', key: 'spot.poster.meta' }),
    },
};
const pick = (own, fallback, url) => (own ? { value: own } : fallback(url));
const key = (item) => (item.key ? ` data-i18n="${item.key}"` : '');

function card(kind, { url, title, meta }) {
    const heading = pick(title, DEFAULTS[kind].title);
    const small = pick(meta, DEFAULTS[kind].meta, url);
    return `            <li>
                <a class="card" href="${escape(url)}">
                    <span class="tag" data-i18n="spot.${kind}">${DEFAULTS[kind].tag}</span>
                    <span class="card-title"><span class="stroke"${key(heading)}>${escape(heading.value)}</span></span>
                    <span class="card-meta"${key(small)}>${escape(small.value)}</span>
                    <span class="arrow" aria-hidden="true">↗</span>
                </a>
            </li>`;
}

function render(state) {
    // "-", "<" and ">" are escaped so that no text can close the comment
    const data = JSON.stringify(state).replace(/[-<>]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
    const more = '<a class="more" href="./projects.html"><span class="stroke" data-i18n="spot.more">See all demos &amp; videos in Projects</span> <span aria-hidden="true">→</span></a>';
    const cards = ['video', 'poster'].filter((kind) => state[kind]).map((kind) => card(kind, state[kind]));
    const heading = pick(state.name, DEFAULTS.heading);
    const body = cards.length ? `    <section aria-labelledby="now">
        <h2 id="now"${key(heading)}>${escape(heading.value)}</h2>

        <ul class="cards">
${cards.join('\n')}
        </ul>

        ${more}
    </section>` : `    ${more}`;
    return `${START}
    <!-- Generated, do not edit by hand: node tools/conference.mjs --help -->
    <!-- conference:data ${data} -->
${body}
    ${END}`;
}

function parsePage(html) {
    const from = html.indexOf(START);
    const to = html.indexOf(END);
    if (from < 0 || to < from || html.indexOf(START, from + 1) >= 0 || html.indexOf(END, to + 1) >= 0) {
        stop(`${PAGE}: expected exactly one ${START} ... ${END} block`);
    }
    const block = html.slice(from, to + END.length);
    let state;
    try {
        state = JSON.parse(block.match(/<!-- conference:data (.*) -->/)[1]);
    } catch {
        stop(`${PAGE}: the conference:data comment is missing or damaged (restore it with git)`);
    }
    return { before: html.slice(0, from), block, after: html.slice(to + END.length), state };
}

function describe(state) {
    const lines = [`Name:    ${state.name || '(none)'}`];
    for (const kind of ['video', 'poster']) {
        const label = `${DEFAULTS[kind].tag}:`.padEnd(9);
        const item = state[kind];
        if (!item) { lines.push(`${label}(none)`); continue; }
        lines.push(`${label}${item.url}`);
        lines.push(`         title: ${pick(item.title, DEFAULTS[kind].title).value}`);
        lines.push(`         meta:  ${pick(item.meta, DEFAULTS[kind].meta, item.url).value}`);
    }
    if (!state.video && !state.poster) {
        lines.push(state.name
            ? 'On the page: only the Projects link (the name shows once there is a video or a poster)'
            : 'On the page: only the Projects link');
    }
    return lines.join('\n');
}

// ----- Publish -----

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const gitLoud = (...args) => execFileSync('git', args, { cwd: ROOT, stdio: 'inherit' });  // may ask for a password
const succeeds = (...args) => { try { git(...args); return true; } catch { return false; } };
const reason = (error) => String(error.stderr || error.stdout || error.message).trim();

function runChecks() {
    try {
        execFileSync(process.execPath, [join(ROOT, 'tests/check.mjs'), '--i18n'], { encoding: 'utf8', stdio: 'pipe' });
    } catch (error) {
        stop(`the site checks failed:\n${reason(error)}`);
    }
}

// Everything that can go wrong before touching any file. Returns the current branch.
function preparePublish(page) {
    const branch = git('branch', '--show-current').trim();
    if (!branch) stop('not on a branch: run "git switch html-css" first');

    const changes = git('status', '--porcelain', '-z', '--untracked-files=all').split('\0').filter(Boolean);
    const unrelated = changes.filter((line) => line.slice(3) !== PAGE);
    if (unrelated.length) {
        stop(`there are other uncommitted changes, commit or stash them first:\n${unrelated.map((l) => `  ${l}`).join('\n')}`);
    }
    if (changes.length) {
        const head = git('show', `HEAD:${PAGE}`);
        if (!head.startsWith(page.before) || !head.endsWith(page.after)) {
            stop(`${PAGE} has uncommitted changes outside the conference block, commit or stash them first`);
        }
    }

    try { gitLoud('fetch', 'origin', 'main'); } catch { stop('cannot reach origin (see the message above)'); }
    if (!succeeds('show-ref', '--verify', '--quiet', 'refs/heads/main')) stop('there is no local main branch: run "git branch main origin/main" first');
    if (branch === 'main' && !succeeds('merge-base', '--is-ancestor', 'FETCH_HEAD', 'HEAD')) {
        stop('main is behind origin/main: run "git pull" first');
    }
    return branch;
}

function commit(state) {
    if (!git('status', '--porcelain', '--', PAGE).trim()) {
        console.log('Nothing new to commit.');
        return;
    }
    const empty = !state.name && !state.video && !state.poster;
    const message = empty ? 'Reset conference spotlight' : `Update conference links${state.name ? `: ${state.name}` : ''}`;
    git('commit', '-m', message, '--', PAGE);
    console.log(`Committed: ${message}`);
}

function pushMain() {
    console.log(`Publishing ${git('rev-list', '--count', 'origin/main..main').trim()} commit(s) to origin/main...`);
    try {
        gitLoud('push', 'origin', 'main');
    } catch {
        stop('the push failed (see above). Nothing is lost: run "node tools/conference.mjs --publish" again');
    }
}

function mergeAndPush(branch) {
    const origin = git('rev-parse', 'FETCH_HEAD').trim();
    try { git('switch', 'main'); } catch (error) { stop(`cannot switch to main:\n${reason(error)}`); }
    const previous = git('rev-parse', 'HEAD').trim();
    try {
        for (const [target, label] of [[origin, 'origin/main'], [branch, branch]]) {
            try {
                git('merge', '--no-edit', target);
            } catch (error) {
                stop(`${label} does not merge cleanly into main, nothing was pushed:\n${reason(error)}`);
            }
        }
        runChecks();
    } catch (error) {
        // The tree was clean before the merge, so this only undoes the merge
        if (succeeds('rev-parse', '--verify', '--quiet', 'MERGE_HEAD')) git('merge', '--abort');
        git('reset', '--keep', previous);
        git('switch', branch);
        throw error;
    }
    try { pushMain(); } finally { git('switch', branch); }
}

// ----- Main -----

function main() {
    const options = readOptions();
    if (options.help || !Object.keys(options).length) {
        console.log(HELP);
        return;
    }
    if (options.status && Object.keys(options).length > 1) stop('--status goes alone, it changes nothing');

    const file = join(ROOT, PAGE);
    const html = readFileSync(file, 'utf8');
    const page = parsePage(html);
    const edited = page.block !== render(page.state);
    if (options.status) {
        console.log(describe(page.state));
        if (edited) console.log(`Note: the block in ${PAGE} was edited by hand; the next update overwrites it.`);
        return;
    }

    const state = update(page.state, options);
    const branch = options.publish ? preparePublish(page) : null;
    if (edited) console.warn(`Note: overwriting hand edits in the conference block of ${PAGE}.`);

    const next = page.before + render(state) + page.after;
    if (next !== html) writeFileSync(file, next);
    console.log(`${next === html ? 'No changes' : `Updated ${PAGE}`}\n\n${describe(state)}\n`);
    if (!options.publish) {
        console.log('Not online yet: add --publish when you are happy with it.');
        return;
    }

    try {
        runChecks();
    } catch (error) {
        writeFileSync(file, html);
        throw error;
    }
    commit(state);
    if (branch === 'main') pushMain();
    else mergeAndPush(branch);
    console.log('Published. GitHub Pages takes a minute or two to update.');
}

try {
    main();
} catch (error) {
    console.error(`Error: ${error instanceof Stop ? error.message : reason(error)}`);
    process.exitCode = 1;
}
