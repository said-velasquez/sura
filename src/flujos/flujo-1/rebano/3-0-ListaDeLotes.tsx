// 3.0 Rebaño - Lista de lotes - SCRUM-122
// Figma (página App, fila "Flujo 1 - Consultar mis lotes y los collares de sus líderes"):
//   3.0 Rebaño - Lista de lotes (102:2169)
// En Figma se entra al detalle tocando la Tarjeta de lote.
// SCRUM-202: botón "Añadir lote" debajo de las tarjetas, que abre 3.2. Al vincular los collares,
// Novillas aparece en la lista y el resumen pasa a "4 lotes, 233 animales" (Lote/resumen en Figma).
import { Plus } from 'lucide-react'
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function ListaDeLotes() {
  const lotes = useSura((s) => s.lotes)
  const setLoteCollarExtra = useSura((s) => s.setLoteCollarExtra)
  const animales = lotes.reduce((total, lote) => total + lote.animales, 0)

  return (
    <PantallaVacia
      numero="3.0"
      nombre="Rebaño - Lista de lotes"
      estado={`${lotes.length} lotes, ${animales} animales`}
      botones={[
        ...lotes.map((lote) => ({
          texto: `3.1 Detalle de ${lote.nombre}`,
          tipo: 'Secundario' as const,
          a: `/rebano/${lote.id}`,
        })),
        {
          texto: 'Añadir lote',
          tipo: 'Secundario',
          icono: <Plus />,
          a: '/rebano/nuevo-lote',
          alPulsar: () => setLoteCollarExtra(false),
        },
      ]}
    />
  )
}
