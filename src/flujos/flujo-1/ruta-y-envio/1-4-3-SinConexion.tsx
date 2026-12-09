// 1.4.3 Modal: Sin conexión - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.3 Modal: Sin conexión (101:1271)
// Sale si al enviar el móvil no tiene conexión. "Reintentar" vuelve a 1.4.1 y "Entendido" vuelve a
// 1.0 con las zonas guardadas en el móvil, pendientes de envío.
import { useNavigate } from 'react-router'
import Modal from '../../../componentes/Modal'
import { useSura } from '../../../estado/useSura'

export default function SinConexion() {
  const navegar = useNavigate()
  const enviarBorrador = useSura((s) => s.enviarBorrador)
  return (
    <Modal
      tipo="Aviso"
      titulo="No hay cobertura"
      texto="Tus zonas se han guardado en el móvil y se enviarán al recuperar señal."
      accionPrincipal={{ texto: 'Reintentar', onClick: () => navegar('/editar/sincronizando', { replace: true }) }}
      accionSecundaria={{
        texto: 'Entendido',
        onClick: () => {
          navegar('/mapa', { replace: true })
          enviarBorrador('Pendiente de envío')
        },
      }}
    />
  )
}
