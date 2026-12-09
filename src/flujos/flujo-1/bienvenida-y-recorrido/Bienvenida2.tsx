// Bienvenida 2 - Collar para los líderes, arete para el resto - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Bienvenida 2 - Collar para los líderes, arete para el resto (102:2042)
// "Siguiente" y "Saltar" llevan a 0.1 Entrar: nadie llega al mapa sin cuenta.
import { useNavigate } from 'react-router'
import { BIENVENIDAS } from './ContenidoDeBienvenida'
import PantallaDeBienvenida from './PantallaDeBienvenida'

export default function Bienvenida2() {
  const navegar = useNavigate()
  return (
    <PantallaDeBienvenida
      bienvenida={BIENVENIDAS[2]}
      onSiguiente={() => navegar('/entrar')}
      onSaltar={() => navegar('/entrar')}
    />
  )
}
