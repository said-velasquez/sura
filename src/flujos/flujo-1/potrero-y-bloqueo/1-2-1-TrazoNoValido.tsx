// 1.2.1 Modal: Trazo no válido - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.2.1 Modal: Trazo no válido (100:435)
import PantallaVacia from '../../../app/PantallaVacia'

export default function TrazoNoValido() {
  return (
    <PantallaVacia
      numero="1.2.1"
      nombre="Modal: Trazo no válido"
      sobreElMapa
      botones={[{ texto: 'Reintentar', a: '/editar/poligono' }]}
    />
  )
}
