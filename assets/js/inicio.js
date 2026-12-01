/* ==========================================================================
   Ctrl+Me · Inicio (v3.0, U01)
   - La acción recomendada se adapta al progreso del Test guardado en este
     navegador: empezar, continuar o ver los resultados. Solo lee la clave
     del Test; no la modifica.
   - En inglés avisa de qué módulos solo están en español.
   ========================================================================== */
(function () {
  'use strict';

  var CLAVE_TEST = 'ctrlme.test-habitos.v1';

  function estadoTest() {
    try {
      var guardado = JSON.parse(window.localStorage.getItem(CLAVE_TEST));
      if (!guardado || !Array.isArray(guardado.respuestas)) {
        return 'nuevo';
      }
      if (guardado.pantalla === 'resultados') {
        return 'resultados';
      }
      return guardado.respuestas.some(function (r) { return r !== null; }) ? 'empezado' : 'nuevo';
    } catch (e) {
      return 'nuevo';
    }
  }

  var TEXTOS = {
    nuevo: { clave: 'inicio.recomendado.empezar', es: 'Empezar el test' },
    empezado: { clave: 'inicio.recomendado.continuar', es: 'Continuar el test' },
    resultados: { clave: 'inicio.recomendado.resultados', es: 'Ver mis resultados del test' }
  };

  var boton = document.getElementById('boton-recomendado');
  if (boton) {
    var t = TEXTOS[estadoTest()];
    // Se fija antes de que comun.js traduzca la página (DOMContentLoaded)
    boton.setAttribute('data-i18n', t.clave);
    boton.textContent = t.es;
  }

  function avisosIdioma() {
    var enIngles = window.CtrlMe && window.CtrlMe.idioma && window.CtrlMe.idioma() === 'en';
    Array.prototype.forEach.call(document.querySelectorAll('[data-solo-es]'), function (nota) {
      nota.hidden = !enIngles;
    });
  }

  document.addEventListener('DOMContentLoaded', avisosIdioma);
  document.addEventListener('ctrlme:idioma', avisosIdioma);
})();
