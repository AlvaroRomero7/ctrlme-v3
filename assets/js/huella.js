
"use strict";

/* =========================================
   CTRL+ME - MI HUELLA DIGITAL
   Registro manual de informacion
   v3.0: búsqueda combinable con los filtros, recuento de resultados,
   restablecer, confirmación de borrado más clara y gestión del foco
   tras editar o eliminar. La clave de almacenamiento no cambia.
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // No cambiar: es la clave con la que v2.0 guardó los registros existentes.
  const CLAVE = "ctrlme_huella_v1";

  const categorias = {
    personales: {
      nombre: "Datos personales",
      corto: "Personales",
      descripcion: "Información que puede identificarte, como tu nombre o datos de contacto."
    },
    sociales: {
      nombre: "Redes y vida social",
      corto: "Sociales",
      descripcion: "Perfiles, publicaciones y contenido que compartes con otras personas."
    },
    comportamiento: {
      nombre: "Actividad y comportamiento",
      corto: "Comportamiento",
      descripcion: "Hábitos, intereses y actividad que decides registrar."
    },
    profesionales: {
      nombre: "Información profesional",
      corto: "Profesionales",
      descripcion: "Estudios, experiencia laboral y perfiles profesionales."
    }
  };

  const formulario = document.getElementById("huella-form");
  const campoId = document.getElementById("huella-id");
  const campoNombre = document.getElementById("huella-nombre");
  const campoCategoria = document.getElementById("huella-categoria");
  const campoVisibilidad = document.getElementById("huella-visibilidad");
  const campoDetalles = document.getElementById("huella-detalles");

  const botonGuardar = document.getElementById("huella-guardar");
  const botonCancelar = document.getElementById("huella-cancelar");

  const resumen = document.getElementById("huella-resumen");
  const total = document.getElementById("huella-total");
  const lista = document.getElementById("huella-lista");
  const mensaje = document.getElementById("huella-mensaje");
  const filtros = document.querySelectorAll(".huella__filtro");

  const formBusqueda = document.getElementById("huella-busqueda");
  const campoBuscar = document.getElementById("huella-buscar");
  const botonRestablecer = document.getElementById("huella-restablecer");
  const estadoLista = document.getElementById("huella-estado");
  const tituloListado = document.getElementById("titulo-detalles");

  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  let elementos = [];
  let filtroActual = "todas";
  let busqueda = "";

  const normalizar = window.CtrlMe && window.CtrlMe.normalizarTexto
    ? window.CtrlMe.normalizarTexto
    : texto => String(texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

  const anunciar = window.CtrlMe && window.CtrlMe.anunciar
    ? window.CtrlMe.anunciar
    : (region, texto) => { region.textContent = texto; };

  // Cargar los datos guardados en este navegador
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE) || "[]");

    if (Array.isArray(guardados)) {
      elementos = guardados.filter(elemento =>
        elemento &&
        typeof elemento.id === "string" &&
        typeof elemento.nombre === "string" &&
        Object.hasOwn(categorias, elemento.categoria)
      );
    }
  } catch (error) {
    console.warn("No se pudieron cargar los datos de Huella.", error);
  }

  // Guardar en el navegador
  function guardarDatos() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(elementos));
      return true;
    } catch (error) {
      mostrarMensaje("No se han podido guardar los cambios en este navegador.");
      return false;
    }
  }

  function mostrarMensaje(texto) {
    anunciar(mensaje, texto);
  }

  function crearElemento(etiqueta, clase, texto) {
    const nodo = document.createElement(etiqueta);

    if (clase) {
      nodo.className = clase;
    }

    nodo.textContent = texto;
    return nodo;
  }

  function desplazar(nodo) {
    nodo.scrollIntoView({
      behavior: reducirMovimiento.matches ? "auto" : "smooth",
      block: "start"
    });
  }

  // Actualizar resumen de categorias
  function mostrarResumen() {
    resumen.replaceChildren();

    const cantidad = elementos.length;

    total.textContent =
      cantidad === 1
        ? "1 elemento registrado"
        : `${cantidad} elementos registrados`;

    Object.entries(categorias).forEach(([clave, categoria]) => {
      const cantidadCategoria = elementos.filter(
        elemento => elemento.categoria === clave
      ).length;

      const tarjeta = document.createElement("article");
      tarjeta.className = "huella__categoria";

      tarjeta.append(
        crearElemento("h3", "", categoria.nombre),
        crearElemento("span", "huella__numero", String(cantidadCategoria)),
        crearElemento("p", "", categoria.descripcion)
      );

      resumen.appendChild(tarjeta);
    });
  }

  // Crear tarjeta de un elemento registrado
  function crearTarjeta(elemento) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "huella__elemento";
    tarjeta.dataset.id = elemento.id;

    const titulo = crearElemento("h3", "", elemento.nombre);
    titulo.tabIndex = -1;

    const categoria = crearElemento(
      "span",
      "huella__etiqueta",
      categorias[elemento.categoria].nombre
    );

    const visibilidad = crearElemento(
      "p",
      "",
      `Visibilidad: ${elemento.visibilidad || "No lo sé"}`
    );

    const detalles = document.createElement("p");

    if (elemento.detalles) {
      detalles.textContent = elemento.detalles;
    } else {
      detalles.textContent = "Sin detalles adicionales.";
    }

    const acciones = document.createElement("div");
    acciones.className = "huella__acciones";

    // El nombre accesible empieza por el texto visible y añade el elemento
    const botonEditar = crearElemento(
      "button",
      "huella__accion",
      "Editar"
    );
    botonEditar.type = "button";
    botonEditar.dataset.accion = "editar";
    botonEditar.setAttribute("aria-label", `Editar «${elemento.nombre}»`);
    botonEditar.addEventListener("click", () => editarElemento(elemento.id));

    const botonEliminar = crearElemento(
      "button",
      "huella__accion huella__accion--eliminar",
      "Eliminar"
    );
    botonEliminar.type = "button";
    botonEliminar.dataset.accion = "eliminar";
    botonEliminar.setAttribute("aria-label", `Eliminar «${elemento.nombre}»`);
    botonEliminar.addEventListener("click", () => eliminarElemento(elemento.id));

    acciones.append(botonEditar, botonEliminar);
    tarjeta.append(titulo, categoria, visibilidad, detalles, acciones);

    return tarjeta;
  }

  function elementosVisibles() {
    const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean);
    return elementos.filter(elemento => {
      if (filtroActual !== "todas" && elemento.categoria !== filtroActual) {
        return false;
      }
      const texto = normalizar(`${elemento.nombre} ${elemento.detalles || ""}`);
      return palabras.every(palabra => texto.includes(palabra));
    });
  }

  function descripcionCriterios() {
    const partes = [];
    if (busqueda) {
      partes.push(`para «${busqueda}»`);
    }
    if (filtroActual !== "todas") {
      partes.push(`en ${categorias[filtroActual].nombre}`);
    }
    return partes.join(" ");
  }

  function textoEstado(cantidad) {
    if (elementos.length === 0) {
      return "Todavía no hay información registrada.";
    }
    const criterios = descripcionCriterios();
    if (!criterios) {
      return cantidad === 1
        ? "Se muestra 1 elemento."
        : `Se muestran los ${cantidad} elementos.`;
    }
    if (cantidad === 0) {
      return `No hay elementos ${criterios}.`;
    }
    return cantidad === 1
      ? `1 elemento encontrado ${criterios}.`
      : `${cantidad} elementos encontrados ${criterios}.`;
  }

  // Mostrar listado filtrado
  function mostrarLista(anunciarCambio) {
    lista.replaceChildren();

    const visibles = elementosVisibles();
    const textoResultado = textoEstado(visibles.length);

    if (anunciarCambio) {
      anunciar(estadoLista, textoResultado);
    } else {
      estadoLista.textContent = textoResultado;
    }

    if (visibles.length === 0) {
      const vacio = document.createElement("div");
      vacio.className = "huella__vacio";

      if (elementos.length === 0) {
        vacio.appendChild(crearElemento("p", "", "Todavía no has registrado información. Utiliza el formulario para añadir tu primer elemento."));
      } else {
        vacio.appendChild(crearElemento("p", "", "Ningún elemento coincide con la búsqueda o el filtro. Prueba con otras palabras o elige otra categoría."));
        const mostrarTodo = crearElemento("button", "boton boton--secundario", "Mostrar todos los elementos");
        mostrarTodo.type = "button";
        mostrarTodo.addEventListener("click", () => {
          restablecer(true);
          tituloListado.focus();
        });
        const contenedorBoton = document.createElement("p");
        contenedorBoton.appendChild(mostrarTodo);
        vacio.appendChild(contenedorBoton);
      }

      lista.appendChild(vacio);
      return;
    }

    visibles.forEach(elemento => {
      lista.appendChild(crearTarjeta(elemento));
    });
  }

  function actualizarFiltros() {
    filtros.forEach(filtro => {
      filtro.setAttribute(
        "aria-pressed",
        String(filtro.dataset.filtro === filtroActual)
      );
    });
  }

  function actualizarPantalla() {
    mostrarResumen();
    mostrarLista(false);
  }

  function restablecer(anunciarCambio) {
    busqueda = "";
    filtroActual = "todas";
    campoBuscar.value = "";
    actualizarFiltros();
    mostrarLista(anunciarCambio);
  }

  // Limpiar el formulario
  function limpiarFormulario() {
    formulario.reset();
    campoId.value = "";
    botonGuardar.textContent = "Guardar información";
    botonCancelar.hidden = true;
  }

  // Lleva el foco al título de un elemento del listado (si está visible)
  function enfocarElemento(id) {
    const tarjeta = lista.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (tarjeta) {
      const titulo = tarjeta.querySelector("h3");
      titulo.focus({ preventScroll: true });
      desplazar(tarjeta);
      return true;
    }
    return false;
  }

  // Crear o modificar informacion
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    if (!formulario.reportValidity()) {
      return;
    }

    const nombre = campoNombre.value.trim();
    const categoria = campoCategoria.value;

    if (!nombre || !Object.hasOwn(categorias, categoria)) {
      mostrarMensaje("Comprueba el nombre y la categoría.");
      campoNombre.focus();
      return;
    }

    const datos = {
      nombre,
      categoria,
      visibilidad: campoVisibilidad.value,
      detalles: campoDetalles.value.trim()
    };

    const anteriores = elementos.map(elemento => ({ ...elemento }));
    const editando = Boolean(campoId.value);
    let id = campoId.value;

    if (editando) {
      const indice = elementos.findIndex(
        elemento => elemento.id === campoId.value
      );

      if (indice === -1) {
        mostrarMensaje("No se ha encontrado el elemento que quieres editar.");
        return;
      }

      elementos[indice] = {
        ...elementos[indice],
        ...datos
      };
    } else {
      id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      elementos.push({ id, ...datos });
    }

    if (!guardarDatos()) {
      elementos = anteriores;
      actualizarPantalla();
      return;
    }

    limpiarFormulario();
    actualizarPantalla();

    if (editando) {
      // Tras guardar los cambios, el foco vuelve al elemento editado
      const visible = enfocarElemento(id);
      mostrarMensaje(
        visible
          ? `«${nombre}» se ha actualizado.`
          : `«${nombre}» se ha actualizado. No aparece en el listado porque no coincide con la búsqueda o el filtro actuales.`
      );
    } else {
      mostrarMensaje(`«${nombre}» se ha añadido a tu huella.`);
      campoNombre.focus();
    }
  });

  // Cargar datos en el formulario para editarlos
  function editarElemento(id) {
    const elemento = elementos.find(item => item.id === id);

    if (!elemento) return;

    campoId.value = elemento.id;
    campoNombre.value = elemento.nombre;
    campoCategoria.value = elemento.categoria;
    campoVisibilidad.value = elemento.visibilidad || "No lo sé";
    campoDetalles.value = elemento.detalles || "";

    botonGuardar.textContent = "Guardar cambios";
    botonCancelar.hidden = false;

    mostrarMensaje(`Estás editando «${elemento.nombre}». Guarda los cambios o cancela la edición.`);

    desplazar(formulario);
    campoNombre.focus({ preventScroll: true });
  }

  // Eliminar informacion
  function eliminarElemento(id) {
    const elemento = elementos.find(item => item.id === id);

    if (!elemento) return;

    const confirmar = window.confirm(
      `¿Eliminar «${elemento.nombre}» de tu huella?\n\nSe borrará de este navegador y no se puede deshacer.`
    );

    if (!confirmar) return;

    // Elemento que recibirá el foco: el siguiente del listado o, si no hay, el anterior
    const visiblesAntes = elementosVisibles();
    const posicion = visiblesAntes.findIndex(item => item.id === id);
    const vecino = visiblesAntes[posicion + 1] || visiblesAntes[posicion - 1] || null;

    const anteriores = [...elementos];

    elementos = elementos.filter(item => item.id !== id);

    if (!guardarDatos()) {
      elementos = anteriores;
      actualizarPantalla();
      return;
    }

    if (campoId.value === id) {
      limpiarFormulario();
    }

    actualizarPantalla();
    if (!(vecino && enfocarElemento(vecino.id))) {
      tituloListado.focus();
    }
    mostrarMensaje(`«${elemento.nombre}» se ha eliminado.`);
  }

  // Cancelar edicion
  botonCancelar.addEventListener("click", () => {
    const id = campoId.value;
    limpiarFormulario();
    mostrarMensaje("Edición cancelada. No se ha cambiado nada.");
    if (!(id && enfocarElemento(id))) {
      campoNombre.focus();
    }
  });

  // Buscar por nombre y detalles
  formBusqueda.addEventListener("submit", evento => {
    evento.preventDefault();
    busqueda = campoBuscar.value.trim();
    mostrarLista(true);
  });

  // Filtrar por categoria
  filtros.forEach(boton => {
    boton.addEventListener("click", () => {
      filtroActual = boton.dataset.filtro;
      busqueda = campoBuscar.value.trim();
      actualizarFiltros();
      mostrarLista(true);
    });
  });

  botonRestablecer.addEventListener("click", () => {
    restablecer(true);
    campoBuscar.focus();
  });

  // Primera visualizacion
  tituloListado.tabIndex = -1;
  actualizarPantalla();
});
