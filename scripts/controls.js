// Buttons in the header: language and theme.
// The HTML is written in English; every element with data-i18n is looked up here.
// The language button switches between English and Spanish.
const TEXTS = {
    es: {
        'title.projects': 'Proyectos | Carmen Ballester',
        'title.about': 'Sobre mí | Carmen Ballester',
        'title.cv': 'CV | Carmen Ballester',
        'title.alumni': 'Alumni | Carmen Ballester',
        'title.contact': 'Contacto | Carmen Ballester',
        'nav.label': 'Principal',
        'stage.label': 'Explorar',
        'nav.home': 'Inicio',
        'nav.projects': 'Proyectos',
        'nav.cv': 'CV',
        'nav.about': 'Sobre mí',
        'nav.alumni': 'Alumni',
        'nav.contact': 'Contacto',
        'go.projects': 'proyectos',
        'go.about': 'sobre mí',
        'intro': 'Me dedico a la <mark>ingeniería robótica</mark> y hago el doctorado en <mark>actuadores y sensores blandos</mark> para terapias de rehabilitación. Sobre todo hardware y trabajo con las manos, con algún que otro desvío al software.',
        'note': 'Si no te lo pasas bien, ¡lo estás haciendo mal!',
        'wip': '¡En construcción!',
        'photo.enlarge': 'Ampliar foto',
        'photo.close': 'Cerrar',
        'projects.more': 'Ver más',
        'projects.less': 'Ver menos',
        'projects.photo': 'Foto · 3:4',
        'projects.photo.wide': 'Foto · 4:3',
        'projects.textiles.title': 'Sensores textiles wearables y seguimiento del movimiento',
        'projects.textiles.video': 'Vídeo · Fabricación, codo y contracción muscular',
        'projects.textiles.photo': 'Foto · Sensor en el codo y marcadores de captura de movimiento',
        'projects.textiles.photo.alt': 'Brazo con un sensor textil rosa sobre el codo y tres marcadores de captura de movimiento',
        'projects.textiles.patch': 'Foto · Sensor cosido en cinta de kinesiología',
        'projects.textiles.patch.alt': 'Parche de tela rosa con una costura en zigzag de hilo conductor y un conector en cada extremo',
        'projects.textiles.thread.alt': 'Vista macro de dos cabos retorcidos de hilo conductor metálico',
        'projects.textiles.thread': 'Foto · Hilo conductor al microscopio',
        'projects.textiles.hysteresis': 'Gráfica · Histéresis piezorresistiva (200\u00a0s)',
        'projects.textiles.hysteresis.alt': 'Gráfica de resistencia frente a deformación durante 200 segundos: los estiramientos repetidos dibujan bucles que se estabilizan con el tiempo',
        'projects.textiles.text': 'Dos o tres frases sobre sensores de deformación cosidos en la tela. Primero, qué miden y por qué se llevan puestos. Después, cómo siguen el movimiento del cuerpo.',
        'projects.results': '¿Buscas los resultados técnicos?',
        'projects.results.link': 'Todos los artículos están en CV →',
        'projects.modeling.title': 'Autosensado y control consciente de la incertidumbre',
        'projects.modeling.video': 'Vídeo · Hilo SMA autosensado',
        'projects.modeling.bounds': 'Gráfica · Límites de incertidumbre',
        'projects.modeling.limits': 'Gráfica · Límites físicos del sensor',
        'projects.modeling.text': 'Dos o tres frases sobre hilos SMA que miden su propio movimiento y controladores que saben cuánto fiarse de sí mismos. Primero, por qué es difícil. Después, qué aporta la incertidumbre.',
        'projects.muscles.title': 'Actuadores SMA bioinspirados',
        'projects.muscles.video': 'Vídeo · Banco de pruebas SMA',
        'projects.muscles.photo': 'Foto · Prototipo de bisagra',
        'projects.muscles.wire': 'Foto · Detalle del hilo SMA',
        'projects.muscles.hinge': 'Foto · Bisagra que cambia de forma',
        'projects.muscles.bench': 'Foto · Banco de pruebas de cerca',
        'projects.muscles.text': 'Dos o tres frases sobre actuadores hechos con hilos de aleación con memoria de forma (SMA) e inspirados en los músculos. Primero, el problema que resuelven. Después, qué toman de la biología.',
        'about.photo.2026': 'Polaroid de 2026: Carmen en el laboratorio con una herramienta eléctrica',
        'about.photo.2004': 'Polaroid de 2004: Carmen de pequeña, sonriendo, con un birrete dibujado encima',
        'cv.journey': 'Trayectoria',
        'cv.publications': 'Publicaciones',
        'cv.present': 'actualidad',
        'cv.uc3m': 'Universidad Carlos III de Madrid',
        'cv.phd': 'Doctoranda en Robótica · RoboticsLab',
        'cv.phd.text': 'Músculos artificiales autosensados, sensores wearables para propiocepción compartida y control no lineal para robótica blanda.',
        'cv.sketch.uc3m': 'Dibujo del edificio Sabatini de la Universidad Carlos III de Madrid',
        'cv.tudelft': 'Universidad Técnica de Delft',
        'cv.netherlands': 'Países Bajos',
        'cv.visiting': 'Estancia predoctoral',
        'cv.visiting.text': 'Materiales que cambian de forma para objetos multimórficos.',
        'cv.sketch.tudelft': 'Dibujo de un edificio de la Universidad Técnica de Delft',
        'cv.stay': 'Estancia de investigación',
        'cv.gifu': 'Universidad de Gifu',
        'cv.japan': 'Japón',
        'cv.gifu.grant': 'Ayuda para proyecto especial de investigación de corta duración',
        'cv.gifu.text': 'Desarrollo de una interfaz háptica de reconocimiento de escritura a mano para terapias de rehabilitación.',
        'cv.sketch.gifu': 'Dibujo de un edificio de la Universidad de Gifu',
        'cv.msc': 'Máster en Robótica y Automatización',
        'cv.grade.msc': '9,42/10',
        'cv.thesis.msc': 'Trabajo de fin de máster:',
        'cv.assistant': 'Ayudante de investigación',
        'cv.assistant.text': 'Caracterización y diseño de músculos artificiales flexibles con materiales inteligentes.',
        'cv.sketch.library': 'Dibujo de la biblioteca de la Universidad Carlos III de Madrid',
        'cv.ua': 'Universidad de Alicante',
        'cv.intern': 'Prácticas de investigación',
        'cv.intern.text': 'Desarrollo de un algoritmo de localización geométrica para robots móviles basado en visión y códigos QR.',
        'cv.sketch.eps': 'Dibujo del puente de la Escuela Politécnica Superior de la Universidad de Alicante',
        'cv.bsc': 'Grado en Ingeniería Robótica',
        'cv.grade.bsc': '8,41/10',
        'cv.thesis.bsc': 'Trabajo de fin de grado:',
        'cv.sketch.ua': 'Dibujo de la escultura de la mano de la Universidad de Alicante',
        'cv.fpu': 'Ayuda predoctoral FPU',
        'cv.fpu.org': 'Ministerio de Universidades',
        'cv.fpu.rate': '&lt;15% tasa de aceptación',
        'cv.scicomm': 'Programa nacional de formación en comunicación científica',
        'cv.scicomm.org': 'FECYT y CRUE',
        'cv.scicomm.text': 'Selección entre 30 doctorandos de todo el país',
        'cv.journals': 'Artículos en revistas',
        'cv.date.dec2026': 'dic 2026',
        'cv.date.feb2026': 'feb. 2026',
        'cv.date.nov2025': 'nov. 2025',
        'cv.date.jan2025': 'ene. 2025',
        'cv.date.jan2024': 'ene. 2024',
        'cv.date.apr2023': 'abr. 2023',
        'cv.conferences': 'Artículos en congresos',
        'cv.date.sep2026': 'sep 2026',
        'cv.conf.ja47': 'XLVII Jornadas de Automática',
        'cv.place.cordoba': 'Córdoba, España',
        'cv.date.aug2026': 'ago 2026',
        'cv.place.edmonton': 'Edmonton, Canadá',
        'cv.conf.cea': 'Simposios del Comité Español de Automática (RBVM2026)',
        'cv.place.bilbao': 'Bilbao, España',
        'cv.date.may2026': 'may. 2026',
        'cv.place.lausanne': 'Lausana, Suiza',
        'cv.date.apr2025': 'abr. 2025',
        'cv.conf.ja45': 'XLV Jornadas de Automática',
        'cv.place.malaga': 'Málaga, España',
        'cv.date.sep2024': 'sept. 2024',
        'cv.place.baiona': 'Baiona, España',
        'cv.date.jun2024': 'jun. 2024',
        'cv.conf.ja44': 'XLIV Jornadas de Automática',
        'cv.place.zaragoza': 'Zaragoza, España',
        'cv.date.sep2023': 'sept. 2023',
        'cv.date.jun2023': 'jun. 2023',
        'cv.and': 'y',
        'alumni.with': 'Codirigido con',
        'alumni.msc.jul2026': 'TFM · jul. 2026',
        'alumni.paper.rbvm': 'Artículo · RBVM2026',
        'alumni.bsc.jun2026': 'TFG · jun. 2026',
        'alumni.bsc.jun2025': 'TFG · jun. 2025',
        'alumni.paper.biorob': 'Artículo · IEEE BioRob 2026',
        'alumni.bsc.jun2024': 'TFG · jun. 2024',
        'alumni.bsc.sep2023': 'TFG · sept. 2023',
        'alumni.bsc.jun2023': 'TFG · jun. 2023',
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
