(() => {
  "use strict";

  const MAX = 1500;
  const TZ = "America/Bogota";
  const FESTIVOS = new Set([
    "2026-12-08", "2026-12-25",
    "2027-01-01", "2027-01-11", "2027-03-22", "2027-03-25", "2027-03-26",
  ]);

  const $ = (id) => document.getElementById(id);
  const form = $("formulario");
  const campo = $("solicitud");
  const contador = $("contador");
  const boton = $("enviar");
  const aviso = $("aviso");
  const resultado = $("resultado");
  const toast = $("toast");
  const ejemplos = window.EJEMPLOS || [];

  /* ---------- Fechas (para las respuestas de respaldo) ---------- */

  function hoy() {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return new Date(p + "T12:00:00Z");
  }
  const iso = (d) => d.toISOString().slice(0, 10);
  const habil = (d) => d.getUTCDay() % 6 !== 0 && !FESTIVOS.has(iso(d));
  const sumar = (d, n) => { const r = new Date(d); r.setUTCDate(r.getUTCDate() + n); return r; };
  const sigHabil = (d) => { let r = d; while (!habil(r)) r = sumar(r, 1); return r; };
  const largo = (d) => new Intl.DateTimeFormat("es-CO", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);

  function fechasDemo() {
    const h = hoy();
    const finEnero = new Date(Date.UTC(h.getUTCFullYear() + (h.getUTCMonth() >= 1 ? 1 : 0), 0, 29, 12));
    return {
      manana: largo(sigHabil(sumar(h, 1))),
      seguimiento: largo(sigHabil(sumar(h, 3))),
      en3semanas: largo(sigHabil(sumar(h, 21))),
      finEnero: largo(sigHabil(finEnero)),
    };
  }

  /* ---------- Ejemplos ---------- */

  const normal = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const buscarEjemplo = (t) => ejemplos.find((e) => normal(e.texto) === normal(t));

  ejemplos.forEach((e, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ejemplo";
    b.innerHTML = `<span class="ejemplo__num">${String(i + 1).padStart(2, "0")}</span>${e.etiqueta}`;
    b.addEventListener("click", () => {
      campo.value = e.texto;
      actualizarContador();
      ocultarAviso();
      campo.focus();
    });
    $("ejemplos").appendChild(b);
  });

  /* ---------- Formulario ---------- */

  function actualizarContador() {
    const n = campo.value.length;
    contador.textContent = `${n.toLocaleString("es-CO")} / ${MAX.toLocaleString("es-CO")}`;
    contador.classList.toggle("is-cerca", n > MAX * 0.9);
  }
  campo.addEventListener("input", actualizarContador);
  campo.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.requestSubmit();
  });

  function mostrarAviso(texto) { aviso.textContent = texto; aviso.hidden = false; }
  function ocultarAviso() { aviso.hidden = true; }

  function cargando(si) {
    boton.disabled = si;
    boton.classList.toggle("is-cargando", si);
    boton.querySelector(".boton__texto").textContent = si ? "Armando borrador…" : "Armar borrador";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const texto = campo.value.trim();
    ocultarAviso();
    if (!texto) {
      mostrarAviso("Pega primero la solicitud del cliente, o toca uno de los ejemplos.");
      campo.focus();
      return;
    }
    if (texto.length > MAX) {
      mostrarAviso("La solicitud pasa de 1.500 caracteres. Recórtala a lo esencial y vuelve a intentar.");
      return;
    }

    const ejemplo = buscarEjemplo(texto);
    cargando(true);
    pintarEspera();

    try {
      const r = await fetch("api/cotizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto }),
        signal: AbortSignal.timeout(ejemplo ? 30000 : 60000),
      });
      if (r.status === 429 && !ejemplo) {
        limpiarResultado();
        mostrarAviso("Ya hiciste muchas pruebas en la última hora. Espera un rato o prueba con uno de los tres ejemplos.");
        return;
      }
      if (!r.ok) throw new Error(String(r.status));
      const datos = await r.json();
      if (datos.es_solicitud === false) {
        limpiarResultado();
        mostrarAviso(datos.resumen || "Eso no parece una solicitud de material POP o promocional. Pega el mensaje de un cliente pidiendo una cotización.");
        return;
      }
      pintar(datos, "vivo");
    } catch {
      if (ejemplo) {
        pintar(ejemplo.respuesta(fechasDemo()), "muestra");
      } else {
        limpiarResultado();
        mostrarAviso("En este momento la IA en vivo no está disponible. Prueba con uno de los tres ejemplos para ver el resultado completo.");
      }
    } finally {
      cargando(false);
    }
  });

  /* ---------- Render ---------- */

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const marcarPrecio = (s) => esc(s).replace(/\[precio según tabla\]/g, '<mark class="precio">[precio según tabla]</mark>');
  const TITULOS = /^(Lo que entendimos|Alcance|Tiempos|Inversión)$/;
  const documento = (s) =>
    String(s ?? "").split("\n").map((l) => (TITULOS.test(l.trim()) ? `<strong class="documento__titulo">${esc(l.trim())}</strong>` : marcarPrecio(l))).join("\n");

  const CAMPOS = [
    ["pieza", "Pieza"], ["cantidad", "Cantidad"], ["medidas", "Medidas"], ["material", "Material sugerido"],
    ["acabado", "Acabado"], ["ciudad", "Ciudad"], ["entrega", "Fecha de entrega"],
  ];
  const CRM = [
    ["cliente", "Cliente"], ["oportunidad", "Oportunidad"], ["valor", "Valor"], ["etapa", "Etapa"],
    ["siguiente_paso", "Siguiente paso"], ["fecha_siguiente_paso", "Fecha"],
  ];

  let actual = null;

  function limpiarResultado() { resultado.hidden = true; resultado.innerHTML = ""; }

  function pintarEspera() {
    resultado.hidden = false;
    resultado.innerHTML = `
      <div class="espera" aria-busy="true">
        <p class="espera__texto">Leyendo la solicitud, extrayendo datos y redactando la propuesta…</p>
        <div class="esqueleto esqueleto--titulo"></div>
        <div class="esqueleto"></div>
        <div class="esqueleto esqueleto--corto"></div>
        <div class="esqueleto esqueleto--bloque"></div>
      </div>`;
  }

  function bloque(num, titulo, cuerpo, accion = "", clase = "") {
    return `
      <section class="bloque ${clase}" aria-labelledby="b${num}">
        <header class="bloque__cabeza">
          <span class="bloque__num">${String(num).padStart(2, "0")}</span>
          <h2 id="b${num}" class="bloque__titulo">${titulo}</h2>
          ${accion}
        </header>
        <div class="bloque__cuerpo">${cuerpo}</div>
      </section>`;
  }

  function tabla(items) {
    if (!items.length) return `<p class="vacio">No se encontraron piezas en la solicitud.</p>`;
    const cab = CAMPOS.map(([, t]) => `<th scope="col">${t}</th>`).join("");
    const filas = items
      .map((it) => `<tr>${CAMPOS.map(([k, t]) => `<td data-campo="${t}"${/por confirmar/i.test(it[k]) ? ' class="pendiente"' : ""}>${esc(it[k])}</td>`).join("")}</tr>`)
      .join("");
    return `<div class="tabla"><table><thead><tr>${cab}</tr></thead><tbody>${filas}</tbody></table></div>`;
  }

  function pintar(d, modo) {
    actual = d;
    const modoTexto = modo === "vivo" ? "Generado en vivo" : "Respuesta de muestra";
    const preguntas = d.preguntas.length
      ? `<ol class="preguntas">${d.preguntas.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>`
      : `<p class="vacio">La solicitud trae lo necesario para cotizar.</p>`;
    const crm = `<dl class="crm">${CRM.map(([k, t]) => `<div><dt>${t}</dt><dd>${esc(d.crm[k])}</dd></div>`).join("")}</dl>`;

    resultado.innerHTML = `
      <div class="resultado__cabeza">
        <p class="resultado__titulo">Borrador listo para revisar</p>
        <span class="modo modo--${modo}">${modoTexto}</span>
      </div>
      ${bloque(1, "Resumen de la necesidad", `<p class="resumen">${esc(d.resumen)}</p>`)}
      ${bloque(2, "Datos extraídos", tabla(d.items), "", "bloque--ancho")}
      ${bloque(3, "Preguntas que faltan para cotizar bien", preguntas)}
      ${bloque(4, "Borrador de propuesta para el cliente", `<div class="documento">${documento(d.propuesta)}</div>`,
        `<button type="button" class="boton boton--secundario" data-copiar="propuesta">Copiar propuesta</button>`)}
      ${bloque(5, "Registro para el CRM", crm,
        `<button type="button" class="boton boton--secundario" data-copiar="crm">Copiar registro CRM</button>`)}
      ${bloque(6, "Siguiente seguimiento sugerido",
        `<p class="seguimiento__fecha">WhatsApp · ${esc(d.seguimiento.fecha)}</p><p class="seguimiento">${esc(d.seguimiento.mensaje)}</p>`)}
    `;
    resultado.hidden = false;
    resultado.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  /* ---------- Copiar ---------- */

  function textoCRM(c) {
    return CRM.map(([k, t]) => `${t}: ${c[k]}`).join("\n");
  }

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const t = document.createElement("textarea");
      t.value = texto;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
  }

  let toastTimer;
  function avisar(msg) {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  resultado.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copiar]");
    if (!b || !actual) return;
    const cual = b.dataset.copiar;
    await copiar(cual === "crm" ? textoCRM(actual.crm) : actual.propuesta);
    const original = b.textContent;
    b.textContent = "Copiado";
    b.classList.add("is-hecho");
    setTimeout(() => { b.textContent = original; b.classList.remove("is-hecho"); }, 1800);
    avisar(cual === "crm" ? "Registro CRM copiado" : "Propuesta copiada");
  });

  actualizarContador();
})();
