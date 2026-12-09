// Pantalla de Bienvenida 1 y 2: fondo papel, zona segura y el contenido común.
import { useLocation } from 'react-router'
import ContenidoDeBienvenida, { type Bienvenida } from './ContenidoDeBienvenida'
import estilos from './PantallaDeBienvenida.module.css'

type Props = {
  bienvenida: Bienvenida
  onSiguiente: () => void
  onSaltar: () => void
}

export default function PantallaDeBienvenida(props: Props) {
  const desdeInicio = Boolean((useLocation().state as { desdeInicio?: boolean } | null)?.desdeInicio)
  return (
    <div className={`${estilos.pantalla} ${desdeInicio ? estilos.sinEntrada : ''}`}>
      <ContenidoDeBienvenida {...props} />
    </div>
  )
}
