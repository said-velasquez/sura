// Bienvenida 1 - Qué es Sura - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Bienvenida 1 - Qué es Sura (102:1970)
// "Siguiente" lleva a Bienvenida 2 y "Saltar", a 0.1 Entrar.
import { useNavigate } from 'react-router'
import { BIENVENIDAS } from './ContenidoDeBienvenida'
import PantallaDeBienvenida from './PantallaDeBienvenida'

export default function Bienvenida1() {
  const navegar = useNavigate()
  return (
    <PantallaDeBienvenida
      bienvenida={BIENVENIDAS[1]}
      onSiguiente={() => navegar('/bienvenida/2')}
      onSaltar={() => navegar('/entrar')}
    />
  )
}
