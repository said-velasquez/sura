// 4.0.1 Modal: Confirmar eliminación de sector - SCRUM-125
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), una versión por sector:
//   4.0.1 Modal: Confirmar eliminación de sector (102:3269) - Sector Ladera Norte
//   4.0.1 Modal: Confirmar eliminación del Sector Alta Montaña (102:3454)
// 4.0 sin el sector eliminado está en 4-0-SectoresGuardados.tsx.
import { useParams, useSearchParams } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function ConfirmarEliminacion() {
  const { sectorId } = useParams()
  const [parametros] = useSearchParams()
  const sector = useSura((s) => s.sectores.find((x) => x.id === sectorId))
  // Estado de 4.0 al que se vuelve tras eliminar (lo indica la pantalla de origen).
  const despues = parametros.get('despues') ?? 'sin-el-sector-eliminado'

  return (
    <PantallaVacia
      numero="4.0.1"
      nombre="Modal: Confirmar eliminación de sector"
      estado={sector?.nombre}
      botones={[
        { texto: 'Eliminar', tipo: 'Peligro', a: `/offline?estado=${despues}` },
        { texto: 'Cancelar', tipo: 'Texto', atras: true },
      ]}
    />
  )
}
