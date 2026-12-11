import express, { type ErrorRequestHandler } from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

type Partido = (typeof fixture)[number]
type Resultado = Omit<Extract<Partido, { golesLocal: number }>, 'id'>

const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0
const ERROR_ENTRADA = 'El resultado del partido es inválido'
const ERROR_DUPLICADO = 'Ya existe un partido con esa fecha y esos equipos'
const ERROR_EQUIPO = 'El equipo no existe'

function existeEquipo(id: unknown): id is string {
  return equipos.some(equipo => equipo.id === id)
}

function esEnteroDesde(valor: unknown, minimo: number): valor is number {
  return typeof valor === 'number' && Number.isSafeInteger(valor) && valor >= minimo
}

function validarResultado(body: unknown): Resultado | undefined {
  if (typeof body !== 'object' || body === null) return

  const { fecha, local, visitante, golesLocal, golesVisitante } = body as Partial<Resultado>
  if (!esEnteroDesde(fecha, FECHA_MINIMA) ||
      !existeEquipo(local) || !existeEquipo(visitante) || local === visitante ||
      !esEnteroDesde(golesLocal, GOLES_MINIMOS) ||
      !esEnteroDesde(golesVisitante, GOLES_MINIMOS)) return

  return { fecha, local, visitante, golesLocal, golesVisitante }
}

function existePartido({ fecha, local, visitante }: Resultado): boolean {
  return fixture.some(partido =>
    partido.fecha === fecha && partido.local === local && partido.visitante === visitante,
  )
}

function guardarPartido(resultado: Resultado): Partido {
  const ultimoId = fixture.reduce((maximo, partido) => Math.max(maximo, partido.id), 0)
  const partido = { id: ultimoId + 1, ...resultado }
  fixture.push(partido)
  return partido
}

function buscarPartidos(id: string): Partido[] {
  return fixture
    .filter(partido => partido.local === id || partido.visitante === id)
    .sort((primero, segundo) => primero.fecha - segundo.fecha || primero.id - segundo.id)
}

app.post('/partidos', (req, res) => {
  const resultado = validarResultado(req.body)
  if (!resultado) return res.status(400).json({ error: ERROR_ENTRADA })
  if (existePartido(resultado)) return res.status(400).json({ error: ERROR_DUPLICADO })

  return res.status(201).json(guardarPartido(resultado))
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!existeEquipo(id)) return res.status(404).json({ error: ERROR_EQUIPO })

  return res.status(200).json(buscarPartidos(id))
})

const responderJsonInvalido: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (error instanceof SyntaxError && 'type' in error && error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: ERROR_ENTRADA })
  }

  return next(error)
}

app.use('/partidos', responderJsonInvalido)
