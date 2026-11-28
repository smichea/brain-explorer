const dialog = document.querySelector('dialog');
const sheet = document.querySelector('#sheet');
const entries = document.querySelector('#fiches');
const expand = document.querySelector('#expand');
let opener;

function showLocation() {
  const entry = document.getElementById(location.hash.slice(1));
  if (!entry?.classList.contains('entry')) {
    if (dialog.open) dialog.close();
    return;
  }
  const article = entry.cloneNode(true);
  article.removeAttribute('id');
  const title = article.querySelector('h2');
  title.id = 'sheet-title';
  sheet.replaceChildren(article);
  if (!dialog.open) {
    opener = document.querySelector(`.node[href="#${entry.id}"]`);
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  title.focus({ preventScroll: true });
}

entries.hidden = true;
expand.closest('label').hidden = false;
expand.addEventListener('change', () => {
  for (const list of document.querySelectorAll('.leaves')) list.hidden = !expand.checked;
});
function closeEntry() {
  history.replaceState(null, '', '#carte');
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
