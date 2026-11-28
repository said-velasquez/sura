// Fondo del mapa (la capa "Mapa" de las pantallas de Figma).
// Mientras no haya clave de Esri World Imagery, es una imagen fija: la vista cenital del prototipo
// (public/mapa/fondo-mapa.png). Si la imagen aún no está, se ve un fondo gris con el texto "Mapa".
// Con VITE_ARCGIS_KEY en .env.local, carga MapLibre GL JS con las teselas de satélite de Esri.
import { useEffect, useRef, useState } from 'react'
import estilos from './MapaDeFondo.module.css'

const IMAGEN_FIJA = '/mapa/fondo-mapa.png'
const CLAVE_ARCGIS = import.meta.env.VITE_ARCGIS_KEY

// Centro provisional hasta tener la ubicación real de la finca (se marca en 0.3 Alta).
const CENTRO_PROVISIONAL: [number, number] = [-3.7, 40.4]
const ZOOM_PROVISIONAL = 5

function MapaDeSatelite({ clave }: { clave: string }) {
  const contenedor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mapa: { remove: () => void } | undefined
    let cancelado = false
    // MapLibre se carga solo cuando hay clave, para no pesar en la versión con imagen fija.
    Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')]).then(([maplibregl]) => {
      if (cancelado || !contenedor.current) return
      mapa = new maplibregl.Map({
        container: contenedor.current,
        center: CENTRO_PROVISIONAL,
        zoom: ZOOM_PROVISIONAL,
        attributionControl: { compact: true },
        style: {
          version: 8,
          sources: {
            esri: {
              type: 'raster',
              tiles: [
                `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${clave}`,
              ],
              tileSize: 256,
              attribution: 'Esri, Maxar, Earthstar Geographics',
            },
          },
          layers: [{ id: 'satelite', type: 'raster', source: 'esri' }],
        },
      })
    })
    return () => {
      cancelado = true
      mapa?.remove()
    }
  }, [clave])

  return <div ref={contenedor} className={estilos.mapa} />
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
