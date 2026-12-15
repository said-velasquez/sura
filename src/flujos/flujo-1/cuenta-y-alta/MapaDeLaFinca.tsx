// "Mapa de la finca" de 0.3 y 0.3b: mapa de satélite pequeño (361 × 220) donde se marca la finca.
// Con la finca marcada, el "Punto de la finca" y su etiqueta quedan fijos en el centro y el mapa se
// mueve debajo: tocar el mapa lleva ese sitio bajo el punto (es como mover el punto).
// SCRUM-213: el mapa se arrastra con un dedo o con el ratón. Con la finca marcada, el punto sigue en
// el centro y, al soltar, la finca queda en el nuevo centro; sin marcar, arrastrar solo mueve el mapa.
// No gira ni se inclina.
// Sin clave de ArcGIS, se ve el fondo gris de la app con el punto encima.
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import type { Map as MapaMapLibre } from 'maplibre-gl'
import { MapPin } from 'lucide-react'
import { cargarMapLibre, estiloDeSatelite } from '../../../componentes/MapaDeFondo'
import AtribucionDelMapa from '../../../componentes/AtribucionDelMapa'
import type { Coordenadas } from '../../../estado/useSura'
import estilos from './MapaDeLaFinca.module.css'

const CLAVE_ARCGIS = import.meta.env.VITE_ARCGIS_KEY

/** Vista antes de marcar: el norte de Burgos. */
const VISTA_GENERAL = { centro: [-3.7, 42.75] as Coordenadas, zoom: 7 }
const ZOOM_FINCA = 15.5
const CURVA = (t: number) => 1 - Math.pow(1 - t, 3)

type Props = {
  /** Punto marcado; null si aún no hay finca marcada. */
  punto: Coordenadas | null
  /** Si se pasa, al cargar el mapa vuela desde la vista general hasta aquí y después avisa. */
  volarA?: Coordenadas | null
  nombreDeFinca: string
  /** Se llama al tocar el mapa (con la finca ya marcada) o al terminar de volar. */
  onMarcar: (punto: Coordenadas) => void
  /** Lo que va encima del mapa: el Campo de búsqueda y sus resultados. */
  children?: ReactNode
}

export default function MapaDeLaFinca({ punto, volarA, nombreDeFinca, onMarcar, children }: Props) {
  const contenedor = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaMapLibre | null>(null)
  const ultimo = useRef({ punto, volarA, onMarcar })
  ultimo.current = { punto, volarA, onMarcar }

  useEffect(() => {
    if (!CLAVE_ARCGIS) return
    let cancelado = false
    cargarMapLibre().then((maplibregl) => {
      if (cancelado || !contenedor.current) return
      const { punto: inicial, volarA: destino } = ultimo.current
      const m = new maplibregl.Map({
        container: contenedor.current,
        center: inicial && !destino ? inicial : VISTA_GENERAL.centro,
        zoom: inicial && !destino ? ZOOM_FINCA : VISTA_GENERAL.zoom,
        // Solo se arrastra: sin girar, inclinar, teclado ni zoom.
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        touchZoomRotate: false,
        scrollZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        // La atribución de Esri va como texto fijo (AtribucionDelMapa), no con el control de MapLibre.
        attributionControl: false,
        style: estiloDeSatelite(CLAVE_ARCGIS),
      })
      // El punto está 10 px por encima del centro del mapa, como en Figma.
      m.setPadding({ top: 0, bottom: 20, left: 0, right: 0 })
      mapa.current = m
      m.on('click', (e) => {
        if (!ultimo.current.punto) return
        const nuevo: Coordenadas = [e.lngLat.lng, e.lngLat.lat]
        m.easeTo({ center: nuevo, duration: 400, easing: CURVA })
        ultimo.current.onMarcar(nuevo)
      })
      // Al soltar el arrastre, el sitio que ha quedado bajo el punto es la finca.
      m.on('dragend', () => {
        if (!ultimo.current.punto) return
        const { lng, lat } = m.getCenter()
        ultimo.current.onMarcar([lng, lat])
      })
      if (destino) {
        m.once('load', () => {
          m.flyTo({ center: destino, zoom: ZOOM_FINCA, duration: 1600, easing: CURVA })
          m.once('moveend', () => ultimo.current.onMarcar(destino))
        })
      }
    })
    return () => {
      cancelado = true
      mapa.current?.remove()
      mapa.current = null
    }
  }, [])

  // Sin mapa (no hay clave), el resultado elegido marca la finca directamente.
  useEffect(() => {
    if (!CLAVE_ARCGIS && ultimo.current.volarA) ultimo.current.onMarcar(ultimo.current.volarA)
  }, [])

  // "Usar mi ubicación" marca la finca con el mapa ya abierto: vuela hasta el punto.
  useEffect(() => {
    const m = mapa.current
    if (!m || !punto || volarA) return
    const centro = m.getCenter()
    if (Math.abs(centro.lng - punto[0]) < 1e-6 && Math.abs(centro.lat - punto[1]) < 1e-6) return
    if (m.getZoom() < ZOOM_FINCA - 1) m.flyTo({ center: punto, zoom: ZOOM_FINCA, duration: 1600, easing: CURVA })
  }, [punto, volarA])

  return (
    <div className={estilos.marco}>
      <div className={estilos.mapa}>
        <div ref={contenedor} className={estilos.lienzo} />
        {punto && (
          <>
            <span className={estilos.punto} aria-hidden="true">
              <MapPin />
            </span>
            <span className={estilos.etiqueta}>{nombreDeFinca}</span>
          </>
        )}
        <div className={estilos.atribucion}>
          <AtribucionDelMapa />
        </div>
      </div>
      {children}
    </div>
  )
}
