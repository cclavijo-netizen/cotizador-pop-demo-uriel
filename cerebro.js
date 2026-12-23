/*
 * El cerebro comercial: mapa de agentes y recorrido de un pedido.
 * Para cambiar textos, edita AGENTES y PASOS.
 */
(() => {
  "use strict";

  // Orden = posición en el círculo, en sentido horario desde arriba.
  const AGENTES = [
    {
      id: "prospeccion", nombre: "Prospección", bloque: "Atraer",
      hace: "Busca marcas, cadenas y agencias con lanzamientos, aperturas o temporadas cerca.",
      recibe: "Una lista semanal priorizada, con el mensaje listo para revisar y enviar.",
    },
    {
      id: "respuesta", nombre: "Respuesta", bloque: "Atraer",
      hace: "Lee cada WhatsApp o correo que entra e identifica qué piden y qué tan urgente es.",
      recibe: "Respuesta al cliente en minutos y el aviso al asesor que le toca.",
    },
    {
      id: "cotizador", nombre: "Cotizador", bloque: "Convertir",
      hace: "Convierte la solicitud en datos, preguntas y borrador de propuesta con tu catálogo y tus precios.",
      recibe: "Un borrador listo para revisar, no una hoja en blanco.",
    },
    {
      id: "registro", nombre: "Registro CRM", bloque: "Convertir",
      hace: "Crea y actualiza cada oportunidad con su valor, su etapa y su siguiente paso.",
      recibe: "Un pipeline al día sin que nadie digite.",
    },
    {
      id: "seguimiento", nombre: "Seguimiento", bloque: "Convertir",
      hace: "Detecta las cotizaciones sin respuesta y redacta el siguiente mensaje.",
      recibe: "El recordatorio con el mensaje ya escrito, en el momento justo.",
    },
    {
      id: "cuentas", nombre: "Cuentas clave", bloque: "Crecer",
      hace: "Lee el historial de cada cliente y anticipa su próxima temporada o lanzamiento.",
      recibe: "La próxima oportunidad de cada cuenta antes de que el cliente la pida.",
    },
  ];

  const PASOS = [
    { agente: "prospeccion", titulo: "El cliente aparece",
      texto: "El lunes, el agente de prospección le entrega a tu asesor una marca de bebidas que lanza producto en enero, con el mensaje listo. Tu asesor lo revisa y lo envía." },
    { agente: "respuesta", titulo: "Llega la solicitud",
      texto: "Entra un WhatsApp: «Necesitamos 20 exhibidores de piso para 15 almacenes Éxito». El agente responde en minutos y le avisa al asesor." },
    { agente: "cotizador", titulo: "Se arma el borrador",
      texto: "El cotizador saca piezas, cantidades y medidas, sugiere materiales de tu catálogo y escribe la propuesta como tus propuestas ganadas." },
    { agente: null, titulo: "Tu asesor decide",
      texto: "Revisa el borrador, ajusta precio y margen, y lo envía. El criterio comercial sigue siendo suyo." },
    { agente: "registro", titulo: "Queda registrado",
      texto: "La oportunidad entra al CRM con su valor y su siguiente paso. Nadie tuvo que digitar nada." },
    { agente: "seguimiento", titulo: "Nada se cae",
      texto: "Al tercer día sin respuesta, el agente redacta el WhatsApp de seguimiento y se lo recuerda al asesor." },
    { agente: "cuentas", titulo: "El cliente vuelve",
      texto: "Cuando se gana, el agente anota la próxima temporada de esa marca y avisa con tiempo para volver a cotizar." },
    { agente: "nucleo", titulo: "El cerebro aprende",
      texto: "Cada propuesta ganada o perdida vuelve al cerebro y enseña a cotizar mejor la siguiente. Tú lo ves en un tablero, sin pedir reportes." },
  ];

  const $ = (id) => document.getElementById(id);
  const mapa = $("mapa");
  if (!mapa) return;
  const nodos = $("nodos");
  const lineas = $("mapa-lineas");
  const nucleo = $("nucleo");
  const ui = {
    paso: $("relato-paso"), titulo: $("relato-titulo"), texto: $("relato-texto"),
    detalle: $("relato-detalle"), hace: $("relato-hace"), recibe: $("relato-recibe"),
    nav: $("relato-nav"), progreso: $("progreso"), anterior: $("anterior"), siguiente: $("siguiente"),
    recorrido: $("recorrido"),
  };

  /* ---------- Construcción del mapa ---------- */

  const RADIO = 36;
  const NS = "http://www.w3.org/2000/svg";
  const botones = {};
  const trazos = {};

  AGENTES.forEach((a, i) => {
    const ang = (-90 + i * 60) * (Math.PI / 180);
    const x = 50 + RADIO * Math.cos(ang);
    const y = 50 + RADIO * Math.sin(ang);

    const l = document.createElementNS(NS, "line");
    l.setAttribute("x1", "50"); l.setAttribute("y1", "50");
    l.setAttribute("x2", x.toFixed(2)); l.setAttribute("y2", y.toFixed(2));
    l.setAttribute("vector-effect", "non-scaling-stroke");
    lineas.appendChild(l);
    trazos[a.id] = l;

    const b = document.createElement("button");
    b.type = "button";
    b.className = "nodo";
    b.setAttribute("role", "listitem");
    b.style.setProperty("--x", x.toFixed(2) + "%");
    b.style.setProperty("--y", y.toFixed(2) + "%");
    b.innerHTML = `<span class="nodo__bloque">${a.bloque}</span><span class="nodo__nombre">${a.nombre}</span>`;
    b.addEventListener("click", () => { detener(); mostrarAgente(a); });
    nodos.appendChild(b);
    botones[a.id] = b;
  });

  /* ---------- Estado ---------- */

  function resaltar(id) {
    Object.entries(botones).forEach(([k, b]) => {
      b.classList.toggle("is-activo", k === id);
      b.setAttribute("aria-pressed", String(k === id));
    });
    Object.entries(trazos).forEach(([k, l]) => l.classList.toggle("is-activo", k === id));
    nucleo.classList.toggle("is-activo", id === "nucleo");
    mapa.classList.toggle("is-humano", id === null);
  }

  function mostrarAgente(a) {
    resaltar(a.id);
    ui.nav.hidden = true;
    ui.paso.textContent = a.bloque;
    ui.titulo.textContent = a.nombre;
    ui.texto.hidden = true;
    ui.detalle.hidden = false;
    ui.hace.textContent = a.hace;
    ui.recibe.textContent = a.recibe;
  }

  let paso = -1;
  let timer = null;
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mostrarPaso(n) {
    paso = (n + PASOS.length) % PASOS.length;
    const p = PASOS[paso];
    resaltar(p.agente);
    ui.nav.hidden = false;
    ui.detalle.hidden = true;
    ui.texto.hidden = false;
    const quien = p.agente === null ? "Tu equipo" : p.agente === "nucleo" ? "Cerebro comercial" : AGENTES.find((a) => a.id === p.agente).nombre;
    ui.paso.textContent = `Paso ${paso + 1} de ${PASOS.length} · ${quien}`;
    ui.titulo.textContent = p.titulo;
    ui.texto.textContent = p.texto;
    ui.progreso.innerHTML = PASOS.map((_, i) => `<span class="${i === paso ? "is-activo" : i < paso ? "is-hecho" : ""}"></span>`).join("");
  }

  function detener() {
    clearInterval(timer);
    timer = null;
    ui.recorrido.textContent = "Ver un pedido de punta a punta";
  }

  ui.recorrido.addEventListener("click", () => {
    if (timer) { detener(); return; }
    mostrarPaso(paso >= 0 && paso < PASOS.length - 1 ? paso : 0);
    if (reducido) return;
    ui.recorrido.textContent = "Pausar recorrido";
    timer = setInterval(() => {
      if (paso === PASOS.length - 1) { detener(); return; }
      mostrarPaso(paso + 1);
    }, 4200);
  });
  ui.anterior.addEventListener("click", () => { detener(); mostrarPaso(paso - 1); });
  ui.siguiente.addEventListener("click", () => { detener(); mostrarPaso(paso + 1); });
})();
