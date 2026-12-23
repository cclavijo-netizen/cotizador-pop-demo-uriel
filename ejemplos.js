/*
 * Ejemplos precargados y respuestas de respaldo.
 *
 * - `texto` es lo que se carga en el área de texto al tocar el botón.
 * - `respuesta(f)` es la respuesta escrita a mano que se muestra si la IA no
 *   está disponible (sin clave, error o demora). Recibe `f`, un objeto con las
 *   fechas ya calculadas desde hoy (ver app.js → fechasDemo).
 *
 * Para cambiar un ejemplo: edita `etiqueta`, `texto` y su `respuesta`.
 * Mantén la misma forma de objeto: la página la pinta igual que la de la IA.
 */
window.EJEMPLOS = [
  {
    id: "exhibidores",
    etiqueta: "Exhibidores para lanzamiento",
    texto:
      "Hola, necesitamos 20 exhibidores de piso en cartón para lanzamiento de una bebida en 15 almacenes Éxito, entrega en 3 semanas",
    respuesta: (f) => ({
      es_solicitud: true,
      resumen:
        "Una marca de bebidas lanza producto y necesita 20 exhibidores de piso en cartón para ponerlos en 15 almacenes Éxito. El plazo es corto (3 semanas, " +
        f.en3semanas +
        ") y cae en temporada de fin de año, así que conviene cerrar arte y medidas esta misma semana para reservar producción.",
      items: [
        {
          pieza: "Exhibidor de piso autoportante",
          cantidad: "20 und",
          medidas: "Por confirmar · ref. 40 × 30 × 160 cm, 4 bandejas",
          material: "Cartón corrugado doble pared (flauta BC)",
          acabado: "Impresión litográfica, laminado mate, troquelado y plegado",
          ciudad: "15 almacenes Éxito · ciudades por confirmar",
          entrega: f.en3semanas,
        },
      ],
      preguntas: [
        "¿Tienes el arte final o lo desarrollamos nosotros? ¿Cuántas caras van impresas?",
        "¿Qué medidas y peso tiene la bebida y cuántas unidades debe cargar cada bandeja?",
        "¿Cómo se reparten los 20 exhibidores entre los 15 almacenes y en qué ciudades están?",
        "¿Entregamos en una bodega central o en cada almacén, armados y con su ficha técnica para la cadena?",
      ],
      propuesta:
        "Hola, [nombre del contacto]:\n\n" +
        "Gracias por pensar en nosotros para el lanzamiento. Te comparto el alcance para que lo revises con tu equipo.\n\n" +
        "Lo que entendimos\n" +
        "Necesitas 20 exhibidores de piso en cartón para ubicar la nueva bebida en 15 almacenes Éxito, listos en 3 semanas.\n\n" +
        "Alcance\n" +
        "• 20 exhibidores de piso autoportantes en cartón corrugado doble pared, con 4 bandejas de carga.\n" +
        "• Impresión litográfica full color con laminado mate, troquelado y plegado para armado rápido en punto de venta.\n" +
        "• Prototipo en blanco para validar medidas y resistencia con tu producto antes de imprimir.\n" +
        "• Ficha técnica de cada exhibidor para el ingreso a la cadena.\n\n" +
        "Tiempos\n" +
        "• Prototipo: 3 días hábiles después de recibir medidas del producto.\n" +
        "• Producción: 8 a 10 días hábiles después de aprobar arte y prototipo.\n" +
        "• Entrega: " +
        f.en3semanas +
        ", si aprobamos arte a más tardar el " +
        f.manana +
        ".\n\n" +
        "Inversión\n" +
        "• 20 exhibidores de piso: [precio según tabla]\n" +
        "• Distribución a los 15 almacenes (opcional): [precio según tabla]\n\n" +
        "Para confirmarte fecha necesito el arte (o el brief para diseñarlo), las medidas del producto y la lista de almacenes.\n\n" +
        "Quedo atento para ajustar lo que necesites.\n\n" +
        "[Tu nombre]\n[Tu cargo] · [Teléfono]",
      crm: {
        cliente: "Marca de bebidas · por confirmar",
        oportunidad: "Exhibidores de piso · lanzamiento en 15 almacenes Éxito",
        valor: "Por definir",
        etapa: "Cotización en preparación",
        siguiente_paso: "Enviar propuesta y pedir arte, medidas del producto y lista de almacenes",
        fecha_siguiente_paso: f.manana,
      },
      seguimiento: {
        fecha: f.seguimiento,
        mensaje:
          "Hola, [nombre]. ¿Pudiste revisar la propuesta de los exhibidores para el lanzamiento? Para llegar a tiempo a los 15 almacenes necesito el arte y las medidas del producto esta semana. ¿Te llamo 10 minutos y lo cerramos?",
      },
    }),
  },
  {
    id: "promocionales",
    etiqueta: "Esferos y termos para convención",
    texto: "Cotízame 500 esferos y 300 termos con logo para convención de ventas en febrero",
    respuesta: (f) => ({
      es_solicitud: true,
      resumen:
        "Una empresa necesita 800 artículos promocionales con su logo para una convención de ventas en febrero de 2027: 500 esferos y 300 termos. Hay tiempo, pero los termos de buena gama suelen depender de inventario, así que vale la pena separar unidades en enero.",
      items: [
        {
          pieza: "Esfero con logo",
          cantidad: "500 und",
          medidas: "Estándar · área de marca aprox. 4 × 0,8 cm",
          material: "Metálico de clic o plástico con grip",
          acabado: "Grabado láser (metálico) o tampografía a 1 tinta",
          ciudad: "Por confirmar",
          entrega: "Antes de la convención · " + f.finEnero,
        },
        {
          pieza: "Termo con logo",
          cantidad: "300 und",
          medidas: "500 ml · área de marca aprox. 5 × 5 cm",
          material: "Acero inoxidable doble pared",
          acabado: "Grabado láser + caja individual",
          ciudad: "Por confirmar",
          entrega: "Antes de la convención · " + f.finEnero,
        },
      ],
      preguntas: [
        "¿Qué fecha exacta y en qué ciudad es la convención? ¿Entregamos en tu oficina o en el evento?",
        "¿Tienes el logo en vector (AI, PDF o SVG) y en qué colores debe ir?",
        "¿Qué gama buscas: económica, media o premium? Así te mostramos 2 o 3 referencias por artículo.",
        "¿Los quieres en empaque individual o en kit, con tarjeta o mensaje de la convención?",
      ],
      propuesta:
        "Hola, [nombre del contacto]:\n\n" +
        "Gracias por escribirnos. Te dejo una primera propuesta para los regalos de la convención de ventas.\n\n" +
        "Lo que entendimos\n" +
        "Necesitas 500 esferos y 300 termos marcados con tu logo, listos antes de la convención de febrero.\n\n" +
        "Alcance\n" +
        "• 500 esferos con logo, en dos opciones para que elijas: metálico con grabado láser o plástico con tampografía.\n" +
        "• 300 termos en acero inoxidable de 500 ml, doble pared, con grabado láser y caja individual.\n" +
        "• Muestra física de cada artículo con tu logo antes de la producción total.\n" +
        "• Empaque por cajas rotuladas, listo para repartir en el evento.\n\n" +
        "Tiempos\n" +
        "• Muestras: 4 días hábiles después de recibir el logo.\n" +
        "• Producción y marcación: 8 a 12 días hábiles después de aprobar muestras.\n" +
        "• Entrega sugerida: " +
        f.finEnero +
        ", con margen antes de la convención.\n\n" +
        "Inversión\n" +
        "• 500 esferos marcados: [precio según tabla]\n" +
        "• 300 termos marcados con caja: [precio según tabla]\n\n" +
        "Si me confirmas fecha, ciudad y la gama que prefieres, te envío las referencias con fotos y separo las unidades.\n\n" +
        "Un saludo,\n\n" +
        "[Tu nombre]\n[Tu cargo] · [Teléfono]",
      crm: {
        cliente: "Por confirmar",
        oportunidad: "Artículos promocionales · convención de ventas febrero 2027",
        valor: "Por definir",
        etapa: "Cotización en preparación",
        siguiente_paso: "Enviar propuesta con referencias por gama y pedir logo en vector",
        fecha_siguiente_paso: f.manana,
      },
      seguimiento: {
        fecha: f.seguimiento,
        mensaje:
          "Hola, [nombre]. Te escribo por los esferos y termos de la convención. ¿Ya elegiste la gama? Si me confirmas esta semana, separo las 300 unidades de termo antes de que se mueva el inventario de enero.",
      },
    }),
  },
  {
    id: "vinilos",
    etiqueta: "Vinilos y rompetráficos para droguerías",
    texto:
      "Requerimos 8 vinilos para vitrina 2x1.5 m y 40 rompetráficos para cadena de droguerías en Medellín y Cali",
    respuesta: (f) => ({
      es_solicitud: true,
      resumen:
        "Una cadena de droguerías necesita vestir puntos de venta en Medellín y Cali: 8 vinilos de vitrina de 2 × 1,5 m y 40 rompetráficos. No dice fecha ni si incluye instalación, y eso cambia el alcance, porque son dos ciudades.",
      items: [
        {
          pieza: "Vinilo para vitrina",
          cantidad: "8 und",
          medidas: "200 × 150 cm",
          material: "Vinilo adhesivo impreso o microperforado (visión de un solo lado)",
          acabado: "Impresión digital, laminado UV, corte a medida e instalación",
          ciudad: "Medellín y Cali",
          entrega: "Por confirmar",
        },
        {
          pieza: "Rompetráfico",
          cantidad: "40 und",
          medidas: "Por confirmar · ref. 20 × 30 cm",
          material: "PVC espumado 3 mm o cartulina plastificada",
          acabado: "Impresión doble cara, troquel y pestaña para góndola",
          ciudad: "Medellín y Cali",
          entrega: "Por confirmar",
        },
      ],
      preguntas: [
        "¿Cuántas vitrinas y rompetráficos van en cada ciudad, y en qué direcciones?",
        "¿Incluimos la instalación? ¿En qué horario se puede instalar en las droguerías?",
        "¿Las vitrinas necesitan dejar ver hacia afuera (microperforado) o el vinilo va con fondo total?",
        "¿Para qué fecha deben estar instalados y ya tienes los artes listos?",
      ],
      propuesta:
        "Hola, [nombre del contacto]:\n\n" +
        "Gracias por contarnos de la campaña. Te comparto el alcance para las droguerías de Medellín y Cali.\n\n" +
        "Lo que entendimos\n" +
        "Necesitas 8 vinilos para vitrina de 2 × 1,5 m y 40 rompetráficos para tus puntos en las dos ciudades.\n\n" +
        "Alcance\n" +
        "• 8 vinilos de 200 × 150 cm en impresión digital con laminado UV, en adhesivo de fondo total o microperforado según la vitrina.\n" +
        "• 40 rompetráficos impresos a doble cara, troquelados y con pestaña para fijar en góndola.\n" +
        "• Prueba de color antes de imprimir.\n" +
        "• Instalación de los vinilos en cada droguería (opcional), con registro fotográfico por punto.\n\n" +
        "Tiempos\n" +
        "• Producción: 5 a 7 días hábiles después de aprobar artes.\n" +
        "• Instalación: 2 a 3 días hábiles por ciudad, según la ruta de puntos.\n\n" +
        "Inversión\n" +
        "• 8 vinilos para vitrina: [precio según tabla]\n" +
        "• 40 rompetráficos: [precio según tabla]\n" +
        "• Instalación en Medellín y Cali (opcional): [precio según tabla]\n\n" +
        "Con la lista de puntos por ciudad y la fecha de salida de la campaña te confirmo el cronograma completo.\n\n" +
        "Quedo atento,\n\n" +
        "[Tu nombre]\n[Tu cargo] · [Teléfono]",
      crm: {
        cliente: "Cadena de droguerías · por confirmar",
        oportunidad: "Vinilos de vitrina y rompetráficos · Medellín y Cali",
        valor: "Por definir",
        etapa: "Cotización en preparación",
        siguiente_paso: "Enviar propuesta y pedir lista de puntos por ciudad, fecha e instalación",
        fecha_siguiente_paso: f.manana,
      },
      seguimiento: {
        fecha: f.seguimiento,
        mensaje:
          "Hola, [nombre]. ¿Cómo vas con la propuesta de vinilos y rompetráficos para Medellín y Cali? Si me compartes la lista de droguerías, te armo la ruta de instalación y te confirmo fechas.",
      },
    }),
  },
];
