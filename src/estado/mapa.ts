// Cámara del mapa de fondo y conversión entre coordenadas y píxeles (SCRUM-213).
// Hay un solo mapa, el de MapaDeFondo. Lo que va sobre el mapa (rebaño, zonas, ruta, pin, recuadro)
// se guarda en [longitud, latitud] y se coloca con aPixel() cada vez que el mapa se mueve, así que
// se queda sobre el mismo sitio del terreno. Los píxeles son los del contenedor del mapa (todo el
// marco del móvil), que es lo que miden CapaDelMapa y SuperficieDeDibujo.
// Con el satélite, la conversión es la de MapLibre (project y unproject). Sin clave de ArcGIS, el
// fondo es la imagen fija de la vista inicial: se convierte con la misma fórmula de MapLibre (Web
// Mercator, con un mundo de 512 × 2^zoom px) y el mapa no se mueve.
// Zoom (SCRUM-214): de 13 a 18. Los botones + y - cambian un nivel con la curva de la app; los dos
// dedos y la rueda acercan alrededor de los dedos o del cursor. Lo que se dibuja con medidas del
// terreno (zona de búsqueda) se convierte de metros a px con pixelesDeMetros().
import { useSyncExternalStore } from 'react'
import type { Map as MapaMapLibre } from 'maplibre-gl'
import vistas from '../datos/mapa.json'

/** Punto del terreno: longitud y latitud. */
export type Coordenadas = [number, number]
/** Punto de la pantalla, en px del contenedor del mapa (solo mientras se dibuja). */
export type Punto = [number, number]
export type Vista = { centro: Coordenadas; zoom: number }

/** Pantalla de diseño, la de la imagen fija. */
const ANCHO_DE_DISENO = 393
const ALTO_DE_DISENO = 852

export const HAY_MAPA_DE_SATELITE = Boolean(import.meta.env.VITE_ARCGIS_KEY)
/** Vista con la que se abre el mapa: la finca a zoom 16,3. */
export const VISTA_INICIAL: Vista = { centro: vistas.finca.centro as Coordenadas, zoom: vistas.finca.zoom }

/** Curva ease-out de la app (cubic-bezier(0.23, 1, 0.32, 1) aproximada) y duración al cambiar de pantalla. */
export const CURVA = (t: number) => 1 - Math.pow(1 - t, 3)
export const DURACION_DE_PANTALLA = 250

export const ZOOM_MINIMO = 13
export const ZOOM_MAXIMO = 18
/** Margen para dar por alcanzado un límite del zoom. */
const TOLERANCIA_DE_ZOOM = 0.01
/** Perímetro del ecuador en metros (el de MapLibre). */
const ECUADOR_EN_METROS = 40075016.686

let mapa: MapaMapLibre | null = null
let tamano = { ancho: ANCHO_DE_DISENO, alto: ALTO_DE_DISENO }
let version = 0
/** Zoom al que va la animación de los botones, para que dos toques seguidos sumen dos niveles. */
let zoomDeDestino: number | null = null
const oyentes = new Set<() => void>()
/** Encuadre pedido antes de que hubiera mapa (al abrir 4.1 recargando la página): se hace al crearlo. */
let encuadrePendiente: (() => void) | null = null

function avisar() {
  version++
  oyentes.forEach((oyente) => oyente())
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente)
  return () => oyentes.delete(oyente)
}

/** MapaDeFondo registra su mapa de MapLibre al crearlo (y null al quitarlo). */
export function registrarMapa(nuevo: MapaMapLibre | null) {
  mapa = nuevo
  // Cada movimiento del satélite (arrastre, zoom o animación) recoloca lo que va encima.
  nuevo?.on('move', avisar)
  nuevo?.on('resize', avisar)
  avisar()
  if (nuevo && encuadrePendiente) {
    const pendiente = encuadrePendiente
    encuadrePendiente = null
    pendiente()
  }
}

/** MapaDeFondo avisa del tamaño de su contenedor (el marco del móvil). */
export function registrarTamano(ancho: number, alto: number) {
  if (ancho === tamano.ancho && alto === tamano.alto) return
  tamano = { ancho, alto }
  avisar()
}

/** Vista de la imagen fija: la inicial, con el zoom de la imagen, que cubre el contenedor desde su centro. */
function vistaFija(): Vista {
  if (HAY_MAPA_DE_SATELITE) return VISTA_INICIAL
  const escala = Math.max(tamano.ancho / ANCHO_DE_DISENO, tamano.alto / ALTO_DE_DISENO)
  return { centro: VISTA_INICIAL.centro, zoom: VISTA_INICIAL.zoom + Math.log2(escala) }
}

const ladoDelMundo = (zoom: number) => 512 * 2 ** zoom

function aMundo([lng, lat]: Coordenadas, zoom: number): Punto {
  const lado = ladoDelMundo(zoom)
  const seno = Math.sin((lat * Math.PI) / 180)
  return [((lng + 180) / 360) * lado, (0.5 - Math.log((1 + seno) / (1 - seno)) / (4 * Math.PI)) * lado]
}

function deMundo([x, y]: Punto, zoom: number): Coordenadas {
  const lado = ladoDelMundo(zoom)
  const n = Math.PI - (2 * Math.PI * y) / lado
  return [(x / lado) * 360 - 180, (180 / Math.PI) * Math.atan(Math.sinh(n))]
}

/** Dónde está en la pantalla un punto del terreno. */
export function aPixel(coordenadas: Coordenadas): Punto {
  if (mapa) {
    const { x, y } = mapa.project(coordenadas)
    return [x, y]
  }
  const vista = vistaFija()
  const [cx, cy] = aMundo(vista.centro, vista.zoom)
  const [x, y] = aMundo(coordenadas, vista.zoom)
  return [x - cx + tamano.ancho / 2, y - cy + tamano.alto / 2]
}

/** Qué punto del terreno hay bajo un píxel de la pantalla. */
export function aCoordenadas([x, y]: Punto): Coordenadas {
  if (mapa) {
    const { lng, lat } = mapa.unproject([x, y])
    return [lng, lat]
  }
  const vista = vistaFija()
  const [cx, cy] = aMundo(vista.centro, vista.zoom)
  return deMundo([cx + x - tamano.ancho / 2, cy + y - tamano.alto / 2], vista.zoom)
}

/** Vista actual del mapa, para volver a ella (1.5 y 4.1). */
export function vistaActual(): Vista {
  if (!mapa) return vistaFija()
  const { lng, lat } = mapa.getCenter()
  return { centro: [lng, lat], zoom: mapa.getZoom() }
}

/** Zoom actual del mapa (o el de la imagen fija). */
export function zoomActual() {
  return mapa ? mapa.getZoom() : vistaFija().zoom
}

const limitar = (zoom: number) => Math.min(ZOOM_MAXIMO, Math.max(ZOOM_MINIMO, zoom))

/** Botones + y -: un nivel más o menos, con la curva y los 250 ms de la app. */
export function cambiarZoom(niveles: number) {
  if (!mapa) return
  const desde = zoomDeDestino !== null && mapa.isMoving() ? zoomDeDestino : mapa.getZoom()
  const destino = limitar(desde + niveles)
  zoomDeDestino = destino
  mapa.easeTo({ zoom: destino, duration: DURACION_DE_PANTALLA, easing: CURVA })
  // Si otro toque interrumpe esta animación, su destino ya es otro y no se borra.
  mapa.once('moveend', () => {
    if (zoomDeDestino === destino) zoomDeDestino = null
  })
}

/** Dos dedos y rueda: acerca (o aleja) al momento, sin mover el punto de la pantalla que hay debajo. */
export function zoomAlrededor(punto: Punto, niveles: number) {
  if (!mapa || niveles === 0) return
  mapa.easeTo({ zoom: limitar(mapa.getZoom() + niveles), around: aCoordenadas(punto), duration: 0 })
}

/** Cuántos px de la pantalla mide una distancia del terreno, a la latitud dada y al zoom actual. */
export function pixelesDeMetros(metros: number, latitud: number) {
  const metrosPorPixel = (ECUADOR_EN_METROS * Math.cos((latitud * Math.PI) / 180)) / ladoDelMundo(zoomActual())
  return metros / metrosPorPixel
}

/** Arrastre: el terreno se mueve dx px a la derecha y dy px hacia abajo, sin animación. */
export function moverPixeles(dx: number, dy: number) {
  if (!mapa || (dx === 0 && dy === 0)) return
  mapa.panBy([-dx, -dy], { duration: 0 })
}

type OpcionesDeIrA = {
  zoom?: number
  /** Dónde queda el centro pedido, en px desde el centro de la pantalla. */
  desplazamiento?: Punto
  duracion?: number
}

/** Lleva el mapa a un punto con la curva de la app (sin satélite, no hace nada). */
export function irA(centro: Coordenadas, { zoom, desplazamiento, duracion = DURACION_DE_PANTALLA }: OpcionesDeIrA = {}) {
  // Solo se pasan las opciones con valor: un offset o un zoom undefined pisan los de MapLibre.
  mapa?.easeTo({
    center: centro,
    ...(zoom !== undefined && { zoom }),
    ...(desplazamiento && { offset: desplazamiento }),
    duration: duracion,
    easing: CURVA,
  })
}

/** Márgenes, en px del contenedor del mapa, que deja encuadrar() alrededor de los puntos. */
export type Margenes = { arriba: number; abajo: number; izquierda: number; derecha: number }

/**
 * Encuadra unos puntos con la curva de la app (4.1: todos los lotes encima del panel, SCRUM-218).
 * Nunca acerca más que la vista inicial. Si los márgenes no dejan sitio, se reducen.
 */
export function encuadrar(puntos: Coordenadas[], margenes: Margenes, duracion = DURACION_DE_PANTALLA) {
  if (!puntos.length) return
  if (!mapa) {
    encuadrePendiente = HAY_MAPA_DE_SATELITE ? () => encuadrar(puntos, margenes, duracion) : null
    return
  }
  encuadrePendiente = null
  const lngs = puntos.map((p) => p[0])
  const lats = puntos.map((p) => p[1])
  const minimo = 48
  const escalaX = Math.min(1, (tamano.ancho - minimo) / (margenes.izquierda + margenes.derecha))
  const escalaY = Math.min(1, (tamano.alto - minimo) / (margenes.arriba + margenes.abajo))
  mapa.fitBounds(
    [
      [Math.min(...lngs), Math.min(...lats)],
      [Math.max(...lngs), Math.max(...lats)],
    ],
    {
      padding: {
        top: margenes.arriba * escalaY,
        bottom: margenes.abajo * escalaY,
        left: margenes.izquierda * escalaX,
        right: margenes.derecha * escalaX,
      },
      maxZoom: VISTA_INICIAL.zoom,
      duration: duracion,
      easing: CURVA,
    },
  )
}

/** Vuelve a una vista guardada con vistaActual(). */
export function volverA(vista: Vista, duracion = DURACION_DE_PANTALLA) {
  encuadrePendiente = null
  irA(vista.centro, { zoom: vista.zoom, duracion })
}

/** Centro del rectángulo que encierra unos puntos (para centrar el mapa en una zona o un lote). */
export function centroDe(puntos: Coordenadas[]): Coordenadas {
  const lngs = puntos.map((p) => p[0])
  const lats = puntos.map((p) => p[1])
  return [(Math.min(...lngs) + Math.max(...lngs)) / 2, (Math.min(...lats) + Math.max(...lats)) / 2]
}

/**
 * Conversión para los componentes que van sobre el mapa. El componente se vuelve a pintar cada vez que
 * el mapa se mueve, a la vez que el satélite.
 */
export function useProyeccion() {
  useSyncExternalStore(suscribir, () => version)
  return { aPixel, aCoordenadas, pixelesDeMetros, ancho: tamano.ancho, alto: tamano.alto }
}

/** Zoom del mapa para el Control de zoom: si se puede acercar o alejar más. */
export function useZoom() {
  useSyncExternalStore(suscribir, () => version)
  const zoom = zoomDeDestino ?? zoomActual()
  return {
    puedeAcercar: mapa !== null && zoom < ZOOM_MAXIMO - TOLERANCIA_DE_ZOOM,
    puedeAlejar: mapa !== null && zoom > ZOOM_MINIMO + TOLERANCIA_DE_ZOOM,
  }
}
