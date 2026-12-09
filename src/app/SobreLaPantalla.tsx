// Pone su contenido encima de toda la pantalla del móvil, también de la Barra de pestañas, como el
// velo de los modales y las hojas inferiores en Figma (por ejemplo 5.1 a 5.3 en Zonas).
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

export default function SobreLaPantalla({ children }: { children: ReactNode }) {
  const movil = document.getElementById('movil')
  return movil ? createPortal(children, movil) : children
}
