// El rebaño del lote sobre el mapa: los seguidores (puntos blancos) y los líderes con su nombre, en
// las posiciones de 1.0 en Figma pasadas a coordenadas del terreno (src/datos/posiciones.json). Cada
// marcador se coloca por su centro, así que no se descoloca al mover el mapa. Con Solo líderes
// encendido, solo se ven los líderes (1.1). L-04 solo sale si en el alta se añadió el collar por número
// de serie (SCRUM-220).
// SCRUM-223: los líderes van sin el nombre debajo (lo dice su etiqueta accesible). Donde se puede
// abrir su hoja (onTocarLider), cada líder es además un botón para el teclado; con el dedo o el ratón,
// el toque lo recoge la superficie del mapa y liderEn dice qué líder hay debajo.
import posiciones from '../datos/posiciones.json'
import { aPixel, type Coordenadas, type Punto } from '../estado/mapa'
import { EnElMapa } from './CapaDelMapa'
import MarcadorDeLider from './MarcadorDeLider'
import MarcadorDeSeguidor from './MarcadorDeSeguidor'
import estilos from './RebanoEnElMapa.module.css'

const seguidores = posiciones.seguidores as Coordenadas[]
const lideres = Object.entries(posiciones.lideres) as [string, Coordenadas][]

/** Centro del círculo de cada líder, en coordenadas (la ruta arranca del más cercano). */
export const centrosDeLideres = (cuantos = 3): Coordenadas[] => lideres.slice(0, cuantos).map(([, centro]) => centro)

/** Todo el rebaño (seguidores y líderes), para centrar el mapa en él. */
export const rebanoCompleto = (cuantos = 3): Coordenadas[] => [...seguidores, ...centrosDeLideres(cuantos)]

/** Zona táctil de cada líder: 48 px de diámetro alrededor del centro de su círculo. */
const RADIO_TACTIL = 24

/** El líder que hay bajo ese píxel (el más cercano en 24 px), o null. */
export function liderEn([x, y]: Punto, cuantos = 3): string | null {
  let elegido: string | null = null
  let menor = RADIO_TACTIL
  for (const [nombre, centro] of lideres.slice(0, cuantos)) {
    const [px, py] = aPixel(centro)
    const d = Math.hypot(px - x, py - y)
    if (d <= menor) {
      menor = d
      elegido = nombre
    }
  }
  return elegido
}

type Props = {
  soloLideres?: boolean
  /** Cuántos líderes tiene el lote (se dibujan los primeros). */
  lideres?: number
  /** Líder marcado como Seleccionado (1.5: L-02, el líder del arete separado). */
  seleccionado?: string
  /** Abre la hoja del líder (1.0, 1.1 y 1.5). */
  onTocarLider?: (nombre: string) => void
}

export default function RebanoEnElMapa({ soloLideres = false, lideres: cuantos = 3, seleccionado, onTocarLider }: Props) {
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
          {onTocarLider ? (
            <button type="button" className={estilos.lider} aria-haspopup="dialog" onClick={() => onTocarLider(nombre)}>
              <MarcadorDeLider nombre={nombre} estado={nombre === seleccionado ? 'Seleccionado' : 'Normal'} conNombre={false} />
            </button>
          ) : (
            <MarcadorDeLider nombre={nombre} estado={nombre === seleccionado ? 'Seleccionado' : 'Normal'} conNombre={false} />
          )}
        </EnElMapa>
      ))}
    </>
  )
}
