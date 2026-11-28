// 3.1 Detalle de lote y collares - SCRUM-122
// Figma (página App, fila "Flujo 1 - Consultar mis lotes y los collares de sus líderes"):
//   3.1 Detalle de lote y collares (102:2258)
// "Ver en mapa" abre el mapa con Solo líderes encendido.
import { useParams } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function DetalleDeLote() {
  const { loteId } = useParams()
  const lote = useSura((s) => s.lotes.find((l) => l.id === loteId))
  return (
    <PantallaVacia
      numero="3.1"
      nombre="Detalle de lote y collares"
      estado={lote?.nombre}
      botones={[
        { texto: 'Ver en mapa', a: '/mapa/solo-lideres' },
        { texto: 'Volver', tipo: 'Texto', a: '/rebano' },
      ]}
    />
  )
}
