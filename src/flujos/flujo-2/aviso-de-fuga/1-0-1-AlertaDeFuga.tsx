// 1.0.1 Modal: Alerta de fuga - SCRUM-88
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   1.0.1 Modal: Alerta de fuga (101:1715)
// Sale encima de la pantalla en la que se esté (también en el modo edición) sin perder nada: lo pone
// LayoutMovil. "Cerrar" deja todo como estaba con la alerta abierta (contador en Alertas y chip
// "1 alerta abierta" en 1.0). "Ver dónde buscarlo" abre 1.5 y "Volver" regresa aquí mismo.
import { useLocation, useNavigate } from 'react-router'
import Modal from '../../../componentes/Modal'
import { useSura } from '../../../estado/useSura'

/** La alerta de fuga del Arete #405 y el nombre de su lote. */
export function useAlertaDeFuga() {
  const alerta = useSura((s) => s.alertas[0])
  const lote = useSura((s) => s.lotes.find((l) => l.id === alerta.lote)?.nombre ?? '')
  return { alerta, lote }
}

export default function AlertaDeFuga() {
  const navegar = useNavigate()
  const { pathname, search } = useLocation()
  const cerrarAvisoDeFuga = useSura((s) => s.cerrarAvisoDeFuga)
  const { alerta, lote } = useAlertaDeFuga()

  return (
    <Modal
      tipo="Alerta"
      titulo={alerta.titulo}
      lineaDeDatos={`${alerta.animal}, ${lote}, ${alerta.haceCuanto}`}
      texto={`Estaba junto a su líder ${alerta.lider} y ha perdido la conexión con él. Te mostramos en el mapa dónde buscarlo.`}
      accionPrincipal={{
        texto: 'Ver dónde buscarlo',
        onClick: () => {
          cerrarAvisoDeFuga()
          navegar('/mapa/pin', { state: { desde: pathname + search } })
        },
      }}
      accionSecundaria={{ texto: 'Cerrar', onClick: cerrarAvisoDeFuga }}
    />
  )
}
