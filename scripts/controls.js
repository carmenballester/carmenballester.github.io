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
        'about.hello': 'Hola, soy Carmen',
        'about.now.heading': 'Hoy en día',
        'about.now.text': 'Texto provisional: un par de frases sobre en qué trabajo ahora.',
        'about.now.more': 'Texto provisional: otro párrafo corto, quizá con un proyecto favorito.',
        'about.start.heading': 'Cómo empezó todo',
        'about.start.text': 'Texto provisional: un par de frases sobre cómo empezó todo.',
        'about.start.more': 'Texto provisional: otro párrafo corto sobre la vida fuera del laboratorio.',
        'about.snapshots': 'Recuerdos',
        'about.clothesline': 'Fotos colgadas en un tendedero',
        'about.photo.2026': 'Polaroid de 2026: Carmen en el laboratorio con una herramienta eléctrica',
        'about.photo.2004': 'Polaroid de 2004: Carmen de pequeña, sonriendo, con un birrete dibujado encima',
        'about.photo.2020': 'Polaroid de 2020: Carmen riéndose en vacaciones, con un sol y una ola',
        'about.photo.2021': 'Polaroid de 2021: Carmen tocando la guitarra, con un dibujo de sus armónicos',
        'about.photo.2022': 'Polaroid de 2022: Carmen en el laboratorio, con una celda cristalina de Nitinol',
        'contact.hello': '¡Hola caracola!',
        'contact.copy.label': 'Copiar correo',
        'contact.copied': '¡Copiado!',
        'spot.heading': 'En el congreso',
        'spot.video': 'Vídeo',
        'spot.video.title': 'Demo del congreso',
        'spot.video.meta': 'Demo en vídeo',
        'spot.poster': 'Póster',
        'spot.poster.title': 'Último artículo y diapositivas del póster',
        'spot.poster.meta': 'Póster / Artículo',
        'spot.more': 'Ver todas las demos y vídeos en Proyectos',
        'links.heading': 'Por aquí también',
        'link.scholar': 'Google Scholar',
        'link.orcid': 'ORCID',
        'link.github': 'GitHub',
        'link.linkedin': 'LinkedIn',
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
