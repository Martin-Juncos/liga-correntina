# Resultados y partidos

**Módulo:** node  
**Estado:** implementada

## Problema

Cargar resultados y consultar los partidos de un equipo. La API usa el fixture en memoria y reinicia los cambios con el servidor.

## Decisiones

- El servidor asigna el siguiente ID a partir del mayor ID en el fixture.
- Fecha entera positiva, equipos existentes y distintos, y goles enteros desde cero.
- Un partido se identifica para duplicados por fecha, local y visitante.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Operador de la liga | Cargar un resultado y consultar los partidos de un equipo | Ver el resultado junto con los partidos anteriores |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Un resultado válido y nuevo | Envío `POST /partidos` | Se guarda y devuelve `201` con el partido y su ID |
| CA-2 | HU-1 | Una entrada inválida o un partido duplicado | Envío `POST /partidos` | Devuelve `400` con `{ "error": "mensaje en español" }` |
| CA-3 | HU-1 | Un equipo existente | Consulto `GET /equipos/{id}/partidos` | Devuelve `200` con sus partidos de local o visitante, ordenados por fecha e ID, o `[]` si no tiene partidos |
| CA-4 | HU-1 | Un equipo desconocido | Consulto `GET /equipos/{id}/partidos` | Devuelve `404` con `{ "error": "mensaje en español" }` |

## Fuera de alcance

- Editar o borrar resultados y persistirlos en disco.
