// Header menu: the hamburger button opens the drawer, which slides in from the
// left. The drawer is a native dialog, so the browser keeps focus inside it
// and sends focus back to the button when it closes.
(function () {
  var button = document.querySelector('.menu-button');
  var drawer = document.getElementById('site-menu');
  if (!button || !drawer || typeof drawer.showModal !== 'function') return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function open() {
    drawer.showModal();
    button.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    });
  }

  function close() {
    if (!drawer.open) return;
    drawer.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    if (reduce.matches) { drawer.close(); return; }
    setTimeout(function () { drawer.close(); }, 250);
  }

  button.addEventListener('click', open);
  drawer.querySelector('.drawer-close').addEventListener('click', close);
  // Escape: slide out instead of vanishing
  drawer.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  // A click on the dimmed page beside the drawer closes it
  drawer.addEventListener('click', function (e) { if (e.target === drawer) close(); });
})();

// Support, Privacy and Terms used to be one page each, with a part per app
// (privacy.html#repcharge). Each app now has its own page, so an old link
// goes straight to it, along with any section it pointed at.
(function () {
  var main = document.querySelector('main[data-moved]');
  var hash = location.hash.slice(1);
  if (!main || !hash) return;
  var apps = { repcharge: 'repcharge', rc: 'repcharge', holdtheflow: 'holdtheflow', htf: 'holdtheflow', ringlight: 'ringlight', rl: 'ringlight' };
  var app = apps[hash] || apps[hash.split('-')[0]];
  if (!app) return;
  location.replace(app + '-' + main.getAttribute('data-moved') + '.html' + (apps[hash] ? '' : '#' + hash));
})();
