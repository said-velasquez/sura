// 0.6 Todo listo - SCRUM-167
// Figma (página App, en la fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   0.6 Todo listo - Listo para mover tu lote (102:2110)
import PantallaVacia from '../../../app/PantallaVacia'

export default function TodoListo() {
  return (
    <PantallaVacia
      numero="0.6"
      nombre="Todo listo - Listo para mover tu lote"
      botones={[
        { texto: 'Empezar el recorrido', a: '/recorrido/1' },
        { texto: 'Ahora no', tipo: 'Texto', a: '/mapa' },
      ]}
    />
  )
}
