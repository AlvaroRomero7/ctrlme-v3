/* Test de hábitos. Datos locales, sin peticiones de red ni dependencias. */
(function () {
  'use strict';
  var CLAVE = 'ctrlme.test-habitos.v1';
  // Opciones: 0 = hábito por reforzar, 1 = intermedio, 2 = protector.
  // null = no se aplica; se excluye del denominador, nunca da puntos gratis.
  var preguntas = [
    ['Contraseñas', 'Cuando creas una cuenta, ¿cómo eliges su contraseña?', ['Suelo reutilizar la misma en varias cuentas.', 'Cambio alguna parte de una contraseña que ya uso.', 'Uso una contraseña larga y diferente para cada cuenta.'], 'Usa una contraseña larga y única en cada cuenta; un gestor puede ayudarte a guardarlas.', 'cuentas'],
    ['Contraseñas', '¿En cuántas de tus cuentas importantes tienes activada la verificación en dos pasos?', ['En ninguna o todavía no lo he revisado.', 'En algunas, pero me quedan otras.', 'En todas las que ofrecen esta opción.'], 'Activa la verificación en dos pasos, empezando por tu correo principal. Añade una segunda comprobación al iniciar sesión.', 'cuentas'],
    ['Privacidad', '¿Cuándo revisas los permisos de tus aplicaciones (cámara, contactos o ubicación)?', ['Normalmente acepto los permisos sin revisarlos.', 'Los reviso cuando algo me llama la atención.', 'Los reviso al instalar y de vez en cuando; retiro los innecesarios.'], 'Revisa los permisos y permite solo el acceso necesario para usar cada aplicación.', 'visibilidad'],
    ['Privacidad', 'Cuando utilizas una herramienta de IA, ¿qué haces con los datos personales de tus mensajes?', ['A veces envío datos personales sin quitarlos.', 'Quito algunos, pero no suelo revisar todo el mensaje.', 'Reviso el mensaje y elimino nombres, direcciones y otros datos personales.'], 'Antes de enviar un mensaje a una IA, retira nombres, direcciones, documentos y datos de otras personas.', 'ia', 'No utilizo herramientas de IA.'],
    ['Redes sociales', 'Antes de publicar en redes, ¿cómo eliges quién puede ver tu contenido?', ['Suelo mantener la audiencia que viene por defecto.', 'A veces reviso quién podrá verlo.', 'Reviso la audiencia y la ajusto al contenido.'], 'Comprueba la audiencia de cada publicación: quién puede verla, compartirla o encontrarla.', 'visibilidad', 'No publico en redes sociales.'],
    ['Redes sociales', 'Cuando compartes fotos o información de otras personas, ¿qué sueles hacer?', ['Las comparto sin preguntar.', 'Pregunto algunas veces, según el contenido.', 'Pido permiso antes de compartirlas.'], 'Pide permiso antes de publicar imágenes o información de otra persona, aunque tu cuenta sea privada.', 'contenido', 'No comparto fotos ni información de otras personas.'],
    ['Redes sociales', '¿Cómo gestionas las solicitudes de seguimiento de personas que no conoces?', ['Suelo aceptarlas sin mirar el perfil.', 'Echo un vistazo rápido antes de decidir.', 'Compruebo quién es y rechazo la solicitud si tengo dudas.'], 'Revisa las solicitudes y evita aceptar perfiles cuya identidad no puedas comprobar.', 'visibilidad', 'No utilizo redes con solicitudes de seguimiento.'],
    ['Seguridad', 'Si recibes un mensaje con un enlace inesperado sobre una cuenta, ¿qué haces?', ['Suelo abrir el enlace para ver qué ocurre.', 'Miro quién lo envía, aunque a veces abro el enlace con dudas.', 'Entro por la aplicación o web habitual para comprobarlo.'], 'Comprueba los avisos entrando por la aplicación o dirección habitual, sin usar el enlace del mensaje.', 'suplantacion'],
    ['Seguridad', '¿Cómo gestionas las actualizaciones de tus dispositivos y aplicaciones?', ['Las suelo posponer durante mucho tiempo.', 'Las instalo cuando me acuerdo.', 'Uso actualizaciones automáticas o las instalo pronto.'], 'Activa las actualizaciones automáticas o reserva un momento para instalarlas con regularidad.', 'cuentas'],
    ['Seguridad', 'Cuando dejas de usar tu móvil u ordenador, ¿cómo proteges el acceso?', ['A menudo lo dejo sin bloquear.', 'Lo bloqueo a veces o tras un tiempo largo.', 'Lo bloqueo al dejarlo y tengo bloqueo automático en poco tiempo.'], 'Configura un bloqueo automático breve y bloquea el dispositivo cuando te alejes.', 'cuentas']
  ];
  var vista = document.getElementById('test-vista');
  var aviso = document.getElementById('test-guardado');
  var estado = { respuestas: Array(10).fill(null), paso: 0, pantalla: 'bienvenida' };
  var editando = false;
  var almacenamiento = true;
  var descartado = false;
  function valido(r, i) { return Number.isInteger(r) && r >= 0 && r < (preguntas[i][5] ? 4 : 3); }
  try {
    var guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado && guardado.version === 1 && Array.isArray(guardado.respuestas) && guardado.respuestas.length === 10) {
      estado.respuestas = guardado.respuestas.map(function (r, i) { return valido(r, i) ? r : null; });
      estado.paso = Number.isInteger(guardado.paso) ? Math.max(0, Math.min(9, guardado.paso)) : 0;
      if (guardado.pantalla === 'resultados' && completo()) estado.pantalla = 'resultados';
    }
  } catch (_) { almacenamiento = false; }
  function completo() { return estado.respuestas.every(function (r, i) { return valido(r, i); }); }
  function guardar() {
    descartado = false;
    try { localStorage.setItem(CLAVE, JSON.stringify({ version:1, respuestas:estado.respuestas, paso:estado.paso, pantalla:estado.pantalla })); almacenamiento = true; }
    catch (_) { almacenamiento = false; }
    nota();
  }
  // A06 (v3.0): la región role="status" solo se reescribe si el texto cambia;
  // antes se reescribía con cada respuesta y podía volver a anunciarse.
  function nota() { var texto = descartado ? 'Se han borrado las respuestas de este navegador.' : almacenamiento ? 'Tus respuestas se guardan solo en este navegador. No se envían a servidores.' : 'No se puede guardar en este navegador. Puedes completar el test, pero el progreso se perderá al cerrar o recargar.'; if (aviso.textContent !== texto) aviso.textContent = texto; }
  function boton(texto, accion, principal) { return '<button type="button" class="boton boton--' + (principal ? 'principal' : 'secundario') + '" data-accion="' + accion + '">' + texto + '</button>'; }
  function opciones(i) { return preguntas[i][2].concat(preguntas[i][5] ? [preguntas[i][5]] : []); }
  function foco() { var el = vista.querySelector('[data-foco]'); if (el) { el.focus(); el.scrollIntoView({ block:'nearest' }); } }
  function pintar() {
    nota();
    if (estado.pantalla === 'bienvenida') bienvenida();
    if (estado.pantalla === 'pregunta') pregunta();
    if (estado.pantalla === 'revision') revision();
    if (estado.pantalla === 'resultados') resultados();
  }
  function bienvenida() {
    var hay = estado.respuestas.some(function (r) { return r !== null; });
    vista.innerHTML = '<section class="tarjeta test__panel"><span class="test__entrada">ANTES DE EMPEZAR</span><h2 tabindex="-1" data-foco style="margin-top:1rem">Lo que haces cada día cuenta</h2><p>Piensa en cómo usas el móvil, tus cuentas y las redes. Elige lo que sueles hacer, aunque no sea lo que te gustaría responder.</p><div class="test__datos"><span>3–5 minutos</span><span>10 preguntas</span><span>Sin registro</span></div><p>Revisarás tus respuestas antes de ver una orientación sobre contraseñas, privacidad, redes sociales y seguridad.</p><h3>Cómo funciona</h3><ul class="test__instrucciones"><li><strong>Las 10 preguntas son obligatorias</strong> para ver el resultado. En las preguntas 4 a 7, si no te pasa, puedes elegir una opción como «No utilizo herramientas de IA».</li><li>Puedes ir hacia delante y hacia atrás, o saltar a cualquier pregunta desde «Ir a una pregunta». Tus respuestas se conservan.</li><li>Antes del resultado verás todas tus respuestas y podrás cambiarlas.</li></ul><p>No escribas contraseñas ni datos personales. Ctrl+Me no consulta tus cuentas ni detecta si estás a salvo.</p><div class="acciones">' + boton(hay ? 'Continuar mi test' : 'Empezar el test', 'empezar', true) + (hay ? boton('Borrar mis respuestas', 'borrar') : '') + '</div></section>';
  }
  // U03 (v3.0): mapa para saltar a cualquier pregunta sin perder respuestas
  function mapaPreguntas(actual) {
    return '<nav class="test__mapa" aria-labelledby="test-mapa-titulo"><p id="test-mapa-titulo" class="test__mapa-titulo">Ir a una pregunta</p>' +
      '<p class="test__nota"><span aria-hidden="true">✓</span> = respondida. Puedes dejar una pregunta para más tarde, pero tendrás que responderla antes de ver el resultado.</p><ol class="test__mapa-lista">' +
      preguntas.map(function (q, j) {
        var hecha = valido(estado.respuestas[j], j);
        return '<li><button type="button" class="test__mapa-boton' + (hecha ? ' test__mapa-boton--hecha' : '') + '" data-ir="' + j + '"' +
          (j === actual ? ' aria-current="step"' : '') +
          ' aria-label="Pregunta ' + (j + 1) + ', ' + q[0] + ': ' + (hecha ? 'respondida' : 'sin responder') + (j === actual ? ' (pregunta actual)' : '') + '">' +
          (j + 1) + '<span class="test__mapa-marca" aria-hidden="true">' + (hecha ? '✓' : '') + '</span></button></li>';
      }).join('') + '</ol></nav>';
  }
  function pregunta() {
    var i = estado.paso, q = preguntas[i], n = estado.respuestas.filter(function(r) { return r !== null; }).length;
    vista.innerHTML = '<div class="test__cabecera"><p>Pregunta ' + (i+1) + ' de 10</p><span class="etiqueta">' + q[0] + '</span></div><label class="solo-lector" for="test-progreso">Preguntas respondidas: ' + n + ' de 10</label><progress id="test-progreso" class="test__progreso" max="10" value="' + n + '">' + n + ' de 10</progress><form class="tarjeta test__panel" id="test-form"><fieldset class="test__pregunta"><legend tabindex="-1" data-foco>' + q[1] + '</legend><p class="test__nota">Elige la opción que mejor describa tu hábito actual.</p><div class="test__opciones">' + opciones(i).map(function (o, j) { return '<label class="test__opcion"><input type="radio" name="respuesta" value="' + j + '"' + (estado.respuestas[i] === j ? ' checked' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div></fieldset><p id="test-error" class="test__error" role="alert"></p><div class="acciones">' + boton('Anterior', 'anterior') + '<button class="boton boton--principal" type="submit">' + (editando ? 'Guardar y volver a la revisión' : i === 9 ? 'Revisar mis respuestas' : 'Siguiente') + '</button></div></form>' +
      mapaPreguntas(i) + '<div class="acciones test__acciones-mapa">' + boton('Revisar todas mis respuestas', 'revisar') + '</div>';
    document.getElementById('test-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valido(estado.respuestas[i], i)) { document.getElementById('test-error').textContent = 'Selecciona una respuesta para continuar.'; vista.querySelector('input').focus(); return; }
      if (editando || i === 9) { estado.pantalla = 'revision'; editando = false; } else estado.paso++;
      guardar(); pintar(); foco();
    });
  }
  function pendientesTest() {
    return preguntas.map(function (q, i) { return i; }).filter(function (i) { return !valido(estado.respuestas[i], i); });
  }
  function avisoPendientes() {
    var faltan = pendientesTest();
    if (!faltan.length) return '';
    return '<div class="aviso aviso--pendiente test__pendientes" id="test-pendientes" tabindex="-1"><div><p class="aviso__titulo">' +
      (faltan.length === 1 ? 'Te falta 1 pregunta por responder' : 'Te faltan ' + faltan.length + ' preguntas por responder') + '</p>' +
      '<p>Responde todas para ver tu resultado.</p><ul class="test__pendientes-lista">' +
      faltan.map(function (i) { return '<li><button type="button" class="boton boton--secundario" data-editar="' + i + '">Responder la pregunta ' + (i + 1) + '</button></li>'; }).join('') +
      '</ul></div></div>';
  }
  function revision() {
    vista.innerHTML = '<h2 tabindex="-1" data-foco>Revisa tus respuestas</h2><p>Puedes modificar cualquier respuesta antes de ver tu orientación.</p>' + avisoPendientes() + '<ol class="test__revision">' + preguntas.map(function(q,i) { var hecha = valido(estado.respuestas[i], i); return '<li class="tarjeta' + (hecha ? '' : ' test__revision--pendiente') + '"><h3>' + (i+1) + '. ' + q[1] + '</h3><p>' + (hecha ? opciones(i)[estado.respuestas[i]] : '<strong>Sin responder</strong>') + '</p><button class="boton boton--secundario" data-editar="' + i + '" aria-label="' + (hecha ? 'Modificar respuesta ' : 'Responder la pregunta ') + (i+1) + ': ' + q[0] + '">' + (hecha ? 'Modificar respuesta ' : 'Responder la pregunta ') + (i+1) + '</button></li>'; }).join('') + '</ol><p id="test-error-revision" class="test__error" role="alert"></p><div class="acciones">' + boton('Volver a la última pregunta', 'ultima') + boton('Ver mis resultados', 'resultados', true) + '</div>';
  }
  function calcular() {
    var categorias = {};
    preguntas.forEach(function(q,i) {
      if (!categorias[q[0]]) categorias[q[0]] = { puntos:0, max:0 };
      var r = estado.respuestas[i];
      if (valido(r,i) && r !== 3) { categorias[q[0]].puntos += r; categorias[q[0]].max += 2; }
    });
    var puntos = 0, max = 0;
    Object.keys(categorias).forEach(function(c) { puntos += categorias[c].puntos; max += categorias[c].max; });
    return { categorias:categorias, total:max ? Math.round(puntos / max * 100) : null };
  }
  // A04 (v3.0): el color del resultado sale de los tres colores semánticos
  // de la interfaz (error, aviso y confirmación) según data-nivel, y siempre
  // va acompañado de la cifra y de un texto. En v2.0 era un matiz continuo
  // rojo-amarillo-verde distinto del resto de la paleta.
  function colorResultado() { return ''; }
  function nivel(valor) {
    return valor === null ? 'neutro' : valor >= 80 ? 'verde' : valor >= 50 ? 'amarillo' : 'rojo';
  }
  function etiquetaNivel(valor) {
    return valor >= 80 ? 'Hábitos bien encaminados' : valor >= 50 ? 'Hay margen de mejora' : 'Hábitos por revisar';
  }
  // Consejos breves juntos; cada uno abre su guía relacionada.
  var accionesCortas = [
    ['Usa una contraseña diferente en cada cuenta', 'Ver cómo proteger mis cuentas'],
    ['Activa la verificación en dos pasos', 'Ver cómo proteger mis cuentas'],
    ['Revisa los permisos de tus aplicaciones', 'Ver cómo cuidar mi privacidad'],
    ['Quita los datos personales antes de usar IA', 'Ver qué datos no compartir con IA'],
    ['Elige quién puede ver tus publicaciones', 'Ver cómo elegir quién ve mis datos'],
    ['Pide permiso antes de compartir fotos de otras personas', 'Ver la guía sobre fotos y permiso'],
    ['Revisa quién te pide seguirte', 'Ver cómo cuidar mi privacidad'],
    ['Comprueba los mensajes desde la aplicación habitual', 'Ver cómo reconocer mensajes falsos'],
    ['Mantén tus aplicaciones actualizadas', 'Ver la guía de protección de cuentas'],
    ['Bloquea tu dispositivo cuando no lo uses', 'Ver la guía de protección de cuentas']
  ];
  var motivosConsejo = [
    ['Si una contraseña se filtra y la usas en varias cuentas, alguien podría intentar entrar en todas ellas con la misma clave.', 'Una contraseña distinta limita ese problema a una cuenta. Un gestor de contraseñas puede ayudarte a crear y guardar claves diferentes sin tener que recordarlas todas.'],
    ['Una contraseña puede acabar en manos de otra persona. Sin una segunda comprobación, esa persona podría entrar en tu cuenta solo con la clave.', 'La verificación en dos pasos añade una comprobación más. Empieza por el correo: desde él se suelen recuperar las contraseñas de otras cuentas. No compartas los códigos de acceso.'],
    ['Los permisos permiten que una aplicación acceda, por ejemplo, a tu ubicación, cámara o contactos. A veces ese acceso no es necesario para lo que quieres hacer.', 'Retirar los permisos que no necesitas reduce la información a la que puede acceder la aplicación. Puedes empezar por permitir la ubicación solo mientras la estás usando.'],
    ['Un nombre, una dirección o una foto pueden identificar a una persona. Si los envías a una herramienta de IA, salen de tu dispositivo y su tratamiento depende del servicio.', 'Revisa el mensaje antes de enviarlo. Sustituye los datos reales por ejemplos inventados y no compartas documentos ni datos privados de otras personas. Así puedes pedir ayuda sin exponer esa información.'],
    ['Una publicación puede llegar a más personas de las que imaginas si la audiencia es pública o demasiado amplia.', 'Elegir quién puede verla ayuda a limitar esa exposición. Revisa la audiencia antes de publicar y evita compartir tu ubicación en tiempo real. Recuerda que quien ve el contenido también podría copiarlo.'],
    ['Una foto o un detalle personal puede afectar a la privacidad de otra persona, aunque a ti te parezca algo sin importancia.', 'Pedir permiso le permite decidir qué quiere compartir y con quién. Si tiene dudas, no lo publiques. Si te pide retirar algo que ya compartiste, respeta su decisión.'],
    ['Aceptar una solicitud puede dar acceso a publicaciones o datos que solo muestras a tus contactos. Un perfil puede usar un nombre o una foto que no le pertenecen.', 'Comprueba quién es por otro medio si tienes dudas. No necesitas aceptar una solicitud para ser amable: puedes dejarla pendiente o rechazarla.'],
    ['Un mensaje falso puede parecer enviado por tu banco, una tienda o alguien conocido. Su enlace podría llevarte a una página que pide tu contraseña o datos de pago.', 'Abre la aplicación o escribe la dirección habitual por tu cuenta para comprobar el aviso. Evita actuar con prisa, aunque el mensaje diga que es urgente. Así reduces la posibilidad de entregar tus datos a una página falsa.'],
    ['Las actualizaciones no solo cambian el aspecto de las aplicaciones. También pueden corregir fallos de seguridad que otras personas podrían aprovechar.', 'Instalarlas con regularidad reduce la exposición a esos fallos. Activa las actualizaciones automáticas cuando sea posible y revisa los avisos del dispositivo.'],
    ['Un dispositivo desbloqueado puede dejar tus mensajes, fotos y cuentas al alcance de quien lo tenga delante, aunque sea durante poco tiempo.', 'Bloquéalo cuando te alejes y configura el bloqueo automático con un tiempo breve. Usa un método de desbloqueo que solo tú controles. Esto dificulta que otra persona acceda sin permiso.']
  ];
  // Prioridad educativa: acceso a cuentas/dispositivo primero. Una práctica
  // parcial baja un nivel. No se presenta como una medición de riesgo real.
  function prioridadConsejo(x) {
    var protegeAcceso = [0, 1, 7, 8, 9].indexOf(x.i) !== -1;
    return (protegeAcceso ? 0 : 1) + x.r;
  }
  function tarjetaConsejo(x) {
    var prioridad = prioridadConsejo(x);
    var nombres = ['Alta', 'Media', 'Baja'];
    return '<li class="tarjeta test__recomendacion" data-prioridad="' + prioridad + '"><p class="etiqueta test__prioridad test__prioridad--' + prioridad + '"><span aria-hidden="true">' + ['●●●', '●●○', '●○○'][prioridad] + ' </span>Prioridad ' + nombres[prioridad].toLowerCase() + '</p><h3>' + accionesCortas[x.i][0] + '</h3>' +
      '<a class="boton boton--principal" href="aprender.html?guia=' + x.q[4] + '&amp;origen=test" data-guia="' + x.q[4] + '">' + accionesCortas[x.i][1] + '<span aria-hidden="true"> →</span></a>' +
      '<details class="test__motivo"><summary>¿Por qué este consejo?</summary>' + motivosConsejo[x.i].map(function(texto) { return '<p>' + texto + '</p>'; }).join('') + '</details></li>';
  }
  function resultados() {
    // U08: nunca se muestra el éxito si faltan respuestas
    if (!completo()) { estado.pantalla = 'revision'; revision(); return; }
    var datos = calcular();
    var pendientes = preguntas.map(function(q,i) { return { q:q, r:estado.respuestas[i], i:i }; }).filter(function(x) { return x.r < 2; }).sort(function(a,b) { return prioridadConsejo(a)-prioridadConsejo(b) || a.r-b.r || a.i-b.i; });
    // U08 (v3.0): mensaje claro de finalización. Recibe el foco al llegar a
    // los resultados, así se anuncia una sola vez (sin región viva extra).
    var completado = '<div class="aviso aviso--exito test__completado" tabindex="-1" data-foco>' +
      '<svg class="aviso__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>' +
      '<div><p class="aviso__titulo">Has completado el test</p><p>Has respondido las 10 preguntas. Debajo tienes tu orientación y los consejos.</p></div></div>';
    var resumen = completado + '<section class="tarjeta test__panel test__resultado" data-nivel="' + nivel(datos.total) + '" style="' + colorResultado(datos.total) + '">' +
      '<h2 tabindex="-1">Tu resultado</h2>' +
      '<div class="test__resumen"><p class="test__puntuacion">' + datos.total + '<span class="test__sobre"> / 100</span></p>' +
      '<p><strong>' + etiquetaNivel(datos.total) + '</strong></p></div>' +
      '<progress class="test__progreso" max="100" value="' + datos.total + '" aria-label="Puntuación general: ' + datos.total + ' de 100">' + datos.total + ' / 100</progress>' +
      '<p class="test__nota">Es una orientación según tus respuestas. No comprueba la seguridad de tus cuentas.</p></section>';
    var consejos = '<section aria-labelledby="test-cambiar"><h2 id="test-cambiar">¿Qué puedes hacer ahora?</h2>';
    if (pendientes.length) {
      consejos += '<p>Empieza por los de prioridad alta, después media y baja. La prioridad es orientativa: tiene en cuenta el hábito y cuánto lo practicas. Baja no significa que no sea importante.</p><ul class="test__lista-consejos">' + pendientes.map(tarjetaConsejo).join('') + '</ul>';
    } else {
      consejos += '<div class="tarjeta test__primer-paso"><h3>Sigue con tus buenos hábitos</h3><p>Puedes repasar las guías cuando lo necesites.</p><a class="boton boton--principal" href="aprender.html">Ver las guías de Aprender <span aria-hidden="true">→</span></a></div>';
    }
    consejos += '</section>';
    var categorias = '<details class="tarjeta test__desplegable"><summary>Ver resultados por temas</summary><div class="test__categorias">' + Object.keys(datos.categorias).map(function(c) {
      var d = datos.categorias[c], v = d.max ? Math.round(d.puntos/d.max*100) : null;
      return '<section class="test__resultado" data-nivel="' + nivel(v) + '" style="' + colorResultado(v) + '"><h3>' + c + '</h3><p>' + (v === null ? 'No se aplica a tus respuestas' : v + ' / 100 · ' + etiquetaNivel(v)) + '</p>' +
        (v === null ? '' : '<progress class="test__progreso" max="100" value="' + v + '" aria-label="' + c + ': ' + v + ' de 100">' + v + ' / 100</progress>') + '</section>';
    }).join('') + '</div></details>';
    vista.innerHTML = resumen + consejos + categorias +
      '<div class="acciones">' + boton('Cambiar mis respuestas', 'revisar') + boton('Repetir el test', 'borrar') + '</div>' +
      '<div class="test__privacidad"><p>¿Usas un dispositivo compartido?</p>' + boton('Borrar mis respuestas', 'borrar') + '</div>';
  }
  vista.addEventListener('change', function(e) {
    if (e.target.name !== 'respuesta') return;
    estado.respuestas[estado.paso] = Number(e.target.value); guardar();
    document.getElementById('test-error').textContent = '';
    var n = estado.respuestas.filter(function(r) { return r !== null; }).length;
    document.getElementById('test-progreso').value = n;
    vista.querySelector('label[for="test-progreso"]').textContent = 'Preguntas respondidas: ' + n + ' de 10';
    // Mapa de preguntas: la actual pasa a «respondida»
    var actual = vista.querySelector('.test__mapa-boton[data-ir="' + estado.paso + '"]');
    if (actual) {
      actual.classList.add('test__mapa-boton--hecha');
      actual.querySelector('.test__mapa-marca').textContent = '✓';
      actual.setAttribute('aria-label', 'Pregunta ' + (estado.paso + 1) + ', ' + preguntas[estado.paso][0] + ': respondida (pregunta actual)');
    }
  });
  vista.addEventListener('click', function(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-ir')) { estado.paso = Number(b.dataset.ir); estado.pantalla = 'pregunta'; editando = false; }
    else if (b.hasAttribute('data-editar')) { estado.paso = Number(b.dataset.editar); estado.pantalla = 'pregunta'; editando = true; }
    else {
      var a = b.dataset.accion; if (!a) return;
      if (a === 'borrar') {
        if (!window.confirm('¿Borrar tus respuestas y empezar de nuevo? Esta acción solo afecta al Test.')) return;
        estado = { respuestas:Array(10).fill(null), paso:0, pantalla:'bienvenida' }; editando = false;
        try { localStorage.removeItem(CLAVE); almacenamiento = true; } catch (_) { almacenamiento = false; }
        descartado = almacenamiento; pintar(); foco(); return;
      }
      if (a === 'empezar') estado.pantalla = 'pregunta';
      if (a === 'anterior') { if (editando) { estado.pantalla = 'revision'; editando = false; } else if (estado.paso > 0) estado.paso--; else estado.pantalla = 'bienvenida'; }
      if (a === 'ultima') { estado.paso = 9; estado.pantalla = 'pregunta'; }
      if (a === 'revisar') estado.pantalla = 'revision';
      if (a === 'resultados') {
        if (!completo()) {
          // En v2.0 no pasaba nada al pulsar; ahora se explica qué falta
          var faltan = pendientesTest().map(function (i) { return i + 1; });
          var error = document.getElementById('test-error-revision');
          if (error) error.textContent = 'Todavía no puedes ver el resultado: ' + (faltan.length === 1 ? 'falta la pregunta ' : 'faltan las preguntas ') + faltan.join(', ') + '.';
          var avisoP = document.getElementById('test-pendientes');
          if (avisoP) { avisoP.focus(); avisoP.scrollIntoView({ block:'nearest' }); }
          return;
        }
        estado.pantalla = 'resultados';
      }
    }
    guardar(); pintar(); foco();
  });
  pintar();
  // U02 (v3.0): al volver desde una guía abierta en los resultados, el foco
  // va al consejo de origen. La guía llega por sessionStorage (si se vuelve
  // con el historial) o por la dirección test.html#consejo-<guía>.
  function enfocarConsejo() {
    var guia = null;
    try {
      var dato = JSON.parse(window.sessionStorage.getItem('ctrlme.volver-desde-guia'));
      window.sessionStorage.removeItem('ctrlme.volver-desde-guia');
      if (dato && dato.destino === 'test.html') guia = dato.guia;
    } catch (_) { guia = null; }
    var ancla = /^#consejo-([a-z]+)$/.exec(window.location.hash);
    if (ancla) {
      guia = ancla[1];
      history.replaceState(null, '', window.location.pathname);
    }
    if (!guia || !/^[a-z]+$/.test(guia) || estado.pantalla !== 'resultados') return;
    // Si esa guía no corresponde a ningún consejo actual, el foco va al título del resultado
    var consejo = vista.querySelector('a[data-guia="' + guia + '"]') || vista.querySelector('[data-foco]');
    if (consejo) { consejo.focus({ preventScroll: true }); consejo.scrollIntoView({ block:'center' }); }
  }
  enfocarConsejo();
  window.addEventListener('pageshow', function (e) { if (e.persisted) enfocarConsejo(); });
})();
