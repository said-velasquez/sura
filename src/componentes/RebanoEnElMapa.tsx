// El rebaño del lote sobre el mapa: los seguidores (puntos blancos) y los líderes con su nombre, en
// las posiciones de 1.0 en Figma (src/datos/posiciones.json). Con Solo líderes encendido, solo se
// ven los líderes (1.1).
import posiciones from '../datos/posiciones.json'
import { EnElMapa } from './CapaDelMapa'
import MarcadorDeLider from './MarcadorDeLider'
import MarcadorDeSeguidor from './MarcadorDeSeguidor'

type Props = {
  soloLideres?: boolean
  /** Cuántos líderes tiene el lote (se dibujan los primeros). */
  lideres?: number
}

export default function RebanoEnElMapa({ soloLideres = false, lideres = 3 }: Props) {
  const marcadores = Object.entries(posiciones.lideres).slice(0, lideres)
  return (
    <>
      {!soloLideres &&
        posiciones.seguidores.map(([x, y]) => (
          <EnElMapa key={`${x}-${y}`} x={x} y={y}>
            <MarcadorDeSeguidor />
          </EnElMapa>
        ))}
      {marcadores.map(([nombre, [x, y]]) => (
        <EnElMapa key={nombre} x={x} y={y} centrado>
          <MarcadorDeLider nombre={nombre} />
        </EnElMapa>
      ))}
    </>
  )
}
