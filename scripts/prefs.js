// Theme and language of the visitor. Loaded in <head>, before the page is painted, to avoid flashes.
const LANGUAGES = ['en', 'es'];

const prefs = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch { /* private browsing: not remembered */ }
    },
};

document.documentElement.dataset.theme = prefs.get('theme')
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const savedLanguage = prefs.get('lang') || navigator.language.slice(0, 2);
document.documentElement.lang = LANGUAGES.includes(savedLanguage) ? savedLanguage : 'en';
