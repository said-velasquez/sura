// Bienvenida 2 - Collar para los líderes, arete para el resto - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Bienvenida 2 - Collar para los líderes, arete para el resto (102:2042)
// "Siguiente" y "Saltar" llevan a 0.1 Entrar: nadie llega al mapa sin cuenta.
import PantallaVacia from '../../../app/PantallaVacia'

export default function Bienvenida2() {
  return (
    <PantallaVacia
      nombre="Bienvenida 2 - Collar para los líderes, arete para el resto"
      botones={[
        { texto: 'Siguiente', a: '/entrar' },
        { texto: 'Saltar', tipo: 'Texto', a: '/entrar' },
      ]}
    />
  )
}
