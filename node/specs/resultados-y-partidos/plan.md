# Plan de resultados y partidos

**Módulo:** node  
**Spec:** `spec.md`

## Archivo de código

- `node/src/app.ts`

## Enfoque

- Validar el resultado y los equipos antes de agregarlo al fixture.
- Filtrar el fixture por local o visitante y ordenar el resultado por fecha e ID.
- Probar las rutas con Vitest y Supertest. Tras el OK manual, ejecutar un E2E de carga y consulta.

## Estándares que aplican

- TypeScript estricto, handlers cortos y respuestas JSON. Incluye el estándar de pruebas de errores de Node.

## Riesgos y casos borde

- Las pruebas que modifican el fixture deben restaurarlo para conservar su independencia.
