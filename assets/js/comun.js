/* ==========================================================================
   Ctrl+Me · JavaScript común (base compartida, v3.0)
   Archivo compartido: coordinar con el grupo antes de modificarlo.
   - Ajusta la navegación inferior en móvil para que no oculte contenido
     y para que no se recorten sus etiquetas.
   - Expone utilidades reutilizables en window.CtrlMe.
   ========================================================================== */
(function () {
  'use strict';

  var raiz = document.documentElement;
  raiz.classList.add('js');

  var mediaPC = window.matchMedia('(min-width: 60em)');

  /* Comprueba si alguna etiqueta de la barra inferior no cabe. */
  function etiquetasRecortadas(nav) {
    var etiquetas = nav.querySelectorAll('.nav-principal__texto');
    for (var i = 0; i < etiquetas.length; i++) {
      var enlace = etiquetas[i].closest('.nav-principal__enlace');
      if (etiquetas[i].scrollWidth > enlace.clientWidth) {
        return true;
      }
    }
    return false;
  }

  function ajustarNavegacion() {
    var nav = document.querySelector('.nav-principal');
    if (!nav) {
      return;
    }

    if (mediaPC.matches) {
      raiz.classList.remove('nav-apilada');
      return;
    }

    // Se prueba primero la barra inferior; si no cabe, se apila.
    raiz.classList.remove('nav-apilada');
    if (etiquetasRecortadas(nav)) {
      raiz.classList.add('nav-apilada');
      return;
    }

    // Reserva el alto real de la barra para no tapar contenido ni foco.
    raiz.style.setProperty('--alto-nav-inferior', nav.offsetHeight + 'px');
  }

  var pendiente = null;
  function programarAjuste() {
    if (pendiente) {
      window.cancelAnimationFrame(pendiente);
    }
    pendiente = window.requestAnimationFrame(function () {
      pendiente = null;
      ajustarNavegacion();
    });
  }

  ajustarNavegacion();
  window.addEventListener('resize', programarAjuste);
  // v3.0: al cargar se ajusta también de forma síncrona. requestAnimationFrame
  // no se ejecuta en pestañas en segundo plano y la barra podía quedarse con
  // las medidas del texto normal aunque se hubiera elegido «Muy grande».
  window.addEventListener('load', function () { ajustarNavegacion(); programarAjuste(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(programarAjuste);
  }
  if (mediaPC.addEventListener) {
    mediaPC.addEventListener('change', programarAjuste);
  }

  /* ---------- Utilidades compartidas ---------- */

  /**
   * Normaliza un texto para comparar sin tener en cuenta
   * mayúsculas ni tildes: «Contraseña» → «contrasena».
   */
  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();
  }

  /**
   * Escribe un mensaje en una región role="status".
   * Se vacía antes para que se anuncie aunque el texto se repita.
   */
  function anunciar(region, mensaje) {
    if (!region) {
      return;
    }
    region.textContent = '';
    window.setTimeout(function () {
      region.textContent = mensaje;
    }, 50);
  }

  /* ==========================================================================
     Preferencias de la persona usuaria (v2.0, flexibilidad y accesibilidad)
     - Idioma: español o inglés. Solo se traducen las páginas que lo declaran
       con <html data-idiomas="es en">; en el resto se avisa de que la página
       solo está en español.
     - Tamaño del texto: normal, grande (125 %) o muy grande (150 %).
     - Tema: claro, oscuro o según el dispositivo.
     Las preferencias se guardan en este navegador (localStorage). Si no se
     puede guardar, se aplican solo mientras la página está abierta.
     ========================================================================== */

  var CLAVE_IDIOMA = 'ctrlme-idioma';
  var CLAVE_TEXTO = 'ctrlme-texto';
  var CLAVE_TEMA = 'ctrlme-tema';
  var VALORES = {
    idioma: ['es', 'en'],
    texto: ['normal', 'grande', 'muy-grande'],
    tema: ['claro', 'oscuro', 'sistema']
  };
  var CLAVES = { idioma: CLAVE_IDIOMA, texto: CLAVE_TEXTO, tema: CLAVE_TEMA };
  var memoria = {};

  function leerPreferencia(clave, porDefecto, validos) {
    var valor = null;
    try {
      valor = window.localStorage.getItem(clave);
    } catch (e) {
      valor = memoria[clave] || null;
    }
    return validos.indexOf(valor) !== -1 ? valor : porDefecto;
  }

  function guardarPreferencia(clave, valor) {
    memoria[clave] = valor;
    try {
      window.localStorage.setItem(clave, valor);
    } catch (e) {
      /* Sin almacenamiento: la preferencia dura mientras la página está abierta. */
    }
  }

  var paginaTraducible = (raiz.getAttribute('data-idiomas') || '').split(/\s+/).indexOf('en') !== -1;
  var prefs = {
    idioma: leerPreferencia(CLAVE_IDIOMA, 'es', VALORES.idioma),
    texto: leerPreferencia(CLAVE_TEXTO, 'normal', VALORES.texto),
    tema: leerPreferencia(CLAVE_TEMA, 'claro', VALORES.tema)
  };

  /* Idioma que muestra de verdad esta página */
  function idiomaPagina() {
    return paginaTraducible ? prefs.idioma : 'es';
  }

  function aplicarAspecto() {
    raiz.setAttribute('data-texto', prefs.texto);
    raiz.setAttribute('data-tema', prefs.tema);
    // El tamaño del texto cambia lo que ocupa la barra inferior
    ajustarNavegacion();
  }
  aplicarAspecto();

  /* ---------- Textos ---------- */
  /* Textos comunes (cabecera, navegación, pie, panel de preferencias e Inicio).
     El español es el texto original del HTML; aquí solo hace falta el inglés. */
  var TEXTOS_EN = {
    'comun.saltar': 'Skip to content',
    'comun.nav': 'Main',
    'comun.pie': 'Ctrl+Me · Prototype v3.0 · Human-Computer Interaction, group 7. Educational guidance content.',
    'nav.index.html': 'Home',
    'nav.test.html': 'Test',
    'nav.huella.html': 'Footprint',
    'nav.limpieza.html': 'Clean-up',
    'nav.aprender.html': 'Learn',
    'pref.boton': 'Preferences',
    'pref.idioma': 'Language',
    'pref.idioma.nota': 'This page is only available in Spanish. The language you choose applies to Home and Learn.',
    'pref.texto': 'Text size',
    'pref.texto.normal': 'Normal',
    'pref.texto.grande': 'Large',
    'pref.texto.muy-grande': 'Extra large',
    'pref.tema': 'Theme',
    'pref.tema.claro': 'Light',
    'pref.tema.oscuro': 'Dark',
    'pref.tema.sistema': 'Same as my device',
    'pref.ayuda': 'Changes apply straight away and are saved in this browser.',
    'pref.cerrar': 'Close preferences',

    'inicio.titulo': 'Home · Ctrl+Me',
    'inicio.meta': 'Ctrl+Me: an educational app to understand and look after your digital identity.',
    'inicio.h1': 'Know, protect and improve your digital identity',
    'inicio.intro': 'Ctrl+Me helps you understand what information you share on the Internet and what you can do to look after it.',
    'inicio.recomendado.ante': 'Recommended starting point',
    'inicio.recomendado.titulo': 'Take the digital habits test',
    'inicio.recomendado.texto': '10 questions, about 3–5 minutes. At the end you will see which habits you can improve and a guide for each tip. The test is only available in Spanish.',
    'inicio.recomendado.empezar': 'Start the test',
    'inicio.recomendado.continuar': 'Continue the test',
    'inicio.recomendado.resultados': 'See my test results',
    'inicio.aviso.titulo': 'An educational tool, no sign-up',
    'inicio.aviso.texto': 'Ctrl+Me does not access your accounts or search for data about you, and it will never ask for your passwords. What you type is saved only in this browser.',
    'inicio.h2': 'Or choose any module',
    'inicio.orden': 'You can use them in any order. The Learn guides do not require taking the test.',
    'inicio.disponible': 'Available',
    'inicio.solo-es': 'Only available in Spanish',
    'inicio.test.texto': '10 questions about your digital habits and tips based on your answers.',
    'inicio.test.ir': 'Go to Test',
    'inicio.huella.titulo': 'Footprint',
    'inicio.huella.texto': 'Organise into categories the information you decide to record. It does not search for data on the Internet.',
    'inicio.huella.ir': 'Go to Footprint',
    'inicio.limpieza.titulo': 'Clean-up',
    'inicio.limpieza.texto': 'Steps for reviewing unused accounts, old posts and privacy. You make the changes yourself in each service.',
    'inicio.limpieza.ir': 'Go to Clean-up',
    'inicio.aprender.titulo': 'Learn',
    'inicio.aprender.texto': 'Short guides with examples about privacy, accounts, artificial intelligence and impersonation.',
    'inicio.aprender.ir': 'Go to Learn'
  };

  function registrarTextos(textosEn) {
    for (var clave in textosEn) {
      if (Object.prototype.hasOwnProperty.call(textosEn, clave)) {
        TEXTOS_EN[clave] = textosEn[clave];
      }
    }
  }

  /* Devuelve el texto de una clave en el idioma de la página.
     Si no hay traducción, devuelve el texto español indicado. */
  function texto(clave, espanol) {
    if (idiomaPagina() === 'en' && Object.prototype.hasOwnProperty.call(TEXTOS_EN, clave)) {
      return TEXTOS_EN[clave];
    }
    return espanol;
  }

  function traduccion(clave) {
    return idiomaPagina() === 'en' && Object.prototype.hasOwnProperty.call(TEXTOS_EN, clave) ? TEXTOS_EN[clave] : null;
  }

  /* Traduce los elementos marcados con data-i18n (texto) y
     data-i18n-attr="atributo:clave;atributo:clave" (atributos).
     Guarda el texto original para poder volver al español sin recargar. */
  function traducirElementos(contenedor) {
    var base = contenedor || document;
    Array.prototype.forEach.call(base.querySelectorAll('[data-i18n]'), function (el) {
      if (!el.hasAttribute('data-i18n-original')) {
        el.setAttribute('data-i18n-original', el.textContent);
      }
      var t = traduccion(el.getAttribute('data-i18n'));
      el.textContent = t !== null ? t : el.getAttribute('data-i18n-original');
    });

    Array.prototype.forEach.call(base.querySelectorAll('[data-i18n-attr]'), function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (par) {
        var partes = par.split(':');
        var atributo = partes[0].trim();
        var guardado = 'data-i18n-original-' + atributo;
        if (!el.hasAttribute(guardado)) {
          el.setAttribute(guardado, el.getAttribute(atributo) || '');
        }
        var t = traduccion((partes[1] || '').trim());
        el.setAttribute(atributo, t !== null ? t : el.getAttribute(guardado));
      });
    });
  }

  /* Marca los textos comunes, que están copiados en las 5 páginas,
     sin tener que editar el HTML de cada módulo. */
  function marcarTextosComunes() {
    var saltar = document.querySelector('.saltar');
    if (saltar) {
      saltar.setAttribute('data-i18n', 'comun.saltar');
    }
    var nav = document.querySelector('.nav-principal');
    if (nav) {
      nav.setAttribute('data-i18n-attr', 'aria-label:comun.nav');
      Array.prototype.forEach.call(nav.querySelectorAll('.nav-principal__enlace'), function (enlace) {
        var etiqueta = enlace.querySelector('.nav-principal__texto');
        if (etiqueta) {
          etiqueta.setAttribute('data-i18n', 'nav.' + enlace.getAttribute('href'));
        }
      });
    }
    var pie = document.querySelector('.pie p');
    if (pie) {
      pie.setAttribute('data-i18n', 'comun.pie');
    }
  }

  function aplicarIdioma() {
    if (paginaTraducible) {
      raiz.setAttribute('lang', idiomaPagina());
    }
    traducirElementos(document);
  }

  /* ---------- Panel de preferencias ---------- */
  var ICONO_PREFERENCIAS = '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 6h9"/><path d="M19 6h1"/><circle cx="16" cy="6" r="2.5"/><path d="M4 12h2"/><path d="M12 12h8"/><circle cx="9" cy="12" r="2.5"/><path d="M4 18h11"/><circle cx="18" cy="18" r="2.5"/></svg>';

  function grupoOpciones(nombre, claveLeyenda, leyenda, opciones, nota) {
    var html = '<fieldset class="preferencias__grupo">' +
      '<legend class="campo__etiqueta"><span data-i18n="' + claveLeyenda + '">' + leyenda + '</span></legend>' +
      '<div class="preferencias__opciones">';
    opciones.forEach(function (op) {
      var id = 'pref-' + nombre + '-' + op.valor;
      html += '<div class="preferencias__opcion">' +
        '<input type="radio" id="' + id + '" name="pref-' + nombre + '" value="' + op.valor + '"' +
        (prefs[nombre] === op.valor ? ' checked' : '') + '>' +
        '<label for="' + id + '"' + (op.lang ? ' lang="' + op.lang + '"' : '') + '>' +
        (op.clave ? '<span data-i18n="' + op.clave + '">' + op.texto + '</span>' : op.texto) +
        '</label></div>';
    });
    html += '</div>' + (nota || '') + '</fieldset>';
    return html;
  }

  function crearPanel() {
    var cabecera = document.querySelector('.cabecera');
    var marca = cabecera && cabecera.querySelector('.cabecera__marca');
    if (!marca) {
      return;
    }

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.id = 'boton-preferencias';
    boton.className = 'boton boton--secundario preferencias__boton';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', 'panel-preferencias');
    boton.innerHTML = ICONO_PREFERENCIAS + '<span data-i18n="pref.boton">Preferencias</span>';

    var panel = document.createElement('div');
    panel.id = 'panel-preferencias';
    panel.className = 'preferencias__panel';
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-labelledby', 'boton-preferencias');
    panel.hidden = true;

    var notaIdioma = paginaTraducible ? '' :
      '<p class="preferencias__nota"><span data-i18n="pref.idioma.nota">Esta página solo está disponible en español. El idioma elegido se aplica en Inicio y Aprender.</span></p>';

    panel.innerHTML =
      grupoOpciones('idioma', 'pref.idioma', 'Idioma', [
        { valor: 'es', texto: 'Español', lang: 'es' },
        { valor: 'en', texto: 'English', lang: 'en' }
      ], notaIdioma) +
      grupoOpciones('texto', 'pref.texto', 'Tamaño del texto', [
        { valor: 'normal', texto: 'Normal', clave: 'pref.texto.normal' },
        { valor: 'grande', texto: 'Grande', clave: 'pref.texto.grande' },
        { valor: 'muy-grande', texto: 'Muy grande', clave: 'pref.texto.muy-grande' }
      ]) +
      grupoOpciones('tema', 'pref.tema', 'Tema', [
        { valor: 'claro', texto: 'Claro', clave: 'pref.tema.claro' },
        { valor: 'oscuro', texto: 'Oscuro', clave: 'pref.tema.oscuro' },
        { valor: 'sistema', texto: 'Según el dispositivo', clave: 'pref.tema.sistema' }
      ]) +
      '<p class="preferencias__ayuda"><span data-i18n="pref.ayuda">Los cambios se aplican al momento y se guardan en este navegador.</span></p>' +
      '<button type="button" class="boton boton--secundario preferencias__cerrar"><span data-i18n="pref.cerrar">Cerrar preferencias</span></button>';

    marca.insertAdjacentElement('afterend', boton);
    boton.insertAdjacentElement('afterend', panel);

    function abrir(abierto, devolverFoco) {
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      panel.hidden = !abierto;
      if (!abierto && devolverFoco) {
        boton.focus();
      }
      programarAjuste();
    }

    boton.addEventListener('click', function () {
      abrir(boton.getAttribute('aria-expanded') !== 'true', false);
    });

    panel.querySelector('.preferencias__cerrar').addEventListener('click', function () {
      abrir(false, true);
    });

    panel.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape') {
        abrir(false, true);
      }
    });

    panel.addEventListener('change', function (evento) {
      var nombre = (evento.target.name || '').replace('pref-', '');
      if (!Object.prototype.hasOwnProperty.call(VALORES, nombre)) {
        return;
      }
      prefs[nombre] = evento.target.value;
      guardarPreferencia(CLAVES[nombre], evento.target.value);

      if (nombre === 'idioma') {
        aplicarIdioma();
        // Cada módulo traducible vuelve a pintar su contenido dinámico
        document.dispatchEvent(new CustomEvent('ctrlme:idioma', { detail: { idioma: idiomaPagina() } }));
      } else {
        aplicarAspecto();
      }
      ajustarNavegacion();
      programarAjuste();
    });
  }

  marcarTextosComunes();
  crearPanel();
  // Se espera a que los scripts de cada página registren sus textos
  document.addEventListener('DOMContentLoaded', function () {
    aplicarIdioma();
    ajustarNavegacion();
    programarAjuste();
    // Activa las transiciones cuando ya se han pintado el tema y el idioma
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        raiz.classList.add('listo');
      });
    });
  });

  window.CtrlMe = {
    normalizarTexto: normalizarTexto,
    anunciar: anunciar,
    ajustarNavegacion: ajustarNavegacion,
    idioma: idiomaPagina,
    texto: texto,
    registrarTextos: registrarTextos,
    traducirElementos: traducirElementos
  };
})();
