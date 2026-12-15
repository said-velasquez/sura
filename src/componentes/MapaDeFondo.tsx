// Fondo del mapa (la capa "Mapa" de las pantallas de Figma).
// Hay un solo mapa, detrás de toda la app (lo pone LayoutMovil). Las pantallas que no van sobre el
// mapa lo tapan con su fondo. Lo que se dibuja encima (zonas, ruta, rebaño, pin) va en coordenadas
// del terreno y se coloca con la cámara de src/estado/mapa.ts, así que se mueve con el satélite.
// Con VITE_ARCGIS_KEY en .env.local carga MapLibre GL JS con las teselas de satélite de Esri World
// Imagery. El mapa no tiene los gestos de MapLibre: los mueve la app (SuperficieDelMapa y
// SuperficieDeDibujo), para poder dibujar con un dedo y mover con dos. Nunca gira ni se inclina.
// Sin clave, usa la imagen fija public/mapa/fondo-mapa.png (que no se mueve) y, si tampoco está, un
// fondo gris.
import { useEffect, useRef, useState } from 'react'
import { registrarMapa, registrarTamano, VISTA_INICIAL, ZOOM_MAXIMO, ZOOM_MINIMO } from '../estado/mapa'
import estilos from './MapaDeFondo.module.css'

const IMAGEN_FIJA = '/mapa/fondo-mapa.png'
const CLAVE_ARCGIS = import.meta.env.VITE_ARCGIS_KEY

export { HAY_MAPA_DE_SATELITE } from '../estado/mapa'
/** Fuentes de las teselas de Esri World Imagery, que se citan en la atribución del mapa. */
export const FUENTES_DE_ESRI = 'Esri, Maxar, Earthstar Geographics'

/** Estilo de MapLibre con las teselas de satélite de Esri. */
export function estiloDeSatelite(clave: string) {
  return {
    version: 8 as const,
    sources: {
      esri: {
        type: 'raster' as const,
        tiles: [
          `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${clave}`,
        ],
        tileSize: 256,
        attribution: FUENTES_DE_ESRI,
      },
    },
    layers: [{ id: 'satelite', type: 'raster' as const, source: 'esri' }],
  }
}

/** Carga MapLibre (solo cuando hace falta, para no pesar sin clave) con su worker. */
export async function cargarMapLibre() {
  const [maplibregl, worker] = await Promise.all([
    import('maplibre-gl'),
    import('maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'),
    import('maplibre-gl/dist/maplibre-gl.css'),
  ])
  maplibregl.setWorkerUrl(worker.default)
  return maplibregl
}

function MapaDeSatelite({ clave }: { clave: string }) {
  const contenedor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelado = false
    let quitar = () => {}
    cargarMapLibre().then((maplibregl) => {
      if (cancelado || !contenedor.current) return
      const mapa = new maplibregl.Map({
        container: contenedor.current,
        center: VISTA_INICIAL.centro,
        zoom: VISTA_INICIAL.zoom,
        minZoom: ZOOM_MINIMO,
        maxZoom: ZOOM_MAXIMO,
        interactive: false,
        // La atribución es texto fijo en las pantallas (AtribucionDelMapa), no el control plegable de
        // MapLibre: el mapa va debajo de las pantallas y su "i" no se podía tocar.
        attributionControl: false,
        style: estiloDeSatelite(clave),
      })
      registrarMapa(mapa)
      quitar = () => {
        registrarMapa(null)
        mapa.remove()
      }
    })
    return () => {
      cancelado = true
      quitar()
    }
  }, [clave])

  // MapLibre pone position: relative a su contenedor, así que va dentro de la capa del fondo.
  return <div ref={contenedor} className={estilos.lienzo} />
}

export default function MapaDeFondo() {
  const fondo = useRef<HTMLDivElement>(null)
  const [sinImagen, setSinImagen] = useState(false)

  // El tamaño del contenedor es el de la capa del mapa: con él se convierten las coordenadas.
  useEffect(() => {
    const elemento = fondo.current
    if (!elemento) return
    const medir = () => registrarTamano(elemento.clientWidth, elemento.clientHeight)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(elemento)
    return () => observador.disconnect()
  }, [])

  return (
    <div ref={fondo} className={`${estilos.mapa} ${!CLAVE_ARCGIS && sinImagen ? estilos.provisional : ''}`}>
      {CLAVE_ARCGIS ? (
        <MapaDeSatelite clave={CLAVE_ARCGIS} />
      ) : sinImagen ? (
        <span>Mapa</span>
      ) : (
        <img className={estilos.imagen} src={IMAGEN_FIJA} alt="" onError={() => setSinImagen(true)} />
      )}
    </div>
  )
}
