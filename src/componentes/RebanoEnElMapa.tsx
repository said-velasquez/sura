// El rebaño del lote sobre el mapa: los seguidores (puntos blancos) y los líderes con su nombre, en
// las posiciones de 1.0 en Figma pasadas a coordenadas del terreno (src/datos/posiciones.json). Cada
// marcador se coloca por su centro, así que no se descoloca al mover el mapa. Con Solo líderes
// encendido, solo se ven los líderes (1.1). L-04 solo sale si en el alta se añadió el collar por número
// de serie (SCRUM-220).
import posiciones from '../datos/posiciones.json'
import type { Coordenadas } from '../estado/mapa'
import { EnElMapa } from './CapaDelMapa'
import MarcadorDeLider from './MarcadorDeLider'
import MarcadorDeSeguidor from './MarcadorDeSeguidor'

const seguidores = posiciones.seguidores as Coordenadas[]
const lideres = Object.entries(posiciones.lideres) as [string, Coordenadas][]

/** Centro del círculo de cada líder, en coordenadas (la ruta arranca del más cercano). */
export const centrosDeLideres = (cuantos = 3): Coordenadas[] => lideres.slice(0, cuantos).map(([, centro]) => centro)

/** Todo el rebaño (seguidores y líderes), para centrar el mapa en él. */
export const rebanoCompleto = (cuantos = 3): Coordenadas[] => [...seguidores, ...centrosDeLideres(cuantos)]

type Props = {
  soloLideres?: boolean
  /** Cuántos líderes tiene el lote (se dibujan los primeros). */
  lideres?: number
  /** Líder marcado como Seleccionado (1.5: L-02, el líder del arete separado). */
  seleccionado?: string
}

export default function RebanoEnElMapa({ soloLideres = false, lideres: cuantos = 3, seleccionado }: Props) {
  return (
    <>
      {!soloLideres &&
        seguidores.map((centro) => (
          <EnElMapa key={centro.join()} en={centro}>
            <MarcadorDeSeguidor />
          </EnElMapa>
        ))}
      {lideres.slice(0, cuantos).map(([nombre, centro]) => (
        <EnElMapa key={nombre} en={centro}>
          <MarcadorDeLider nombre={nombre} estado={nombre === seleccionado ? 'Seleccionado' : 'Normal'} />
        </EnElMapa>
      ))}
    </>
  )
}
