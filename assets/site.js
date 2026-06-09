/* Mechanical UI — hide header on scroll down, show on scroll up. Solid, no glassy blur. */
(function () {
  var header = document.querySelector('header');
  if (!header) return;
  var last = window.scrollY || 0;
  var ticking = false;
  function update() {
    var y = window.scrollY || 0;
    if (y > last && y > 90) header.classList.add('mech-hide');
    else if (y < last) header.classList.remove('mech-hide');
    last = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
})();
