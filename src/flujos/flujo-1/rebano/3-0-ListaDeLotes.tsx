// 3.0 Rebaño - Lista de lotes - SCRUM-122
// Figma (página App, fila "Flujo 1 - Consultar mis lotes y los collares de sus líderes"):
//   3.0 Rebaño - Lista de lotes (102:2169)
// En Figma se entra al detalle tocando la Tarjeta de lote.
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function ListaDeLotes() {
  const lotes = useSura((s) => s.lotes)
  return (
    <PantallaVacia
      numero="3.0"
      nombre="Rebaño - Lista de lotes"
      botones={lotes.map((lote) => ({
        texto: `3.1 Detalle de ${lote.nombre}`,
        tipo: 'Secundario' as const,
        a: `/rebano/${lote.id}`,
      }))}
    />
  )
}
