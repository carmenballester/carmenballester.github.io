// Closes the dropdown menu on Escape or when clicking outside it.
const menu = document.querySelector('.menu details');

document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menu.open = false;
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
    }
});
