// Marcador de seguidor - Figma: página Components, nodo 33:136.
// Punto de 12 px por cada vaca con arete. Estados: Normal o Separado (en rojo, el animal que se ha
// alejado del rebaño).
import estilos from './MarcadorDeSeguidor.module.css'

type Props = {
  estado?: 'Normal' | 'Separado'
}

export default function MarcadorDeSeguidor({ estado = 'Normal' }: Props) {
  return <span className={`${estilos.punto} ${estado === 'Separado' ? estilos.separado : ''}`} />
}
