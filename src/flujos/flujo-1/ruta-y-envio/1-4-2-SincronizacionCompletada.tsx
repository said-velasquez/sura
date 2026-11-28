// 1.4.2 Modal: Sincronización completada - SCRUM-87 (los nombres guardados son de SCRUM-168)
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.2 Modal: Sincronización completada (101:1135)
import PantallaVacia from '../../../app/PantallaVacia'

export default function SincronizacionCompletada() {
  return (
    <PantallaVacia
      numero="1.4.2"
      nombre="Modal: Sincronización completada"
      sobreElMapa
      botones={[
        { texto: 'Aceptar', a: '/mapa?estado=zonas-activas' },
        { texto: 'Ver en Zonas', tipo: 'Texto', a: '/zonas?estado=con-zonas' },
      ]}
    />
  )
}
