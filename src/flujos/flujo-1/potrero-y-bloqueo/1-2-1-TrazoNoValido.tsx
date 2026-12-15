// 1.2.1 Modal: Trazo no válido - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.2.1 Modal: Trazo no válido (100:435)
// Sale al soltar un trazo con los bordes cruzados o demasiado pequeño. "Reintentar" vuelve a 1.2
// sin el trazo. En 1.3 sale solo al cerrar un área bloqueada con los bordes cruzados (si es casi recta
// o pequeña, se guarda como línea), y "Reintentar" vuelve a 1.3 con sus puntos para corregirlos con
// Deshacer (SCRUM-217).
import Modal from '../../../componentes/Modal'

export default function TrazoNoValido({ onReintentar }: { onReintentar: () => void }) {
  return (
    <Modal
      tipo="Aviso"
      titulo="Trazo no válido"
      texto="Los bordes se cruzan o la zona es demasiado pequeña. Vuelve a dibujarla."
      accionPrincipal={{ texto: 'Reintentar', onClick: onReintentar }}
    />
  )
}
