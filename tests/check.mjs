// Zero-dependency checks (Node 20). Frozen oracle: never weaken it.
//   node tests/check.mjs          base checks
//   node tests/check.mjs --i18n   base checks + EN/ES coverage
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const unknown = args.filter((a) => a !== '--i18n');
if (unknown.length) {
    console.error(`Unknown argument: ${unknown.join(' ')}`);
    process.exit(1);
}

const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const list = (dir, ext) => existsSync(join(ROOT, dir))
    ? readdirSync(join(ROOT, dir)).filter((f) => f.endsWith(ext)).sort()
    : [];

const pages = list('.', '.html');
const html = new Map(pages.map((p) => [p, read(p).replace(/<!--[\s\S]*?-->/g, '')]));

// Opening tags with their attributes (quoted values may contain ">").
function tags(source) {
    const found = [];
    for (const [, name, raw] of source.matchAll(/<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
        const attrs = {};
        for (const [, key, dq, sq, bare] of raw.matchAll(/([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
            attrs[key.toLowerCase()] = dq ?? sq ?? bare ?? '';
        }
        found.push({ name: name.toLowerCase(), attrs });
    }
    return found;
}

const urls = (css) => [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/g)]
    .map(([, dq, sq, bare]) => dq ?? sq ?? bare);

// Case-sensitive, like GitHub Pages (macOS alone would not notice).
function isFile(path) {
    const parts = relative(ROOT, path).split(sep);
    if (parts[0] === '..') return false;
    let current = ROOT;
    for (const part of parts) {
        if (!existsSync(current) || !statSync(current).isDirectory() || !readdirSync(current).includes(part)) return false;
        current = join(current, part);
    }
    return statSync(current).isFile();
}

function checkScripts() {
    const errors = [];
    const scripts = list('scripts', '.js');
    if (!scripts.length) errors.push('no scripts/*.js found');
    for (const file of scripts) {
        try {
            execFileSync(process.execPath, ['--check', join(ROOT, 'scripts', file)], { stdio: 'pipe' });
        } catch (error) {
            errors.push(`scripts/${file}: ${String(error.stderr).trim()}`);
        }
    }
    return errors;
}

function checkHtml() {
    const errors = [];
    if (!pages.length) errors.push('no root *.html found');
    for (const [page, source] of html) {
        const all = tags(source);
        if (!/^\uFEFF?\s*<!DOCTYPE html>/i.test(source)) errors.push(`${page}: missing <!DOCTYPE html>`);
        if (!all.some((t) => t.name === 'meta' && t.attrs.charset)) errors.push(`${page}: missing <meta charset>`);
        if (!all.some((t) => t.name === 'meta' && t.attrs.name === 'viewport')) errors.push(`${page}: missing <meta name="viewport">`);
        if (!/<title\b[^>]*>\s*[^<\s][^<]*<\/title>/i.test(source)) errors.push(`${page}: missing or empty <title>`);
    }
    return errors;
}

function checkLinks() {
    const errors = [];
    const refs = [];
    for (const [page, source] of html) {
        for (const { attrs } of tags(source)) {
            for (const ref of [attrs.href, attrs.src, ...urls(attrs.style ?? '')]) {
                if (ref !== undefined) refs.push([page, ref]);
            }
        }
    }
    for (const ref of urls(read('style.css').replace(/\/\*[\s\S]*?\*\//g, ''))) refs.push(['style.css', ref]);

    for (const [from, ref] of refs) {
        if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) continue;  // http(s), mailto, data, anchors
        let path = ref.split(/[?#]/)[0];
        try { path = decodeURIComponent(path); } catch { /* keep as written */ }
        if (path.startsWith('/')) errors.push(`${from}: non-relative path "${ref}"`);
        else if (!path || !isFile(resolve(ROOT, dirname(from), path))) errors.push(`${from}: broken reference "${ref}"`);
    }
    return errors;
}

function checkDoodles() {
    const light = list('imgs/doodles', '.svg');
    const dark = list('imgs/doodles/dark', '.svg');
    return [
        ...(light.length ? [] : ['no imgs/doodles/*.svg found']),
        ...light.filter((f) => !dark.includes(f)).map((f) => `imgs/doodles/${f}: no dark pair`),
        ...dark.filter((f) => !light.includes(f)).map((f) => `imgs/doodles/dark/${f}: no light pair`),
    ];
}

// Removes comments; strings are matched first so that "//" inside them survives.
const stripComments = (js) => js.replace(
    /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    (_, string) => string ?? ' ',
);

function checkI18n() {
    const controls = stripComments(read('scripts/controls.js'));
    const literal = controls.match(/const TEXTS\s*=\s*(\{[\s\S]*?\n\});/);
    if (!literal) return ['scripts/controls.js: cannot find "const TEXTS = {...};"'];
    let es;
    try {
        es = runInNewContext(`(${literal[1]})`).es;
    } catch (error) {
        return [`scripts/controls.js: cannot read TEXTS (${error.message})`];
    }
    if (!es) return ['scripts/controls.js: TEXTS.es is missing'];

    const errors = [];
    const has = (key) => Object.hasOwn(es, key) && String(es[key]).trim() !== '';
    for (const file of list('scripts', '.js')) {
        const source = stripComments(read(`scripts/${file}`));
        const keys = new Set([...source.matchAll(/\btranslate\(\s*['"]([^'"]+)['"]/g)].map(([, key]) => key));
        for (const key of keys) {
            if (!has(key)) errors.push(`scripts/${file}: key "${key}" missing in TEXTS.es`);
        }
    }
    let usesAlt = false;
    for (const [page, source] of html) {
        const all = tags(source);
        const missing = new Set();
        for (const { attrs } of all) {
            for (const name of ['data-i18n', 'data-i18n-label', 'data-i18n-alt']) {
                if (attrs[name] !== undefined && !has(attrs[name])) missing.add(attrs[name]);
            }
            if (attrs['data-i18n-alt'] !== undefined) usesAlt = true;
        }
        for (const key of missing) errors.push(`${page}: key "${key}" missing in TEXTS.es`);

        if (page !== 'index.html') {
            for (const name of ['title', 'h1']) {
                for (const { attrs } of all.filter((t) => t.name === name)) {
                    if (!attrs['data-i18n']) errors.push(`${page}: <${name}> has no data-i18n`);
                }
            }
        }
        for (const { attrs } of all.filter((t) => t.name === 'img' && t.attrs.alt)) {
            if (!attrs['data-i18n-alt']) errors.push(`${page}: <img alt="${attrs.alt}"> has no data-i18n-alt`);
        }
    }
    if (usesAlt && !controls.includes('data-i18n-alt')) {
        errors.push('scripts/controls.js: data-i18n-alt is used but not applied');
    }
    return errors;
}

const checks = [
    ['JS syntax', checkScripts],
    ['HTML basics', checkHtml],
    ['local references', checkLinks],
    ['doodle light/dark pairs', checkDoodles],
    ...(args.includes('--i18n') ? [['i18n EN/ES', checkI18n]] : []),
];

let failed = 0;
for (const [name, check] of checks) {
    let errors;
    try { errors = check(); } catch (error) { errors = [error.message]; }
    console.log(`${errors.length ? 'FAIL' : 'PASS'}  ${name}`);
    for (const error of errors) console.log(`      - ${error}`);
    if (errors.length) failed++;
}
console.log(failed ? `\n${failed}/${checks.length} checks failed` : `\nall ${checks.length} checks passed`);
process.exitCode = failed ? 1 : 0;
