/* Floating "back to top" button, shown after the visitor scrolls down */
(function () {
  'use strict';
  var btn = document.getElementById('toTop');
  if (!btn) return;
  function toggle() { btn.classList.toggle('is-visible', window.scrollY > 600); }
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();
