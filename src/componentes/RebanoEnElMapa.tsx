// El rebaño del lote sobre el mapa: los seguidores (puntos blancos) y los líderes con su nombre, en
// las posiciones de 1.0 en Figma (src/datos/posiciones.json). Con Solo líderes encendido, solo se
// ven los líderes (1.1).
import posiciones from '../datos/posiciones.json'
import { EnElMapa } from './CapaDelMapa'
import MarcadorDeLider from './MarcadorDeLider'
import MarcadorDeSeguidor from './MarcadorDeSeguidor'
import type { Punto } from '../estado/useSura'

/** Centro del círculo de cada líder en la capa del mapa (el marcador mide 36 px). */
export const centrosDeLideres = (lideres = 3): Punto[] =>
  Object.values(posiciones.lideres)
    .slice(0, lideres)
    .map(([x, y]) => [x, y + 18])

type Props = {
  soloLideres?: boolean
  /** Cuántos líderes tiene el lote (se dibujan los primeros). */
  lideres?: number
  /** Líder marcado como Seleccionado (1.5: L-02, el líder del arete separado). */
  seleccionado?: string
}

export default function RebanoEnElMapa({ soloLideres = false, lideres = 3, seleccionado }: Props) {
  const marcadores = Object.entries(posiciones.lideres).slice(0, lideres)
  return (
    <>
      {!soloLideres &&
        posiciones.seguidores.map(([x, y]) => (
          <EnElMapa key={`${x}-${y}`} x={x} y={y}>
            <MarcadorDeSeguidor />
          </EnElMapa>
        ))}
      {marcadores.map(([nombre, [x, y]]) => (
        <EnElMapa key={nombre} x={x} y={y} centrado>
          <MarcadorDeLider nombre={nombre} estado={nombre === seleccionado ? 'Seleccionado' : 'Normal'} />
        </EnElMapa>
      ))}
    </>
  )
}
