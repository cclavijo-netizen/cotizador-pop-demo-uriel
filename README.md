# cotizador-pop-demo-uriel

Página pública para Uriel Saenz (ENSŌ). La asesoría va primero y la plataforma después, como prueba:

1. **Héroe:** la asesoría estratégica de 4 meses, con el llamado a escribir y los hechos clave (4 meses, 2 semanas, día 30, +20 %).
2. **Lo que nos contaste:** su dolor en sus palabras y dos datos de Salesforce State of Sales 2026.
3. **La asesoría:** qué entrega, «solo la plataforma» frente a «con la asesoría», el proceso en 4 pasos, la garantía del día 30 y el equipo (Camilo, Mateo y Natalia).
4. **El cerebro:** mapa interactivo de los seis agentes, recorrido de un pedido y la comparación «Hoy / Con ENSŌ».
5. **Pruébalo:** el Cotizador POP en vivo (o con respuestas de respaldo).
6. **Cierre:** llamado a escribir a cclavijo@beenso.com.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | La página (estática, sin build). |
| `img/` | Fotos de Camilo y Mateo (560 px). |
| `cerebro.js` | El mapa de agentes y el recorrido. Los textos están en `AGENTES` y `PASOS`. |
| `ejemplos.js` | Los 3 ejemplos y sus respuestas de respaldo escritas a mano. |
| `api/cotizar.js` | Función de servidor que llama a la API de Anthropic. La clave nunca llega al navegador. |
| `vercel.json` | Le da hasta 60 s a la función. |

## Publicar en Vercel

1. Importa el repositorio en Vercel. No hay que configurar framework ni comando de build: Vercel publica la página y la carpeta `api/` sola.
2. En **Settings → Environment Variables** agrega:
   - `ANTHROPIC_API_KEY` = tu clave de Anthropic (obligatoria para el modo en vivo).
   - `ANTHROPIC_MODEL` = opcional; por defecto `claude-sonnet-5-5`.
3. Vuelve a desplegar (**Deployments → Redeploy**) para que tome la clave.
4. Comprueba: abre `https://TU-URL/api/cotizar` y debe decir `{"ok":true,"ia":true}`.

## Modo respaldo

Si no hay clave, la API falla o tarda más de 30 s, los 3 ejemplos muestran su respuesta preparada (con la etiqueta «Respuesta de muestra»). Un texto libre muestra un aviso amable y sugiere probar un ejemplo. La página también funciona como sitio estático puro (sin `api/`): solo con los ejemplos.

## Cambiar los ejemplos

Edita `ejemplos.js`. Cada ejemplo tiene `etiqueta` (el texto del botón), `texto` (lo que se carga en el campo) y `respuesta(f)` (la respuesta de respaldo). Las fechas de `f` se calculan desde hoy en Bogotá, con fines de semana y festivos: `f.manana`, `f.seguimiento`, `f.en3semanas`, `f.finEnero`. Si cambias `texto`, el respaldo se activa solo cuando el campo coincide con ese texto (se ignoran mayúsculas, tildes y puntuación).

## Límites

- 1.500 caracteres por solicitud.
- 20 solicitudes por IP por hora (en memoria de cada instancia: es un límite simple, no un control estricto).
- El agente nunca pone precios: escribe `[precio según tabla]`, y el servidor reemplaza cualquier cifra en moneda que se cuele.
