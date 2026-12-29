// On phones the menu opens from a button; on wider screens it is always visible (see style.css).
const menu = document.querySelector('.menu');
const toggle = menu.querySelector('.toggle');
toggle.hidden = false;

function setOpen(open) {
    toggle.setAttribute('aria-expanded', open);
}

toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) setOpen(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
    }
});
