# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Probar las tarjetas

Desde `react/`, ejecutá `npm run dev` y abrí la URL que aparece en la terminal.
En **Partidos** se muestran la fecha, los equipos y el marcador, con el ganador o el texto «Empate».
Los partidos sin goles cargados muestran «Pendiente».
Ejecutá `npm test` para las pruebas de componentes y `npm run e2e` para la prueba en el navegador.
