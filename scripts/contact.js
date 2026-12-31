// Copy button next to the email (contact.html). Without it, the mailto: link still works.
const copyButton = document.querySelector('.copy');
const copiedNote = document.querySelector('.copied');
const address = document.querySelector('.address');
let copiedTimer;

copyButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(address.getAttribute('href').replace(/^mailto:/i, '').split('?')[0]);
    } catch {
        getSelection().selectAllChildren(address);  // not allowed: leave it selected, ready to copy by hand
        return;
    }
    copiedNote.textContent = translate('contact.copied', 'Copied!');
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copiedNote.textContent = ''; }, 2000);
});

// The tooltip follows the label, which controls.js translates
const titleCopyButton = () => { copyButton.title = copyButton.getAttribute('aria-label'); };
document.addEventListener('language', titleCopyButton);
titleCopyButton();

// Browsers only offer the clipboard on https and localhost
copyButton.hidden = !navigator.clipboard?.writeText;
