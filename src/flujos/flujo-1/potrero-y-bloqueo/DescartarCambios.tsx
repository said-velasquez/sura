// Modal: ¿Descartar los cambios? - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   Modal: ¿Descartar los cambios? (100:705)
// Se abre con Cancelar en la Barra de edición. Descartar borra la zona, los bloqueos y la ruta sin
// enviar y vuelve a 1.0; "Seguir editando" cierra el modal.
import Modal from '../../../componentes/Modal'

type Props = {
  onDescartar: () => void
  onSeguir: () => void
}

export default function DescartarCambios({ onDescartar, onSeguir }: Props) {
  return (
    <Modal
      tipo="Confirmación"
      titulo="¿Descartar los cambios?"
      texto="Se borrarán la zona, los bloqueos y la ruta que todavía no has enviado."
      accionPrincipal={{ texto: 'Descartar', onClick: onDescartar }}
      accionSecundaria={{ texto: 'Seguir editando', onClick: onSeguir }}
    />
  )
}
