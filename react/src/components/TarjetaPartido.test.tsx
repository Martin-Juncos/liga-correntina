import { render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from '../App'
import equipos from '../data/equipos.json'
import partidos from '../data/partidos.json'

function obtenerTarjeta(encuentro: string) {
  return within(screen.getByRole('article', { name: encuentro }))
}

it('CA-1 muestra todos los partidos en orden, con sus nombres y fecha', () => {
  render(<App />)
  const tarjetas = screen.getAllByRole('article')
  const nombres = new Map(equipos.map(equipo => [equipo.id, equipo.nombre]))
  const titulos = partidos.map(partido =>
    `${nombres.get(partido.local)} vs. ${nombres.get(partido.visitante)}`,
  )

  expect(tarjetas.map(tarjeta => within(tarjeta).getByRole('heading').textContent))
    .toEqual(titulos)
  expect(within(tarjetas[0]).getByText('Fecha 1')).toBeVisible()
})

it.each([
  ['Camba Cuá FC vs. River Plate', '2–1', 'Ganó Camba Cuá FC'],
  ['Curupay vs. Sportivo', '0–2', 'Ganó Sportivo'],
])('CA-2 muestra el marcador y el ganador de %s', (encuentro, marcador, estado) => {
  render(<App />)
  const tarjeta = obtenerTarjeta(encuentro)

  expect(tarjeta.getByText(marcador)).toBeVisible()
  expect(tarjeta.getByText(estado)).toBeVisible()
})

it('CA-3 muestra el marcador y el estado de empate', () => {
  render(<App />)
  const tarjeta = obtenerTarjeta('Deportivo Mandiyú vs. Boca Juniors')

  expect(tarjeta.getByText('1–1')).toBeVisible()
  expect(tarjeta.getByText('Empate')).toBeVisible()
})

it('CA-4 muestra Pendiente y omite el marcador si faltan goles', () => {
  render(<App />)
  const tarjeta = obtenerTarjeta('Camba Cuá FC vs. Deportivo Mandiyú')

  expect(tarjeta.getByText('Pendiente')).toBeVisible()
  expect(tarjeta.queryByText(/^\d+\s*[–-]\s*\d+$/)).not.toBeInTheDocument()
})
