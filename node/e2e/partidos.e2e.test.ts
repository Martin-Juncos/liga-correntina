import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, expect, it } from 'vitest'
import { app } from '../src/app.js'

let servidor: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((resolve, reject) => {
    servidor = app.listen(0, '127.0.0.1', error => error ? reject(error) : resolve())
  })
  const { port } = servidor.address() as AddressInfo
  url = `http://127.0.0.1:${port}`
})

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    servidor.close(error => error ? reject(error) : resolve())
  })
})

it('HU-1 carga un resultado y lo recupera al consultar el equipo', async () => {
  const resultado = {
    fecha: 10, local: 'camba-cua', visitante: 'river', golesLocal: 3, golesVisitante: 0,
  }
  const carga = await fetch(`${url}/partidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(resultado),
  })
  const consulta = await fetch(`${url}/equipos/${resultado.local}/partidos`)

  expect(carga.status).toBe(201)
  const partido = await carga.json()
  expect(partido).toEqual({ ...resultado, id: expect.any(Number) })
  expect(consulta.status).toBe(200)
  expect(await consulta.json()).toContainEqual(partido)
})
