// 0.5b Collares encontrados - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5b Alta 3 de 3 - Collares encontrados (420:4292)
import PantallaVacia from '../../../app/PantallaVacia'

export default function CollaresEncontrados() {
  return (
    <PantallaVacia
      numero="0.5b"
      nombre="Alta 3 de 3 - Collares encontrados"
      botones={[
        { texto: 'Vincular 3 collares', a: '/todo-listo' },
        { texto: '¿Falta alguno? Escribe su número de serie', tipo: 'Texto', a: '/alta/numero-de-serie' },
        { texto: 'Atrás', tipo: 'Texto', a: '/alta/lote' },
      ]}
    />
  )
}
