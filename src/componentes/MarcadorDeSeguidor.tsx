// Marcador de seguidor - Figma: página Components, nodo 33:136.
// Cada vaca con arete: círculo de 20 px con la vaca rellena (SCRUM-223). Estados: Normal (blanco con la
// vaca oscura) o Separado (en rojo arcilla con la vaca blanca, el animal que se ha alejado del rebaño).
// En el mapa se coloca por su centro.
import { IconoVacaRellena } from './iconos'
import estilos from './MarcadorDeSeguidor.module.css'

type Props = {
  estado?: 'Normal' | 'Separado'
}

export default function MarcadorDeSeguidor({ estado = 'Normal' }: Props) {
  return (
    <span className={`${estilos.punto} ${estado === 'Separado' ? estilos.separado : ''}`}>
      <IconoVacaRellena className={estilos.vaca} />
    </span>
  )
}
