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
