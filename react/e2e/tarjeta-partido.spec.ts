import { expect, test } from '@playwright/test'

test('HU-1 muestra las tarjetas con ganador, empate o pendiente', async ({ page }) => {
  await page.goto('/')
  const partidos = page.getByRole('region', { name: 'Partidos' })
  const victoria = partidos.getByRole('article', { name: 'Camba Cuá FC vs. River Plate' })
  const empate = partidos.getByRole('article', { name: 'Deportivo Mandiyú vs. Boca Juniors' })
  const pendiente = partidos.getByRole('article', { name: 'Camba Cuá FC vs. Deportivo Mandiyú' })

  await expect(partidos.getByRole('article')).toHaveCount(12)
  await expect(victoria.getByText('2–1', { exact: true })).toBeVisible()
  await expect(victoria.getByText('Ganó Camba Cuá FC')).toBeVisible()
  await expect(empate.getByText('1–1', { exact: true })).toBeVisible()
  await expect(empate.getByText('Empate', { exact: true })).toBeVisible()
  await expect(pendiente.getByText('Pendiente', { exact: true })).toBeVisible()
  await expect(pendiente.getByText(/^\d+–\d+$/)).toHaveCount(0)
})
