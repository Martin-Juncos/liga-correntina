# Tarjeta de partido

**Módulo:** react  
**Estado:** implementada

## Problema

Mostrar cada partido de la liga y permitir que se reconozca el resultado de un vistazo.

## Decisiones

- Usar los datos locales y respetar el orden del archivo. Mostrar los nombres completos, primero el local.
- Indicar cada estado con texto visible. El color puede reforzarlo.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Seguidor de la liga | Ver una tarjeta por partido | Saber el resultado o si está pendiente |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Los partidos del archivo local | Abro la pantalla principal | Hay una tarjeta por partido en orden, con fecha y nombres, local primero |
| CA-2 | HU-1 | Un partido con ganador | Veo su tarjeta | Muestra el marcador y «Ganó {nombre}», gane el local o el visitante |
| CA-3 | HU-1 | Un partido empatado | Veo su tarjeta | Muestra el marcador y «Empate» |
| CA-4 | HU-1 | Un partido al que le falta algún valor de goles | Veo su tarjeta | Muestra «Pendiente» y omite el marcador |

## Fuera de alcance

- Carga y edición de resultados, filtros e integración con la API.
