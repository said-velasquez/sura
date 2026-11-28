// Modal: ¿Descartar los cambios? - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   Modal: ¿Descartar los cambios? (100:705)
// Se abre con Cancelar en el modo edición (1.2, 1.3 y 1.4).
import PantallaVacia from '../../../app/PantallaVacia'

export default function DescartarCambios() {
  return (
    <PantallaVacia
      nombre="Modal: ¿Descartar los cambios?"
      sobreElMapa
      botones={[
        { texto: 'Descartar', tipo: 'Peligro', a: '/mapa' },
        { texto: 'Seguir editando', tipo: 'Texto', atras: true },
      ]}
    />
  )
}
