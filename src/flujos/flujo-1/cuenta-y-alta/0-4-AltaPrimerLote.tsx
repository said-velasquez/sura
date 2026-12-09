// 0.4 Alta 2 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.4 Alta 2 de 3 - Tu primer lote (420:4166)
import PantallaVacia from '../../../app/PantallaVacia'

export default function AltaPrimerLote() {
  return (
    <PantallaVacia
      numero="0.4"
      nombre="Alta 2 de 3 - Tu primer lote"
      botones={[
        { texto: 'Siguiente', a: '/alta/collares' },
        { texto: 'Atrás', tipo: 'Texto', a: '/alta/finca?estado=finca-marcada' },
      ]}
    />
  )
}
