// 1.4.3 Modal: Sin conexión - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.3 Modal: Sin conexión (101:1271)
import PantallaVacia from '../../../app/PantallaVacia'

export default function SinConexion() {
  return (
    <PantallaVacia
      numero="1.4.3"
      nombre="Modal: Sin conexión"
      sobreElMapa
      botones={[
        { texto: 'Reintentar', a: '/editar/sincronizando' },
        { texto: 'Entendido', tipo: 'Texto', a: '/mapa?estado=zonas-pendientes' },
      ]}
    />
  )
}
