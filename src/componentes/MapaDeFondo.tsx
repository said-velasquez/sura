// Fondo del mapa (la capa "Mapa" de las pantallas de Figma).
// Hay un solo mapa, detrás de toda la app (lo pone LayoutMovil). Las pantallas que no van sobre el
// mapa lo tapan con su fondo. La vista es fija: lo que se dibuja encima (zonas, ruta, marcadores)
// va en coordenadas de la pantalla de diseño (ver CapaDelMapa), como en Figma.
// Con VITE_ARCGIS_KEY en .env.local carga MapLibre GL JS con las teselas de satélite de Esri World
// Imagery. Sin clave, usa la imagen fija public/mapa/fondo-mapa.png y, si tampoco está, un fondo gris.
import { useEffect, useRef, useState } from 'react'
import type { Map as MapaMapLibre } from 'maplibre-gl'
import vistas from '../datos/mapa.json'
import { useSura } from '../estado/useSura'
import estilos from './MapaDeFondo.module.css'

const IMAGEN_FIJA = '/mapa/fondo-mapa.png'
const CLAVE_ARCGIS = import.meta.env.VITE_ARCGIS_KEY

/** El fondo es el satélite de Esri (hay clave); si no, es la imagen fija. */
export const HAY_MAPA_DE_SATELITE = Boolean(CLAVE_ARCGIS)
/** Fuentes de las teselas de Esri World Imagery, que se citan en la atribución del mapa. */
export const FUENTES_DE_ESRI = 'Esri, Maxar, Earthstar Geographics'

export type VistaDelMapa = keyof typeof vistas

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

/** La atribución de Esri se ve plegada (el botón "i"); se despliega al tocarla. */
export function plegarAtribucion(mapa: MapaMapLibre) {
  mapa.once('load', () => {
    mapa.getContainer().querySelector('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show')
  })
}

function MapaDeSatelite({ clave }: { clave: string }) {
  const contenedor = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaMapLibre | null>(null)
  const vista = useSura((s) => s.vistaDelMapa)
  const [dx, dy] = useSura((s) => s.desplazamientoDelMapa)

  useEffect(() => {
    let cancelado = false
    cargarMapLibre().then((maplibregl) => {
      if (cancelado || !contenedor.current) return
      const inicial = vistas[useSura.getState().vistaDelMapa]
      mapa.current = new maplibregl.Map({
        container: contenedor.current,
        center: inicial.centro as [number, number],
        zoom: inicial.zoom,
        interactive: false,
        // La atribución es texto fijo en las pantallas (AtribucionDelMapa), no el control plegable de
        // MapLibre: el mapa va debajo de las pantallas y su "i" no se podía tocar.
        attributionControl: false,
        style: estiloDeSatelite(clave),
      })
    })
    return () => {
      cancelado = true
      mapa.current?.remove()
      mapa.current = null
    }
  }, [clave])

  // Al cambiar de vista (finca o sector), el mapa se acerca o se aleja con la curva de la app.
  useEffect(() => {
    const destino = vistas[vista]
    mapa.current?.easeTo({
      center: destino.centro as [number, number],
      zoom: destino.zoom,
      duration: 600,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })
  }, [vista])

  // 1.5: el mapa se mueve (dx px a la derecha y dy px hacia abajo) para centrarse en el pin, a la
  // vez que la capa del mapa (250 ms, la curva de la app).
  useEffect(() => {
    const destino = vistas[useSura.getState().vistaDelMapa]
    mapa.current?.easeTo({
      center: destino.centro as [number, number],
      offset: [dx, dy],
      duration: 250,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })
  }, [dx, dy])

  // MapLibre pone position: relative a su contenedor, así que va dentro de la capa del fondo.
  return (
    <div className={estilos.mapa}>
      <div ref={contenedor} className={estilos.lienzo} />
    </div>
  )
}

export default function MapaDeFondo() {
  const [sinImagen, setSinImagen] = useState(false)

  if (CLAVE_ARCGIS) return <MapaDeSatelite clave={CLAVE_ARCGIS} />

  if (sinImagen) {
    return (
      <div className={`${estilos.mapa} ${estilos.provisional}`}>
        <span>Mapa</span>
      </div>
    )
  }

  return <img className={estilos.mapa} src={IMAGEN_FIJA} alt="" onError={() => setSinImagen(true)} />
}
