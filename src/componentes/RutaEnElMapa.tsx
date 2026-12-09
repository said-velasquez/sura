// La ruta sobre el mapa (1.4): Tramos de ruta (Figma: Components, nodo 98:278) desde el líder que
// arranca hasta cada punto, y los Puntos de ruta numerados encima. El tramo es una línea de puntos
// en petróleo claro sobre una base blanca, para que se lea sobre el satélite.
import type { Punto } from '../estado/useSura'
import { EnElMapa } from './CapaDelMapa'
import PuntoDeRuta from './PuntoDeRuta'
import estilos from './RutaEnElMapa.module.css'

type Props = {
  /** Dónde empieza la ruta: el centro del líder más cercano al primer punto. */
  inicio: Punto
  puntos: Punto[]
}

export default function RutaEnElMapa({ inicio, puntos }: Props) {
  const linea = [inicio, ...puntos].join(' ')
  return (
    <>
      {puntos.length > 0 && (
        <svg className={estilos.tramos} aria-hidden="true">
          <polyline className={estilos.base} points={linea} />
          <polyline className={estilos.trazo} points={linea} />
        </svg>
      )}
      {puntos.map(([x, y], i) => (
        <EnElMapa key={i} x={x} y={y}>
          <PuntoDeRuta numero={i + 1} />
        </EnElMapa>
      ))}
    </>
  )
}
