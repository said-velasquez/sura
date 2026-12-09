// 4.0.1 Modal: Confirmar eliminación de sector - SCRUM-125
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), una versión por sector:
//   4.0.1 Modal: Confirmar eliminación de sector (102:3269) - Sector Ladera Norte
//   4.0.1 Modal: Confirmar eliminación del Sector Alta Montaña (102:3454)
// Se abre con la papelera de la Tarjeta de sector, encima de 4.0. Eliminar quita el sector de la lista
// (4.0 sin el sector eliminado o solo Sector Alta Montaña); Cancelar vuelve a 4.0 sin cambios.
import { Navigate, useNavigate, useParams } from 'react-router'
import SobreLaPantalla from '../../../app/SobreLaPantalla'
import Modal from '../../../componentes/Modal'
import { useSura } from '../../../estado/useSura'
import SectoresGuardados from '../descargar-sector/4-0-SectoresGuardados'

export default function ConfirmarEliminacion() {
  const navegar = useNavigate()
  const { sectorId } = useParams()
  const sector = useSura((s) => s.sectores.find((x) => x.id === sectorId && x.estado === 'Descargado'))
  const eliminarSector = useSura((s) => s.eliminarSector)
  if (!sector) return <Navigate to="/offline" replace />

  const volver = () => navegar('/offline', { replace: true })

  return (
    <SectoresGuardados>
      <SobreLaPantalla>
        <Modal
          tipo="Confirmación"
          titulo={`¿Eliminar ${sector.nombre}?`}
          texto="Podrás volver a descargarlo cuando quieras."
          accionPrincipal={{
            texto: 'Eliminar',
            onClick: () => {
              volver()
              eliminarSector(sector.id)
            },
          }}
          accionSecundaria={{ texto: 'Cancelar', onClick: volver }}
        />
      </SobreLaPantalla>
    </SectoresGuardados>
  )
}
