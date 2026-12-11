import request from 'supertest'
import { afterEach, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const partidosIniciales = [...fixture]
const resultado = {
  fecha: 10,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 3,
  golesVisitante: 0,
}

afterEach(() => {
  fixture.splice(0, fixture.length, ...partidosIniciales)
})

it('CA-1 guarda un resultado y devuelve el partido con su ID', async () => {
  const id = Math.max(...fixture.map(partido => partido.id)) + 1
  const respuesta = await request(app).post('/partidos').send(resultado)

  expect(respuesta.status).toBe(201)
  expect(respuesta.body).toEqual({ id, ...resultado })
  expect(fixture).toContainEqual(respuesta.body)
})

it.each([
  { ...resultado, fecha: 0 },
  { ...resultado, golesLocal: -1 },
  { ...resultado, golesVisitante: 0.5 },
  { ...resultado, visitante: 'desconocido' },
  { ...resultado, visitante: resultado.local },
  { ...resultado, fecha: 1 },
])('CA-2 rechaza el resultado inválido o duplicado %j', async (entrada) => {
  const respuesta = await request(app).post('/partidos').send(entrada)

  expect(respuesta.status).toBe(400)
  expect(respuesta.body).toEqual({ error: expect.any(String) })
  expect(fixture).toEqual(partidosIniciales)
})

it.each([
  { equipo: 'camba-cua', ids: [3, 4, 8] },
  { equipo: 'boca', ids: [] },
])('CA-3 lista los partidos de $equipo en orden', async ({ equipo, ids }) => {
  fixture.splice(0, fixture.length,
    { id: 8, ...resultado },
    { id: 4, ...resultado, fecha: 2 },
    { id: 3, ...resultado, fecha: 2, local: 'river', visitante: 'camba-cua' },
  )
  const respuesta = await request(app).get('/equipos/' + equipo + '/partidos')

  expect(respuesta.status).toBe(200)
  expect(respuesta.body.map((partido: { id: number }) => partido.id)).toEqual(ids)
})

it('CA-4 rechaza la consulta para un equipo desconocido', async () => {
  const respuesta = await request(app).get('/equipos/desconocido/partidos')

  expect(respuesta.status).toBe(404)
  expect(respuesta.body).toEqual({ error: expect.any(String) })
})
