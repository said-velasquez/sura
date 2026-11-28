// 0 Inicio (pantalla de inicio animada) - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   0 Inicio - arranque (201:3277)
//   0 Inicio - Pantalla de inicio (201:3293)
// En Figma pasa sola (o al tocar) a Bienvenida 1.
import PantallaVacia from '../../../app/PantallaVacia'

export default function Inicio() {
  return (
    <PantallaVacia
      numero="0"
      nombre="Inicio - Pantalla de inicio"
      botones={[{ texto: 'Bienvenida 1 - Qué es Sura', a: '/bienvenida/1' }]}
    />
  )
}
