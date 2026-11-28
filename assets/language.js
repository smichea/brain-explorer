// Keep the same domain anchor when switching languages, including from an open entry.
(() => {
  const lang = document.documentElement.lang;
  const key = 'brain-explorer.language';
  try {
    if (lang === 'fr' && !new URLSearchParams(location.search).has('lang') && localStorage.getItem(key) === 'en') {
      location.replace('en.html' + location.hash);
    } else {
      localStorage.setItem(key, lang);
    }
  } catch { /* Language links also work when browser storage is unavailable. */ }
  function updateLinks() {
    for (const a of document.querySelectorAll('a.language')) {
      a.hash = location.hash;
    }
  }
  document.addEventListener('click', event => {
    if (event.target.closest('a.language')) updateLinks();
  });
  document.addEventListener('DOMContentLoaded', updateLinks);
  window.addEventListener('hashchange', updateLinks);
})();
