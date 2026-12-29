// Buttons in the corner: language and theme.
// The HTML is written in English; every element with data-i18n is looked up here.
// To add a language: add it to LANGUAGES (prefs.js), its texts here and its button in the pages.
const TEXTS = {
    es: {
        'title.projects': 'Proyectos | Carmen Ballester',
        'title.about': 'Sobre mí | Carmen Ballester',
        'nav.home': 'Inicio',
        'nav.projects': 'Proyectos',
        'nav.cv': 'CV',
        'nav.about': 'Sobre mí',
        'nav.contact': 'Contacto',
        'go.projects': 'proyectos',
        'go.about': 'sobre mí',
        'intro': 'Me dedico a la <mark>ingeniería robótica</mark> y hago el doctorado en <mark>actuadores y sensores blandos</mark> para terapias de rehabilitación. Sobre todo hardware y trabajo con las manos, con algún que otro desvío al software.',
        'note': 'Si no te lo pasas bien, ¡lo estás haciendo mal!',
        'wip': '¡En construcción!',
        'egg.title': '¡Me has encontrado!',
        'egg.text': 'Este es mi pequeño easter egg :)',
        'pause': 'Pausar',
        'play': 'Reanudar',
        'theme': 'Cambiar entre modo claro y oscuro',
        'menu': 'Menú',
        'doodle.bone': 'Hueso',
        'doodle.little-me': 'Yo de peque',
        'doodle.muscle': 'Músculo',
        'doodle.soldering-iron': 'Soldador',
        'doodle.graduation': 'Graduación',
        'doodle.threads': 'Hilos',
        'doodle.braid': 'Trenza',
        'doodle.friends': 'Amistades',
        'doodle.elbow': 'Codo',
        'doodle.library': 'Biblioteca',
        'doodle.holidays': 'Vacaciones',
        'doodle.actuator': 'Actuador',
        'doodle.oscilloscope': 'Osciloscopio',
        'doodle.lab-photo': 'Foto del laboratorio',
        'doodle.glove': 'Guante',
        'doodle.drawing': 'Dibujo',
    },
};

const root = document.documentElement;

function translate(key, english) {
    return TEXTS[root.lang]?.[key] ?? english;
}

function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.dataset.english ??= el.innerHTML;
        el.innerHTML = translate(el.dataset.i18n, el.dataset.english);
    });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => {
        el.dataset.englishLabel ??= el.getAttribute('aria-label');
        el.setAttribute('aria-label', translate(el.dataset.i18nLabel, el.dataset.englishLabel));
    });
    document.querySelectorAll('[data-lang]').forEach((button) => {
        button.setAttribute('aria-pressed', button.dataset.lang === root.lang);
    });
    document.dispatchEvent(new Event('language'));
}

document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
        root.lang = button.dataset.lang;
        prefs.set('lang', root.lang);
        applyLanguage();
    });
});

document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    prefs.set('theme', root.dataset.theme);
});

document.querySelectorAll('.corner [hidden]:not(#pause)').forEach((el) => { el.hidden = false; });
applyLanguage();
