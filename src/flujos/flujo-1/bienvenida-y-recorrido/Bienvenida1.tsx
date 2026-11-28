// Bienvenida 1 - Qué es Sura - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Bienvenida 1 - Qué es Sura (102:1970)
import PantallaVacia from '../../../app/PantallaVacia'

export default function Bienvenida1() {
  return (
    <PantallaVacia
      nombre="Bienvenida 1 - Qué es Sura"
      botones={[
        { texto: 'Siguiente', a: '/bienvenida/2' },
        { texto: 'Saltar', tipo: 'Texto', a: '/entrar' },
      ]}
    />
  )
}
