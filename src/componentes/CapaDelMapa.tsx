// Capa de lo que se dibuja sobre el mapa (rebaño, zonas, ruta, pines...). Mide lo mismo que la
// pantalla de diseño (393 × 852) y va centrada y pegada arriba, así que todo se coloca con las
// mismas coordenadas que en Figma. El mapa de fondo no se mueve, por eso no hace falta convertir
// coordenadas geográficas.
import type { ReactNode } from 'react'
import estilos from './CapaDelMapa.module.css'

/** Coloca algo en la capa del mapa en la posición (x, y) de Figma. */
export function EnElMapa({ x, y, centrado = false, children }: { x: number; y: number; centrado?: boolean; children: ReactNode }) {
  return (
    <div className={`${estilos.punto} ${centrado ? estilos.centrado : ''}`} style={{ left: x, top: y }}>
      {children}
    </div>
  )
}

export default function CapaDelMapa({ children }: { children: ReactNode }) {
  return <div className={estilos.capa}>{children}</div>
}
