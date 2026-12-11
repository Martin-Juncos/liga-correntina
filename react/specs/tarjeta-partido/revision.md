# Revisión de React

- **HU-1 cumplida.** `e2e/tarjeta-partido.spec.ts` comprueba las 12 tarjetas y los estados victoria, empate y pendiente en Chromium.
- **CA-1 cumplido.** `TarjetaPartido.test.tsx` verifica el orden y los nombres de todas las tarjetas y la fecha de la primera. La fecha de cada tarjeta se toma del partido.
- **CA-2 y CA-3 cumplidos.** El mismo archivo comprueba el marcador y el texto visible para victoria local, visitante y empate.
- **CA-4 cumplido para el caso del fixture.** La prueba cubre ambos goles ausentes. El componente también contempla un solo gol ausente, caso sin prueba específica.
- **Flujo.** T1–T5 marcadas. Codex revisó la pantalla a pedido del alumno, que dio el OK antes de escribir el E2E.
- **Estándares y alcance.** TypeScript estricto, props tipadas, claves estables, estados visibles y pruebas por rol. Se usaron dos archivos de código porque el README del módulo pide el componente y su integración en `App.tsx`. No se encontró código escrito solo para satisfacer las pruebas ni cambios fuera de React.
- **Verificación.** 6 pruebas de Vitest, 2 E2E y compilación en verde.
