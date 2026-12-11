import type { CSSProperties } from 'react'
import type { Partido } from '../types'

type TarjetaPartidoProps = {
  partido: Partido
  nombreLocal: string
  nombreVisitante: string
}

const ESTILO_TARJETA: CSSProperties = {
  border: '1px solid #cbd5e1',
  borderRadius: '0.75rem',
  padding: '1rem',
  background: '#f8fafc',
  color: '#172033',
}

function describirResultado({ partido, nombreLocal, nombreVisitante }: TarjetaPartidoProps) {
  const { golesLocal, golesVisitante } = partido
  if (golesLocal === null || golesVisitante === null) return { estado: 'Pendiente' }

  const marcador = `${golesLocal}–${golesVisitante}`
  if (golesLocal === golesVisitante) return { marcador, estado: 'Empate' }

  const ganador = golesLocal > golesVisitante ? nombreLocal : nombreVisitante
  return { marcador, estado: `Ganó ${ganador}` }
}

export function TarjetaPartido(props: TarjetaPartidoProps) {
  const { partido, nombreLocal, nombreVisitante } = props
  const tituloId = `partido-${partido.id}`
  const { estado, marcador } = describirResultado(props)

  return (
    <article aria-labelledby={tituloId} style={ESTILO_TARJETA}>
      <small>Fecha {partido.fecha}</small>
      <h3 id={tituloId}>{nombreLocal} vs. {nombreVisitante}</h3>
      {marcador && <p>{marcador}</p>}
      <strong>{estado}</strong>
    </article>
  )
}
