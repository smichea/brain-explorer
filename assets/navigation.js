const dialog = document.querySelector('dialog');
const sheet = document.querySelector('#sheet');
const entries = document.querySelector('#fiches');
const expand = document.querySelector('#expand');
let opener;

function showLocation() {
  const entry = document.getElementById(location.hash.slice(1));
  if (!entry?.matches('.entry, .part-entry, .unit-entry, .route-entry')) {
    if (dialog.open) dialog.close();
    return;
  }
  const article = entry.cloneNode(true);
  article.removeAttribute('id');
  const title = article.querySelector('h2');
  title.id = 'sheet-title';
  sheet.replaceChildren(article);
  const links = [...document.querySelectorAll(`main a[href="#${entry.id}"]`)];
  opener = links.find(a => a.checkVisibility()) || (entry.dataset.domain
    ? document.querySelector(`.node[href="#${entry.dataset.domain}"]`) : links[0]);
  if (!dialog.open) {
    dialog.showModal();
  }
  const molecule = article.querySelector('canvas[data-model]');
  if (molecule) mountMolecule(molecule);
  dialog.scrollTop = 0;
  title.focus({ preventScroll: true });
}

entries.hidden = true;
expand.closest('label').hidden = false;
expand.addEventListener('change', () => {
  for (const list of document.querySelectorAll('.leaves')) list.hidden = !expand.checked;
});
function closeEntry() {
  history.replaceState(null, '', opener?.closest('.part-row') ? '#cerveau-3d' : opener?.closest('#programme') ? '#programme' : '#carte');
  dialog.close();
  opener?.focus();
}
dialog.querySelector('.close').addEventListener('click', closeEntry);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeEntry();
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) closeEntry();
});
window.addEventListener('hashchange', showLocation);
showLocation();

// Load the 3D bundle only when the anatomy workspace approaches the viewport.
function loadBrain() {
  const script = document.createElement('script');
  script.src = './assets/brain.js';
  script.onerror = () => {
    document.getElementById('brain-status').textContent = document.documentElement.lang === 'en'
      ? 'Could not load the model. Open the structures in the list.' : 'Modèle indisponible. Ouvrez les structures dans la liste.';
  };
  document.head.append(script);
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(items => {
    if (items.some(item => item.isIntersecting)) { observer.disconnect(); loadBrain(); }
  }, { rootMargin: '240px' });
  observer.observe(document.getElementById('cerveau-3d'));
} else loadBrain();
