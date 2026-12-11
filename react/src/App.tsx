import type { CSSProperties } from 'react'
import { ListaEquipos } from './components/ListaEquipos'
import { TarjetaPartido } from './components/TarjetaPartido'
import equipos from './data/equipos.json'
import partidos from './data/partidos.json'

const nombresPorId = new Map(equipos.map(equipo => [equipo.id, equipo.nombre]))
const ESTILO_PARTIDOS: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
  gap: '1rem',
}

export function App() {
  return (
    <main>
      <h1>Liga Correntina</h1>
      <ListaEquipos equipos={equipos} />
      <section aria-labelledby="partidos">
        <h2 id="partidos">Partidos</h2>
        <div style={ESTILO_PARTIDOS}>
          {partidos.map(partido => (
            <TarjetaPartido key={partido.id} partido={partido}
              nombreLocal={nombresPorId.get(partido.local) ?? partido.local}
              nombreVisitante={nombresPorId.get(partido.visitante) ?? partido.visitante} />
          ))}
        </div>
      </section>
    </main>
  )
}
