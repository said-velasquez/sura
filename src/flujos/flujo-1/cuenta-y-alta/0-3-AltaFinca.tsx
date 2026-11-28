// 0.3 Alta 1 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.3 Alta 1 de 3 - Dónde está tu finca (420:4114)
import PantallaVacia from '../../../app/PantallaVacia'

export default function AltaFinca() {
  return (
    <PantallaVacia
      numero="0.3"
      nombre="Alta 1 de 3 - Dónde está tu finca"
      botones={[
        { texto: 'Siguiente', a: '/alta/lote' },
        { texto: 'Atrás', tipo: 'Texto', a: '/crear-cuenta' },
      ]}
    />
  )
}
