// La ruta sobre el mapa (1.4): Tramos de ruta (Figma: Components, nodo 98:278) desde el líder que
// arranca hasta cada punto, y los Puntos de ruta numerados encima. El tramo es una línea de puntos
// en petróleo claro sobre una base blanca, para que se lea sobre el satélite. Los puntos son
// coordenadas del terreno; los números no cambian de tamaño.
import { useProyeccion, type Coordenadas } from '../estado/mapa'
import { EnElMapa } from './CapaDelMapa'
import PuntoDeRuta from './PuntoDeRuta'
import estilos from './RutaEnElMapa.module.css'

type Props = {
  /** Dónde empieza la ruta: el centro del líder más cercano al primer punto. */
  inicio: Coordenadas
  puntos: Coordenadas[]
}

export default function RutaEnElMapa({ inicio, puntos }: Props) {
  const { aPixel } = useProyeccion()
  const linea = [inicio, ...puntos].map(aPixel).join(' ')
  return (
    <>
      {puntos.length > 0 && (
        <svg className={estilos.tramos} aria-hidden="true">
          <polyline className={estilos.base} points={linea} />
          <polyline className={estilos.trazo} points={linea} />
        </svg>
      )}
      {puntos.map((punto, i) => (
        <EnElMapa key={i} en={punto}>
          <PuntoDeRuta numero={i + 1} />
        </EnElMapa>
      ))}
    </>
  )
}
