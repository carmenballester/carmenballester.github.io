// Click a photo to see it large. Loaded before controls.js, which translates the button labels.
const lightbox = document.querySelector('.lightbox');

if (lightbox?.showModal) {
    const figure = lightbox.querySelector('figure');
    const caption = lightbox.querySelector('figcaption');

    // A copy of the photo, uncropped; or, until it arrives, an empty frame of the same shape
    const enlarge = (screen) => {
        // A light and dark pair: the one that the theme shows
        const photos = [...screen.querySelectorAll('img')];
        const photo = photos.find((img) => getComputedStyle(img).display !== 'none') ?? photos[0];
        const large = document.createElement(photo ? 'img' : 'div');
        large.className = 'lightbox-media';
        if (photo) {
            large.src = photo.currentSrc || photo.src;
            large.alt = photo.alt;
            if (photo.matches('.for-light, .for-dark')) large.classList.add('drawing');
        } else {
            large.style.setProperty('--ratio', screen.clientWidth / screen.clientHeight);
            large.textContent = screen.querySelector('span')?.textContent ?? '';
        }
        figure.querySelector('.lightbox-media')?.remove();
        figure.prepend(large);
        caption.textContent = screen.closest('figure').querySelector('figcaption').textContent;
        lightbox.showModal();
    };

    document.querySelectorAll('.still .screen').forEach((screen, index) => {
        const description = screen.closest('figure').querySelector('figcaption');
        description.id ||= `still-${index + 1}`;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'zoom';
        button.setAttribute('aria-label', 'Enlarge photo');
        button.setAttribute('aria-describedby', description.id);
        button.dataset.i18nLabel = 'photo.enlarge';
        button.addEventListener('click', () => enlarge(screen));
        screen.append(button);
    });

    // Anywhere but the photo and its caption closes: the × and the dark around them. Esc is built in
    lightbox.addEventListener('click', (event) => {
        if (!event.target.closest('.lightbox-media, figcaption')) lightbox.close();
    });
}
