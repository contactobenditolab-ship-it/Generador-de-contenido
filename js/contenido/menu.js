// Menú propio del generador de contenido (Fase 3).
// Contenido es un módulo separado de Leads: su navegación solo lleva a
// Contenido, de vuelta a Leads/Campañas y a Bendito OS. No pinta el menú
// diario/gestión de leads (js/menu.js), que queda solo para index.html.
(function () {
  var ITEMS = [
    { v: 'contenido', texto: 'Contenido', href: '/' },
    { v: 'campanas', texto: 'Campañas', href: 'https://leads-bendito.vercel.app/#campanas' },
    { v: 'leads', texto: 'Volver a Leads', href: 'https://leads-bendito.vercel.app/#leads' },
    { v: 'bendito-os', texto: 'Bendito OS ↗', href: 'https://app.benditolab.com/dashboard' },
  ];

  function pintar(nav) {
    var activo = nav.getAttribute('data-activo') || 'contenido';
    nav.innerHTML = '<div class="navgrupo" role="group" aria-label="Contenido">' +
      '<span class="navgrupo-titulo" aria-hidden="true">Contenido</span>' +
      ITEMS.map(function (item) {
        var actual = item.v === activo ? ' aria-current="page"' : '';
        return '<a href="' + item.href + '"' + actual + '>' + item.texto + '</a>';
      }).join('') +
      '</div>';
  }

  document.querySelectorAll('nav[data-menu="contenido"]').forEach(pintar);
})();
