// 5.3 Confirmar eliminación - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.3 Confirmar eliminación - Potrero (424:4409)
//   5.3 Confirmar eliminación - Zona bloqueada (424:4603)
//   5.3 Confirmar eliminación - Ruta (424:4797)
// Al eliminar el potrero activo, el lote queda sin potrero y sin ruta (5.0 con la Tarjeta de zona
// Sin potrero). Las zonas bloqueadas se quedan.
import { Navigate, useNavigate } from 'react-router'
import SobreLaPantalla from '../../../app/SobreLaPantalla'
import Modal from '../../../componentes/Modal'
import { useSura } from '../../../estado/useSura'
import Zonas from './5-0-Zonas'
import { elLote, useZonaDeLaRuta } from './usarZona'

export default function ConfirmarEliminacion() {
  const navegar = useNavigate()
  const eliminarZona = useSura((s) => s.eliminarZona)
  const { lote, clave, zona, volver } = useZonaDeLaRuta()
  if (!lote || !zona) return <Navigate to={volver} replace />

  const textos = {
    Potrero: {
      titulo: '¿Eliminar el potrero?',
      texto: `${elLote(lote.nombre)} se quedará sin potrero activo y los collares dejarán de guiarlo hasta que envíes uno nuevo. También se quita su ruta. No se puede deshacer.`,
    },
    'Zona bloqueada': {
      titulo: '¿Eliminar la zona bloqueada?',
      texto: 'El rebaño podrá volver a cruzar esta zona y los collares dejarán de frenar a los líderes al acercarse. No se puede deshacer.',
    },
    Ruta: {
      titulo: '¿Eliminar la ruta?',
      texto: 'Los collares dejarán de guiar al lote por esta ruta. El potrero sigue activo. No se puede deshacer.',
    },
  }[zona.tipo]

  return (
    <Zonas loteId={lote.id}>
      <SobreLaPantalla>
        <Modal
          tipo="Confirmación"
          titulo={textos.titulo}
          texto={textos.texto}
          accionPrincipal={{
            texto: 'Eliminar',
            onClick: () => {
              navegar(volver, { replace: true })
              eliminarZona(lote.id, clave)
            },
          }}
          accionSecundaria={{ texto: 'Cancelar', onClick: () => navegar(volver, { replace: true }) }}
        />
      </SobreLaPantalla>
    </Zonas>
  )
}
