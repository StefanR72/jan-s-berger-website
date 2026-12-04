'use strict';

const bookData = {
  1: {
    title: 'Das Telefon am Strand',
    releaseDate: '2026-11-01',
    releaseLabel: '1. November 2026',
    sample: 'leseproben/telefon.html',
    amazon: 'https://amzn.eu/d/0iFCLvPs',
    subtitle: 'Band 1 der Hua-Hin-Trilogie',
    description: 'An einem Strand in Hua Hin wird ein Telefon gefunden. Was wie ein gewöhnlicher Fund beginnt, führt in eine Geschichte voller Rätsel, gefährlicher Geheimnisse und Entscheidungen, deren Folgen niemand abschätzen kann.'
  },
  2: {
    title: 'Nachtzug nach Bangkok',
    releaseDate: '2026-11-15',
    releaseLabel: 'Jetzt erhältlich',
    sample: 'leseproben/nachtzug.html',
    amazon: 'https://amzn.eu/d/00xBTkLs',
    subtitle: 'Band 2 der Hua-Hin-Trilogie',
    description: 'Die Spur führt weiter – bis in einen Nachtzug nach Bangkok. Dort wird die Reise zum gefährlichen Spiel, bei dem Vertrauen ein Risiko und die Wahrheit alles andere als sicher ist.'
  },
  3: {
    title: 'Das Haus hinter dem Wasser',
    releaseDate: '2026-12-01',
    releaseLabel: '1. Dezember 2026',
    sample: 'leseproben/wasser.html',
    amazon: 'https://amzn.eu/d/0jdN4kR9',
    subtitle: 'Band 3 · Finale der Hua-Hin-Trilogie',
    description: 'Im letzten Band der Trilogie laufen die Fäden zusammen. Alte Geheimnisse warten auf ihre Auflösung und die Vergangenheit holt jene ein, die glaubten, ihr entkommen zu sein.'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Menü öffnen');
}));

const bookDialog = document.querySelector('#book-dialog');
const coverDialog = document.querySelector('#cover-dialog');

document.querySelectorAll('[data-cover]').forEach(link => {
  link.addEventListener('click', event => {
    // Keep the image link available without JavaScript and for opening in a new tab.
    if (!coverDialog || typeof coverDialog.showModal !== 'function' ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const title = link.querySelector('strong').textContent;
    const image = document.querySelector('#cover-image');
    image.src = link.href;
    image.alt = `Buchcover: ${title} von Jan S. Berger`;
    document.querySelector('#cover-title').textContent = title;
    document.querySelector('#cover-original').href = link.href;
    coverDialog.showModal();
  });
});

document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    const book = bookData[button.dataset.book];
    if (!book || !bookDialog) return;
    document.querySelector('#dialog-title').textContent = book.title;
    document.querySelector('#dialog-kicker').textContent = book.subtitle;
    document.querySelector('#dialog-description').textContent = book.description;
    const release = document.querySelector('#dialog-release');
    release.dateTime = book.releaseDate;
    release.textContent = book.releaseLabel;
    document.querySelector('#dialog-sample').href = book.sample;
    const purchase = document.querySelector('#dialog-purchase');
    purchase.hidden = !book.amazon;
    if (book.amazon) purchase.href = book.amazon;
    else purchase.removeAttribute('href');
    bookDialog.showModal();
  });
});

document.querySelectorAll('.dialog-close').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog')?.close());
});
document.querySelectorAll('.dialog-action').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog')?.close());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
});

document.querySelector('#year').textContent = String(new Date().getFullYear());

// Close the compact navigation with Escape or when returning to the desktop layout.
function closeNavigation() {
  navigation?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Menü öffnen');
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation?.classList.contains('open')) { closeNavigation(); menuButton?.focus(); }
});
window.matchMedia('(min-width: 1101px)').addEventListener('change', closeNavigation);
