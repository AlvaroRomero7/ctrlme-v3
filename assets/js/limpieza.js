/* ==========================================================================
   Ctrl+Me · Módulo Limpieza
   Recomendaciones locales, sin cuentas, perfiles ni almacenamiento.
   ========================================================================== */
(function () {
  'use strict';

  var TEMAS = {
    cuentas: 'Cuentas antiguas',
    privacidad: 'Privacidad',
    publicaciones: 'Publicaciones',
    datos: 'Datos asociados a una cuenta',
    herramientas: 'Actividad y herramientas'
  };

  var RECOMENDACIONES = [
    {
      id: 'cuentas',
      tema: 'cuentas',
      tituloLista: 'Cuentas antiguas',
      enlaceInstrucciones: 'Ver instrucciones para revisar cuentas antiguas',
      titulo: 'Revisa las cuentas que ya no utilizas',
      situacion: 'Conservo cuentas antiguas',
      descripcion: 'Revisa las cuentas que ya no utilizas y decide si quieres conservarlas o cerrarlas.',
      accion: 'Decide si quieres cerrar una cuenta antigua.',
      motivo: 'El cierre puede afectar archivos, compras, suscripciones o el acceso a otros servicios. Comprueba las consecuencias que describe el servicio.',
      prioridad: 'Antes de confirmar el cierre, revisa lo que depende de esa cuenta.',
      tipo: 'Cierre de cuenta',
      // A07 (v3.0): fases del resumen visual: [nombre, pasos, ocurre en el servicio]
      fases: [['Infórmate', [1, 2, 3], false], ['Actúa en el servicio', [4], true], ['Comprueba', [5], true]],
      pasos: [
        'Anota para ti qué servicios quizá ya no utilizas. No introduzcas nombres de cuenta ni contraseñas en Ctrl+Me.',
        'Comprueba si esa cuenta sirve para entrar en otros servicios, recibir avisos o recuperar accesos.',
        'Revisa en la ayuda oficial qué se conserva y qué podrías perder. Guarda por tu cuenta los datos que quieras conservar.',
        'Si decides cerrarla, sigue el proceso oficial del servicio. La acción se realiza allí, fuera de Ctrl+Me.',
        'Lee la confirmación del servicio para saber si el cierre es inmediato, tiene un periodo de espera o permite volver atrás.'
      ],
      ejemplo: 'Una persona ficticia encuentra una cuenta antigua que utilizaba para guardar fotografías y para entrar en otro servicio. Antes de cerrarla, comprueba si necesita guardar algo y cambia el método de acceso del otro servicio.',
      diagrama: [
        ['Cuenta antigua', 'Comprueba qué depende de ella'],
        ['Revisa consecuencias', 'Consulta la ayuda oficial'],
        ['Decide en el servicio', 'Tú confirmas o conservas la cuenta']
      ],
      pie: 'Ejemplo ficticio: revisar dependencias y consecuencias antes de cerrar una cuenta.',
      ayuda: [
        {
          texto: 'Ayuda de Google: eliminar una cuenta de Google',
          url: 'https://support.google.com/accounts/answer/32046?hl=es'
        },
        {
          texto: 'Centro de ayuda de X: desactivar una cuenta',
          url: 'https://help.x.com/es/managing-your-account/how-to-deactivate-x-account'
        }
      ]
    },
    {
      id: 'privacidad',
      tema: 'privacidad',
      tituloLista: 'Privacidad',
      enlaceInstrucciones: 'Ver instrucciones para revisar tu privacidad',
      titulo: 'Comprueba quién puede ver tus publicaciones',
      situacion: 'Quiero revisar quién ve mis publicaciones',
      descripcion: 'Comprueba quién puede ver tu perfil y tus publicaciones.',
      accion: 'Comprueba la audiencia de tu perfil y de tus publicaciones.',
      motivo: 'Un perfil, una publicación y una etiqueta pueden tener opciones distintas. Revisarlas ayuda a decidir qué quieres compartir y con quién.',
      prioridad: 'En tu próxima revisión de privacidad o antes de publicar algo nuevo.',
      tipo: 'Cambio de privacidad',
      // A07 (v3.0): fases del resumen visual: [nombre, pasos, ocurre en el servicio]
      fases: [['Infórmate', [1, 2], true], ['Elige y guarda', [3, 4], true], ['Revisa lo antiguo', [5], true]],
      pasos: [
        'Elige un servicio y abre su sección oficial de privacidad o seguridad.',
        'Busca la información sobre visibilidad del perfil, audiencia de publicaciones, etiquetas y ubicación.',
        'Lee qué cambia cada opción y elige la que encaje con lo que quieres compartir.',
        'Guarda el cambio en el servicio y comprueba su confirmación. Los nombres y la ubicación de los controles pueden cambiar.',
        'Revisa por separado publicaciones antiguas si quieres cambiar su audiencia o retirarlas.'
      ],
      ejemplo: 'En un ejemplo ficticio, una persona revisa una publicación sobre una actividad local y se da cuenta de que la audiencia elegida es más amplia de lo que esperaba. Consulta la ayuda del servicio y cambia la opción allí.',
      diagrama: [
        ['Publicación ficticia', 'Una actividad local'],
        ['Revisa la audiencia', 'Comprueba quién puede verla'],
        ['Elige en el servicio', 'Aplica la opción que prefieras']
      ],
      pie: 'Ejemplo ficticio: revisar la audiencia de una publicación antes de compartirla.',
      ayuda: [
        {
          texto: 'Ayuda de Google: controles de privacidad',
          url: 'https://support.google.com/policies/answer/9581826?hl=es'
        },
        {
          texto: 'Centro de ayuda de X: controlar la experiencia y la visibilidad',
          url: 'https://help.x.com/es/safety-and-security/control-your-x-experience'
        }
      ]
    },
    {
      id: 'publicaciones',
      tema: 'publicaciones',
      tituloLista: 'Publicaciones',
      enlaceInstrucciones: 'Ver instrucciones para revisar y retirar publicaciones',
      titulo: 'Retira publicaciones que ya no quieras mantener',
      situacion: 'Tengo publicaciones antiguas que revisar',
      descripcion: 'Revisa qué publicaciones quieres conservar y cuáles retirar.',
      accion: 'Decide si quieres retirar una publicación específica.',
      motivo: 'Retirar una publicación no es lo mismo que cerrar la cuenta ni garantiza que desaparezcan las copias que otras personas hayan hecho.',
      prioridad: 'Cuando identifiques una publicación concreta que quieres retirar.',
      tipo: 'Retirada de una publicación',
      // A07 (v3.0): fases del resumen visual: [nombre, pasos, ocurre en el servicio]
      fases: [['Infórmate', [1, 2], true], ['Actúa en el servicio', [3], true], ['Comprueba', [4], true]],
      pasos: [
        'Localiza la publicación desde tu propia cuenta y confirma que es tuya.',
        'Lee en la ayuda oficial qué ocurre al retirarla y si existen límites, copias o republicaciones.',
        'Si estás de acuerdo, utiliza las opciones del servicio para retirar solo ese contenido.',
        'Comprueba después el resultado en el servicio. Es posible que copias externas o capturas no dependan de esa acción.',
        'Si el contenido pertenece a otra persona, consulta las opciones oficiales de denuncia o ayuda; no intentes acceder a su cuenta.'
      ],
      ejemplo: 'Una cuenta ficticia conserva una publicación antigua de una feria escolar. Su titular la localiza, revisa la ayuda del servicio y decide retirarla sin cerrar la cuenta.',
      diagrama: [
        ['Contenido propio', 'Identifica una publicación'],
        ['Consulta el alcance', 'Lee qué se retira y qué no'],
        ['Actúa en el servicio', 'Retira solo si así lo decides']
      ],
      pie: 'Ejemplo ficticio: retirar una publicación concreta sin cerrar la cuenta.',
      ayuda: [
        {
          texto: 'Centro de ayuda de X: eliminar una publicación',
          url: 'https://help.x.com/es/using-x/delete-posts'
        },
        {
          texto: 'Centro de Ayuda de privacidad de Google: retirar información de un producto',
          url: 'https://support.google.com/policies/answer/9581826?hl=es'
        }
      ]
    },
    {
      id: 'datos',
      tema: 'datos',
      tituloLista: 'Datos y solicitudes',
      enlaceInstrucciones: 'Ver instrucciones para consultar o eliminar datos',
      titulo: 'Consulta cómo solicitar la eliminación de datos',
      situacion: 'Quiero saber qué datos conserva un servicio',
      descripcion: 'Consulta qué datos conserva un servicio y cómo pedir que los revise o elimine.',
      accion: 'Consulta al servicio qué datos conserva y qué opciones de eliminación ofrece.',
      motivo: 'Solicitar la eliminación de datos asociados no equivale necesariamente a cerrar una cuenta ni a retirar cada publicación. El alcance depende del servicio.',
      prioridad: 'Después de identificar qué servicio y qué tipo de información quieres revisar.',
      tipo: 'Solicitud de eliminación de datos',
      // A07 (v3.0): fases del resumen visual: [nombre, pasos, ocurre en el servicio]
      fases: [['Infórmate', [1, 2], true], ['Prepara tu solicitud', [3, 4], false], ['Envíala al servicio', [5], true]],
      pasos: [
        'Consulta la política de privacidad o el centro de privacidad oficial del servicio.',
        'Busca las opciones para ver, descargar o solicitar la eliminación de información.',
        'Delimita para ti el servicio y el tipo de datos sobre los que quieres preguntar; no los escribas en Ctrl+Me.',
        'Lee qué información pide el servicio y cómo explica su proceso antes de enviar nada.',
        'Si decides enviar una solicitud, hazlo directamente al servicio y conserva su respuesta para saber el alcance y el estado.'
      ],
      ejemplo: 'Una persona ficticia quiere revisar la actividad asociada a una cuenta que mantiene abierta. Consulta el centro de privacidad y pregunta por esa actividad, sin pedir el cierre de la cuenta.',
      diagrama: [
        ['Cuenta abierta', 'La persona decide conservarla'],
        ['Consulta los datos', 'Revisa opciones oficiales'],
        ['Solicitud al servicio', 'El servicio explica el proceso']
      ],
      pie: 'Ejemplo ficticio: consultar o solicitar la eliminación de datos sin cerrar la cuenta.',
      ayuda: [
        {
          texto: 'Centro de Ayuda de privacidad de Google: revisar, descargar o eliminar datos',
          url: 'https://support.google.com/policies/answer/9581826?hl=es'
        },
        {
          texto: 'Centro de privacidad de X',
          url: 'https://privacy.x.com/en'
        }
      ]
    },
    {
      id: 'herramientas',
      tema: 'herramientas',
      tituloLista: 'Herramientas útiles',
      enlaceInstrucciones: 'Ver instrucciones para revisar actividad y aplicaciones conectadas',
      titulo: 'Revisa la actividad y las aplicaciones conectadas',
      situacion: 'Quiero revisar actividad o aplicaciones conectadas',
      descripcion: 'Revisa la actividad guardada y las aplicaciones conectadas en cada servicio.',
      accion: 'Elige una herramienta oficial para revisar actividad o accesos de aplicaciones.',
      motivo: 'Un historial de actividad y una cuenta completa son cosas distintas. Revisar cada herramienta ayuda a entender qué acción vas a realizar.',
      prioridad: 'Al revisar una cuenta o cuando quieras ordenar su actividad.',
      tipo: 'Revisión de actividad y accesos',
      // A07 (v3.0): fases del resumen visual: [nombre, pasos, ocurre en el servicio]
      fases: [['Infórmate', [1, 2, 3], true], ['Comprueba el alcance', [4], true], ['Actúa en el servicio', [5], true]],
      pasos: [
        'Abre la ayuda oficial del servicio y localiza sus herramientas de datos, historial o aplicaciones conectadas.',
        'Comprueba a qué cuenta, producto o dispositivo se refiere cada herramienta.',
        'Revisa las opciones disponibles: ver, descargar, limitar, revocar acceso o borrar actividad.',
        'Antes de confirmar, comprueba el alcance y si el cambio afecta solo al historial, a una conexión o a la cuenta.',
        'Haz los cambios únicamente en el servicio. Ctrl+Me no recibe ni guarda el historial de tu actividad.'
      ],
      ejemplo: 'En un ejemplo ficticio, una persona revisa una aplicación que conectó hace tiempo. Consulta la ayuda, comprueba el acceso y decide revocarlo en el servicio, sin borrar su cuenta.',
      diagrama: [
        ['Actividad o acceso', 'Identifica qué quieres revisar'],
        ['Herramienta oficial', 'Comprueba el alcance'],
        ['Cambio en el servicio', 'Tú eliges si lo aplicas']
      ],
      pie: 'Ejemplo ficticio: revisar una conexión sin confundirla con el cierre de una cuenta.',
      ayuda: [
        {
          texto: 'Ayuda de Google: eliminar actividad',
          url: 'https://support.google.com/accounts/answer/465?hl=es'
        },
        {
          texto: 'Centro de ayuda de X: acceder a los datos de la cuenta',
          url: 'https://help.x.com/es/managing-your-account/accessing-your-x-data'
        }
      ]
    }
  ];

  var normalizar = window.CtrlMe
    ? window.CtrlMe.normalizarTexto
    : function (texto) {
        return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      };
  var anunciar = window.CtrlMe
    ? window.CtrlMe.anunciar
    : function (region, mensaje) { if (region) region.textContent = mensaje; };

  var ruta = window.location.pathname;
  var vistaListado = document.getElementById('vista-listado');
  var vistaDetalle = document.getElementById('vista-detalle');
  var formulario = document.getElementById('form-busqueda');
  var campoBusqueda = document.getElementById('campo-busqueda');
  var botonesSituacion = Array.prototype.slice.call(document.querySelectorAll('.filtro-limpieza'));
  var botonRestablecer = document.getElementById('boton-restablecer');
  var tituloResultados = document.getElementById('titulo-resultados');
  var estadoResultados = document.getElementById('estado-resultados');
  var lista = document.getElementById('lista-recomendaciones');
  var sinResultados = document.getElementById('sin-resultados');
  var botonMostrarTodas = document.getElementById('boton-mostrar-todas');
  var avisoNoEncontrada = document.getElementById('aviso-recomendacion-no-encontrada');
  var estado = { q: '', situaciones: [] };

  function escaparHTML(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buscarRecomendacion(id) {
    return RECOMENDACIONES.find(function (recomendacion) { return recomendacion.id === id; }) || null;
  }

  function situacionesValidas(situaciones) {
    return Array.isArray(situaciones)
      ? situaciones.filter(function (situacion, indice, todas) {
          return TEMAS[situacion] && todas.indexOf(situacion) === indice;
        })
      : [];
  }

  /* v3.0: la búsqueda y las situaciones también viajan en la dirección
     (?q=...&sit=a,b). Así se conservan al volver al listado aunque se
     recargue la página o se abra el enlace de una guía en otra pestaña. */
  function parametros(id) {
    var params = new URLSearchParams();
    if (id) { params.set('guia', id); }
    if (estado.q) { params.set('q', estado.q); }
    if (estado.situaciones.length) { params.set('sit', estado.situaciones.join(',')); }
    var cadena = params.toString();
    return ruta + (cadena ? '?' + cadena : '');
  }

  function urlListado() {
    return parametros('');
  }

  function urlDetalle(id) {
    return parametros(id);
  }

  function leerURL() {
    var params = new URLSearchParams(window.location.search);
    return {
      guia: params.get('guia') || '',
      q: (params.get('q') || '').trim().slice(0, 100),
      situaciones: situacionesValidas((params.get('sit') || '').split(',').filter(Boolean))
    };
  }

  function leerGuiaDeURL() {
    return leerURL().guia;
  }

  function tarjetaHTML(recomendacion) {
    return '' +
      '<li>' +
        '<article class="tarjeta tarjeta-limpieza">' +
          '<h3 class="tarjeta-limpieza__titulo">' + escaparHTML(recomendacion.tituloLista) + '</h3>' +
          '<p>' + escaparHTML(recomendacion.descripcion) + '</p>' +
          '<a class="boton boton--secundario tarjeta-limpieza__enlace" href="' + escaparHTML(urlDetalle(recomendacion.id)) + '" data-guia="' + escaparHTML(recomendacion.id) + '">' + escaparHTML(recomendacion.enlaceInstrucciones) + '</a>' +
        '</article>' +
      '</li>';
  }

  function recomendacionesFiltradas() {
    var palabras = normalizar(estado.q).split(/\s+/).filter(Boolean);
    return RECOMENDACIONES.filter(function (recomendacion) {
      if (estado.situaciones.length && estado.situaciones.indexOf(recomendacion.tema) === -1) {
        return false;
      }
      var texto = normalizar(recomendacion.tituloLista + ' ' + recomendacion.titulo + ' ' + recomendacion.descripcion + ' ' + TEMAS[recomendacion.tema] + ' ' + recomendacion.accion);
      return palabras.every(function (palabra) { return texto.indexOf(palabra) !== -1; });
    });
  }

  function mensajeResultados(numero) {
    var tieneCriterios = Boolean(estado.q || estado.situaciones.length);
    if (!tieneCriterios) {
      return 'Se muestran las ' + numero + ' recomendaciones generales disponibles.';
    }
    if (numero === 0) {
      return 'No se ha encontrado ninguna recomendación con la búsqueda y las situaciones elegidas.';
    }
    return (numero === 1 ? 'Se muestra 1 de ' : 'Se muestran ' + numero + ' de ') + RECOMENDACIONES.length + ' recomendaciones según la búsqueda y las situaciones elegidas.';
  }

  function estadoListado(foco) {
    return {
      vista: 'listado',
      q: estado.q,
      situaciones: estado.situaciones.slice(),
      foco: foco || ''
    };
  }

  function actualizarControles() {
    campoBusqueda.value = estado.q;
    botonesSituacion.forEach(function (boton) {
      var situacion = boton.getAttribute('data-situacion');
      var seleccionado = situacion === 'todos'
        ? estado.situaciones.length === 0
        : estado.situaciones.indexOf(situacion) !== -1;
      boton.setAttribute('aria-pressed', seleccionado ? 'true' : 'false');
    });
  }

  function pintarListado(anunciarCambio, idEnfocar) {
    var resultados = recomendacionesFiltradas();
    lista.innerHTML = resultados.map(tarjetaHTML).join('');
    lista.hidden = resultados.length === 0;
    sinResultados.hidden = resultados.length !== 0;
    actualizarControles();
    var mensaje = mensajeResultados(resultados.length);
    if (anunciarCambio) {
      anunciar(estadoResultados, mensaje);
    } else {
      estadoResultados.textContent = mensaje;
    }

    if (idEnfocar) {
      var enlaceOrigen = lista.querySelector('[data-guia="' + idEnfocar + '"]');
      (enlaceOrigen || tituloResultados).focus({ preventScroll: true });
    }
  }

  function aplicarCriterios(q, situaciones) {
    estado.q = String(q || '').trim();
    estado.situaciones = situacionesValidas(situaciones);
    avisoNoEncontrada.hidden = true;
    history.replaceState(estadoListado(''), '', urlListado());
    pintarListado(true);
  }

  function ejemploHTML(recomendacion) {
    var tarjetas = recomendacion.diagrama.map(function (paso) {
      return '<li><strong>' + escaparHTML(paso[0]) + '</strong><span>' + escaparHTML(paso[1]) + '</span></li>';
    }).join('');
    return '' +
      '<figure class="limpieza__ejemplo">' +
        '<p><strong>Ejemplo ficticio:</strong> ' + escaparHTML(recomendacion.ejemplo) + '</p>' +
        '<ol class="limpieza__diagrama">' + tarjetas + '</ol>' +
        '<figcaption>' + escaparHTML(recomendacion.pie) + ' El esquema usa etiquetas genéricas; no representa la pantalla actual de ningún servicio.</figcaption>' +
      '</figure>';
  }

  /* A07 (v3.0): resumen visual por fases. Agrupa los pasos ya existentes
     y señala con icono y texto los que se hacen en el servicio, fuera de
     Ctrl+Me. Cada fase enlaza a sus pasos detallados. */
  var ICONO_SERVICIO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

  function textoPasos(lista) {
    if (lista.length === 1) {
      return 'Paso ' + lista[0];
    }
    return 'Pasos ' + lista.slice(0, -1).join(', ') + ' y ' + lista[lista.length - 1];
  }

  function vistazoHTML(recomendacion) {
    var fases = recomendacion.fases.map(function (fase) {
      return '<li class="vistazo__paso">' +
        '<span class="vistazo__titulo">' + escaparHTML(fase[0]) + '</span>' +
        '<a class="vistazo__texto" href="#paso-' + fase[1][0] + '" data-salto>' + textoPasos(fase[1]) + '</a>' +
        (fase[2]
          ? '<span class="vistazo__lugar">' + ICONO_SERVICIO + 'En el servicio, fuera de Ctrl+Me</span>'
          : '<span class="vistazo__lugar">Por tu cuenta, antes de actuar</span>') +
      '</li>';
    }).join('');
    return '' +
      '<section class="vistazo" aria-labelledby="titulo-vistazo">' +
        '<h2 id="titulo-vistazo" tabindex="-1">De un vistazo: dónde haces cada paso</h2>' +
        '<figure class="vistazo__figura">' +
          '<ol class="vistazo__pasos">' + fases + '</ol>' +
          '<figcaption>Resumen de los pasos agrupados en tres fases. Ctrl+Me no realiza ninguno de ellos: tú decides y actúas en cada servicio.</figcaption>' +
        '</figure>' +
      '</section>';
  }

  function detalleHTML(recomendacion) {
    var ayudas = recomendacion.ayuda.map(function (ayuda) {
      return '<li><a href="' + escaparHTML(ayuda.url) + '">' + escaparHTML(ayuda.texto) + '</a></li>';
    }).join('');
    var pasos = recomendacion.pasos.map(function (paso, i) {
      return '<li id="paso-' + (i + 1) + '" tabindex="-1">' + escaparHTML(paso) + '</li>';
    }).join('');
    return '' +
      '<p class="limpieza__volver"><a class="enlace-volver" href="' + escaparHTML(urlListado()) + '" data-volver>Volver a las recomendaciones</a></p>' +
      '<header>' +
        '<p class="limpieza__tema"><span class="etiqueta">' + escaparHTML(TEMAS[recomendacion.tema]) + '</span></p>' +
        '<h1 id="titulo-recomendacion" tabindex="-1">' + escaparHTML(recomendacion.titulo) + '</h1>' +
        '<p class="introduccion">' + escaparHTML(recomendacion.descripcion) + '</p>' +
      '</header>' +
      '<section class="limpieza__meta" aria-labelledby="titulo-resumen">' +
        '<h2 id="titulo-resumen" class="limpieza__meta-titulo">Resumen</h2>' +
        '<dl class="limpieza__resumen">' +
          '<div><dt>Tipo de acción</dt><dd>' + escaparHTML(recomendacion.tipo) + '</dd></div>' +
          '<div><dt>Qué hacer</dt><dd>' + escaparHTML(recomendacion.accion) + '</dd></div>' +
          '<div><dt>Por qué</dt><dd>' + escaparHTML(recomendacion.motivo) + '</dd></div>' +
          '<div><dt>Cuándo hacerlo</dt><dd>' + escaparHTML(recomendacion.prioridad) + '</dd></div>' +
        '</dl>' +
      '</section>' +
      '<nav class="indice-guia" aria-labelledby="titulo-indice">' +
        '<h2 id="titulo-indice" class="indice-guia__titulo">En esta guía</h2>' +
        '<ol>' +
          '<li><a href="#titulo-vistazo" data-salto>De un vistazo: dónde haces cada paso</a></li>' +
          '<li><a href="#titulo-pasos" data-salto>Pasos para hacerlo en el servicio</a></li>' +
          '<li><a href="#titulo-ejemplo" data-salto>Ejemplo</a></li>' +
          '<li><a href="#titulo-ayuda" data-salto>Ayuda oficial de algunos servicios</a></li>' +
        '</ol>' +
      '</nav>' +
      vistazoHTML(recomendacion) +
      '<section aria-labelledby="titulo-pasos">' +
        '<h2 id="titulo-pasos" tabindex="-1">Pasos para hacerlo en el servicio</h2>' +
        '<p class="limpieza__nota-pasos">' + recomendacion.pasos.length + ' pasos. Los haces tú en el servicio; Ctrl+Me no realiza ningún cambio.</p>' +
        '<ol class="limpieza__pasos">' + pasos + '</ol>' +
      '</section>' +
      '<section aria-labelledby="titulo-ejemplo">' +
        '<h2 id="titulo-ejemplo" tabindex="-1">Ejemplo</h2>' +
        ejemploHTML(recomendacion) +
      '</section>' +
      '<section aria-labelledby="titulo-ayuda">' +
        '<h2 id="titulo-ayuda" tabindex="-1">Ayuda oficial de algunos servicios</h2>' +
        '<p>Estos enlaces son ejemplos concretos para Google o X. Si usas otro servicio, busca el tema equivalente en su centro de ayuda oficial. Los nombres y las opciones pueden cambiar.</p>' +
        '<ul class="limpieza__ayuda">' + ayudas + '</ul>' +
      '</section>' +
      '<div class="aviso aviso--info limpieza__nota-final">' +
        '<svg class="aviso__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5v.5"/></svg>' +
        '<p>Ctrl+Me solo ofrece orientación. Tú decides si actúas y realizas cualquier cambio directamente en el servicio. No compartas contraseñas en esta aplicación.</p>' +
      '</div>' +
      '<p class="acciones"><a class="boton boton--secundario" href="' + escaparHTML(urlListado()) + '" data-volver>Volver a las recomendaciones</a></p>';
  }

  function mostrarDetalle(recomendacion, enfocar) {
    vistaListado.hidden = true;
    vistaDetalle.hidden = false;
    vistaDetalle.innerHTML = detalleHTML(recomendacion);
    vistaDetalle.setAttribute('aria-label', 'Recomendación: ' + recomendacion.titulo);
    document.title = recomendacion.titulo + ' · Limpieza · Ctrl+Me';
    if (enfocar) {
      window.scrollTo(0, 0);
      document.getElementById('titulo-recomendacion').focus({ preventScroll: true });
    }
  }

  function mostrarListado(idEnfocar) {
    vistaDetalle.hidden = true;
    vistaDetalle.innerHTML = '';
    vistaListado.hidden = false;
    vistaDetalle.removeAttribute('aria-label');
    document.title = 'Limpieza · Ctrl+Me';
    pintarListado(false, idEnfocar);
  }

  function abrirDetalle(recomendacion) {
    var listaActual = estadoListado(recomendacion.id);
    history.replaceState(listaActual, '', urlListado());
    history.pushState({
      vista: 'detalle',
      guia: recomendacion.id,
      desdeListado: true,
      q: estado.q,
      situaciones: estado.situaciones.slice()
    }, '', urlDetalle(recomendacion.id));
    mostrarDetalle(recomendacion, true);
  }

  function restaurarEstado(datos) {
    if (datos && datos.vista === 'detalle') {
      estado.q = datos.q || '';
      estado.situaciones = situacionesValidas(datos.situaciones);
      var recomendacion = buscarRecomendacion(datos.guia);
      if (recomendacion) {
        mostrarDetalle(recomendacion, true);
        return;
      }
    }

    estado.q = datos && datos.q ? datos.q : '';
    estado.situaciones = situacionesValidas(datos && datos.situaciones);
    mostrarListado(datos && datos.foco ? datos.foco : '');
  }

  function esClicNormal(evento) {
    return evento.button === 0 && !evento.ctrlKey && !evento.metaKey && !evento.shiftKey && !evento.altKey;
  }

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    aplicarCriterios(campoBusqueda.value, estado.situaciones);
  });

  botonesSituacion.forEach(function (boton) {
    boton.addEventListener('click', function () {
      var situacion = boton.getAttribute('data-situacion');
      if (situacion === 'todos') {
        aplicarCriterios(campoBusqueda.value, []);
        return;
      }
      var seleccionadas = estado.situaciones.slice();
      var posicion = seleccionadas.indexOf(situacion);
      if (posicion === -1) {
        seleccionadas.push(situacion);
      } else {
        seleccionadas.splice(posicion, 1);
      }
      aplicarCriterios(campoBusqueda.value, seleccionadas);
    });
  });

  botonRestablecer.addEventListener('click', function () {
    aplicarCriterios('', []);
    campoBusqueda.focus();
  });

  botonMostrarTodas.addEventListener('click', function () {
    aplicarCriterios('', []);
    tituloResultados.focus();
  });

  lista.addEventListener('click', function (evento) {
    var enlace = evento.target.closest('a[data-guia]');
    if (!enlace || !esClicNormal(evento)) {
      return;
    }
    var recomendacion = buscarRecomendacion(enlace.getAttribute('data-guia'));
    if (!recomendacion) {
      return;
    }
    evento.preventDefault();
    abrirDetalle(recomendacion);
  });

  vistaDetalle.addEventListener('click', function (evento) {
    // Índice «En esta guía»: salta a la sección y le da el foco sin
    // añadir entradas al historial (Atrás sigue volviendo al listado).
    var salto = evento.target.closest('a[data-salto]');
    if (salto && esClicNormal(evento)) {
      var destino = document.getElementById(salto.getAttribute('href').slice(1));
      if (destino) {
        evento.preventDefault();
        destino.focus({ preventScroll: true });
        destino.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      return;
    }
    var enlace = evento.target.closest('a[data-volver]');
    if (!enlace || !esClicNormal(evento)) {
      return;
    }
    evento.preventDefault();
    if (history.state && history.state.vista === 'detalle' && history.state.desdeListado) {
      history.back();
      return;
    }
    var recomendacionAbierta = history.state && history.state.guia;
    history.pushState(estadoListado(''), '', urlListado());
    mostrarListado(buscarRecomendacion(recomendacionAbierta) ? recomendacionAbierta : '');
  });

  window.addEventListener('popstate', function (evento) {
    if (evento.state) {
      restaurarEstado(evento.state);
      return;
    }
    var datosURL = leerURL();
    estado.q = datosURL.q;
    estado.situaciones = datosURL.situaciones;
    var recomendacion = buscarRecomendacion(datosURL.guia);
    if (recomendacion) {
      mostrarDetalle(recomendacion, true);
    } else {
      mostrarListado('');
    }
  });

  function iniciar() {
    var datosURL = leerURL();
    var id = datosURL.guia;
    var recomendacion = buscarRecomendacion(id);
    estado.q = datosURL.q;
    estado.situaciones = datosURL.situaciones;
    var estadoInicial = {
      vista: recomendacion ? 'detalle' : 'listado',
      guia: recomendacion ? recomendacion.id : '',
      desdeListado: false,
      q: estado.q,
      situaciones: estado.situaciones.slice()
    };

    if (recomendacion) {
      history.replaceState(estadoInicial, '', urlDetalle(recomendacion.id));
      mostrarDetalle(recomendacion, false);
    } else {
      history.replaceState(estadoListado(''), '', urlListado());
      mostrarListado('');
      if (id) {
        avisoNoEncontrada.hidden = false;
      }
    }
  }

  iniciar();
})();
