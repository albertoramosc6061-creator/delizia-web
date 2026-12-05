/* ═══════════════════════════════════════════════════════════
   DELIZIA — tema.js
   Aplica el tema guardado ANTES de pintar la página (para que no
   parpadee) y lo cambia con un círculo que se abre desde el botón.
═══════════════════════════════════════════════════════════ */
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem('dz_tema'); } catch (e) {}
  var oscuroSistema = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.tema = guardado || (oscuroSistema ? 'oscuro' : 'claro');
})();

function cambiarTema(boton) {
  var raiz = document.documentElement;
  var nuevo = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
  var aplicar = function () {
    raiz.dataset.tema = nuevo;
    try { localStorage.setItem('dz_tema', nuevo); } catch (e) {}
  };
  var reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Si el navegador no soporta la transición, cambia sin animación
  if (!document.startViewTransition || reducido || !boton) { aplicar(); return; }
  var r = boton.getBoundingClientRect();
  var x = r.left + r.width / 2, y = r.top + r.height / 2;
  var radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(aplicar).ready.then(function () {
    raiz.animate(
      { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radio + 'px at ' + x + 'px ' + y + 'px)'] },
      { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
}
