# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Probar la API

Desde `node/`, ejecutá `npm run dev`. En otra terminal, cargá un resultado y consultá el equipo:

```bash
curl -i http://localhost:3000/partidos -H 'Content-Type: application/json' -d '{"fecha":10,"local":"camba-cua","visitante":"river","golesLocal":3,"golesVisitante":0}'
curl -i http://localhost:3000/equipos/camba-cua/partidos
```

La carga devuelve `201` con el partido y su ID. La consulta devuelve `200` e incluye ese partido.
Ejecutá `npm test` y `npm run e2e` para comprobar la API.
