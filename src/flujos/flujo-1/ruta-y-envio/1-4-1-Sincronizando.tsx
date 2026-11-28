// 1.4.1 Modal: Sincronizando - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.1 Modal: Sincronizando (101:1008)
// En Figma pasa sola a 1.4.2 cuando termina el envío; sin cobertura, el envío acaba en 1.4.3.
import PantallaVacia from '../../../app/PantallaVacia'

export default function Sincronizando() {
  return (
    <PantallaVacia
      numero="1.4.1"
      nombre="Modal: Sincronizando"
      sobreElMapa
      botones={[
        { texto: '1.4.2 Modal: Sincronización completada', a: '/editar/sincronizacion-completada' },
        { texto: '1.4.3 Modal: Sin conexión', tipo: 'Secundario', a: '/editar/sin-conexion' },
      ]}
    />
  )
}
