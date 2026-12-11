# Revisión de Node

- **HU-1 cumplida.** `e2e/partidos.e2e.test.ts` carga un resultado y lo recupera por HTTP.
- **CA-1 y CA-2 cumplidos en los casos probados.** `tests/partidos.test.ts` verifica el alta con ID, las entradas inválidas y el duplicado.
- **CA-3 y CA-4 cumplidos en los casos probados.** El mismo archivo verifica local y visitante, orden, lista vacía y error de equipo desconocido.
- **Flujo.** T1–T5 están marcadas. Codex ejecutó la prueba manual por pedido del alumno, que dio el OK antes de escribir el E2E.
- **Estándares y alcance.** TypeScript estricto, handlers dentro del límite y un E2E nuevo. Los cambios funcionales están en `src/app.ts`, según el README del módulo. No se encontró código exclusivo para satisfacer los tests.
- **Hallazgos menores.** Los tests de error verifican el estado y la estructura, pero aceptan cualquier cadena como mensaje. Faltan casos de campos omitidos y JSON malformado. Los booleanos `existeEquipo` y `existePartido` se apartan de los prefijos del estándar general.
- **Verificación.** 11 pruebas de `npm test`, 2 de `npm run e2e` y `npm run typecheck` en verde.
