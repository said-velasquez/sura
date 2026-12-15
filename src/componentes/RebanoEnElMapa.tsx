// El rebaño del lote sobre el mapa: los seguidores (puntos blancos) y los líderes con su nombre, en
// las posiciones de 1.0 en Figma pasadas a coordenadas del terreno (src/datos/posiciones.json). Cada
// marcador se coloca por su centro, así que no se descoloca al mover el mapa. Con Solo líderes
// encendido, solo se ven los líderes (1.1). L-04 solo sale si en el alta se añadió el collar por número
// de serie (SCRUM-220).
// SCRUM-223: los líderes van sin el nombre debajo (lo dice su etiqueta accesible). Donde se puede
// abrir su hoja (onTocarLider), cada líder es además un botón para el teclado; con el dedo o el ratón,
// el toque lo recoge la superficie del mapa y liderEn dice qué líder hay debajo.
// SCRUM-218: cada lote está en su sitio de la finca (posiciones.json, "lotes"): su rebaño es el de
// Lote Producción movido hasta allí. Los lotes añadidos ocupan los huecos libres de "lotesAnadidos".
import posiciones from '../datos/posiciones.json'
import { aPixel, centroDe, irA, type Coordenadas, type Punto } from '../estado/mapa'
import { useSura } from '../estado/useSura'
import { EnElMapa } from './CapaDelMapa'
import MarcadorDeLider from './MarcadorDeLider'
import MarcadorDeSeguidor from './MarcadorDeSeguidor'
import estilos from './RebanoEnElMapa.module.css'

const seguidores = posiciones.seguidores as Coordenadas[]
const lideres = Object.entries(posiciones.lideres) as [string, Coordenadas][]
const SITIOS_FIJOS: Record<string, number[]> = posiciones.lotes
const SITIOS_LIBRES: number[][] = posiciones.lotesAnadidos
const METROS_POR_GRADO = 111_320
const LATITUD_DE_LA_FINCA = seguidores[0][1]

/** Cuánto se mueve el rebaño de un lote desde el de Lote Producción, en [longitud, latitud]. */
function desplazamientoDelLote(loteId: string): Coordenadas {
  let metros = SITIOS_FIJOS[loteId]
  if (!metros) {
    const anadidos = useSura.getState().lotes.filter((l) => !(l.id in SITIOS_FIJOS))
    const orden = Math.max(0, anadidos.findIndex((l) => l.id === loteId))
    metros = SITIOS_LIBRES[orden % SITIOS_LIBRES.length]
  }
  const [este, norte] = metros
  return [este / (METROS_POR_GRADO * Math.cos((LATITUD_DE_LA_FINCA * Math.PI) / 180)), norte / METROS_POR_GRADO]
}

const mover = ([lng, lat]: Coordenadas, [dlng, dlat]: Coordenadas): Coordenadas => [lng + dlng, lat + dlat]

/** Los seguidores (arete) de un lote, en coordenadas. */
export const seguidoresDelLote = (loteId: string): Coordenadas[] => {
  const d = desplazamientoDelLote(loteId)
  return seguidores.map((p) => mover(p, d))
}

/** Los líderes de un lote con el centro de su círculo (la ruta arranca del más cercano). */
const lideresDelLote = (loteId: string, cuantos: number): [string, Coordenadas][] => {
  const d = desplazamientoDelLote(loteId)
  return lideres.slice(0, cuantos).map(([nombre, centro]) => [nombre, mover(centro, d)])
}

/** Centro del círculo de cada líder del lote, en coordenadas (la ruta arranca del más cercano). */
export const centrosDeLideres = (loteId: string, cuantos = 3): Coordenadas[] =>
  lideresDelLote(loteId, cuantos).map(([, centro]) => centro)

/** Todo el rebaño del lote (seguidores y líderes), para centrar el mapa en él. */
export const rebanoCompleto = (loteId: string, cuantos = 3): Coordenadas[] => [
  ...seguidoresDelLote(loteId),
  ...centrosDeLideres(loteId, cuantos),
]

/** Lleva el mapa al rebaño de un lote (al elegirlo en el selector, en Rebaño o en Zonas). */
export const irAlLote = (lote: { id: string; lideres: number }) => irA(centroDe(rebanoCompleto(lote.id, lote.lideres)))

/** Zona táctil de cada líder: 48 px de diámetro alrededor del centro de su círculo. */
const RADIO_TACTIL = 24

/** El líder que hay bajo ese píxel (el más cercano en 24 px), o null. */
export function liderEn([x, y]: Punto, loteId: string, cuantos = 3): string | null {
  let elegido: string | null = null
  let menor = RADIO_TACTIL
  for (const [nombre, centro] of lideresDelLote(loteId, cuantos)) {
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
  /** Id del lote: dice dónde está su rebaño. */
  lote: string
  soloLideres?: boolean
  /** Cuántos líderes tiene el lote (se dibujan los primeros). */
  lideres?: number
  /** Líder marcado como Seleccionado (1.5: L-02, el líder del arete separado). */
  seleccionado?: string
  /** Abre la hoja del líder (1.0, 1.1 y 1.5). */
  onTocarLider?: (nombre: string) => void
}

export default function RebanoEnElMapa({ lote, soloLideres = false, lideres: cuantos = 3, seleccionado, onTocarLider }: Props) {
  return (
    <>
      {!soloLideres &&
        seguidoresDelLote(lote).map((centro) => (
          <EnElMapa key={centro.join()} en={centro}>
            <MarcadorDeSeguidor />
          </EnElMapa>
        ))}
      {lideresDelLote(lote, cuantos).map(([nombre, centro]) => (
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
