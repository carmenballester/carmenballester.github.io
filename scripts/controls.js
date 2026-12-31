// Buttons in the header: language and theme.
// The HTML is written in English; every element with data-i18n is looked up here.
// The language button switches between English and Spanish.
const TEXTS = {
    es: {
        'title.projects': 'Proyectos | Carmen Ballester',
        'title.about': 'Sobre mí | Carmen Ballester',
        'title.cv': 'CV | Carmen Ballester',
        'title.contact': 'Contacto | Carmen Ballester',
        'nav.label': 'Principal',
        'stage.label': 'Explorar',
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
        'contact.tagline': 'Robótica y actuadores blandos: enlaces rápidos y demos de congresos.',
        'contact.copy': 'Copiar',
        'contact.copy.label': 'Copiar dirección de correo',
        'contact.copied': '¡Copiado!',
        'spot.heading': 'Ahora / En congresos',
        'spot.video': 'Vídeo',
        'spot.poster': 'Póster',
        'spot.1.title': 'Demo de congreso — Actuador SMA autosensado',
        'spot.1.meta': 'YouTube · demo de 2 min (provisional)',
        'spot.2.title': 'Último artículo y diapositivas del póster',
        'spot.2.meta': 'PDF / DOI (provisional)',
        'spot.more': 'Ver todas las demos y vídeos en Proyectos',
        'links.heading': 'Encuéntrame',
        'link.scholar': 'Google Scholar',
        'link.orcid': 'ORCID',
        'link.github': 'GitHub',
        'link.linkedin': 'LinkedIn',
        'link.youtube': 'YouTube',
        'pause': 'Pausar',
        'play': 'Reanudar',
        'language': 'Cambiar a inglés',
        'theme': 'Cambiar entre modo claro y oscuro',
        'menu': 'Menú',
        'doodle.pliers': 'Alicates',
        'doodle.little-me': 'Yo de peque',
        'doodle.muscle': 'Actuación y sensado bioinspirados',
        'doodle.soldering-iron': 'Soldador',
        'doodle.gifu': 'Universidad de Gifu',
        'doodle.sewing-machine': 'Máquina de coser',
        'doodle.nylon': 'Materiales piezorresistivos',
        'doodle.guitar': 'Guitarra',
        'doodle.elbow': 'Seguimiento de movimiento humano',
        'doodle.tudelft': 'Universidad Técnica de Delft',
        'doodle.holidays': 'Vacaciones',
        'doodle.actuator': 'Actuación autosensada',
        'doodle.uncertainty': 'Modelado de incertidumbre',
        'doodle.lab-photo': 'Foto del laboratorio',
        'doodle.sma-phase': 'Aleaciones con memoria de forma',
        'doodle.carmen-lab': 'Laboratorio SMA',
        'doodle.ua': 'Universidad de Alicante',
        'doodle.uc3m': 'Universidad Carlos III de Madrid',
        'doodle.sensor': 'Sensores wearables',
        'doodle.campus': 'Universidad de Alicante',
    },
};

const root = document.documentElement;
const languageButton = document.getElementById('language');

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
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        el.dataset.englishAlt ??= el.getAttribute('alt');
        el.setAttribute('alt', translate(el.dataset.i18nAlt, el.dataset.englishAlt));
    });
    languageButton.title = languageButton.getAttribute('aria-label');
    document.dispatchEvent(new Event('language'));
}

languageButton.addEventListener('click', () => {
    root.lang = root.lang === 'es' ? 'en' : 'es';
    prefs.set('lang', root.lang);
    applyLanguage();
});

document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    prefs.set('theme', root.dataset.theme);
});

document.querySelectorAll('.controls [hidden]:not(#pause)').forEach((el) => { el.hidden = false; });
applyLanguage();
