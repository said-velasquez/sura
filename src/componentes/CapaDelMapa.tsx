// Capa de lo que se dibuja sobre el mapa (rebaño, zonas, ruta, pines...). Mide lo mismo que el
// contenedor del mapa y va en su misma esquina, así que los píxeles de la cámara (src/estado/mapa.ts)
// valen en cualquier móvil. Lo que va dentro se guarda en coordenadas del terreno y se recoloca cada
// vez que el mapa se mueve, a la vez que el satélite y sin transición.
import type { ReactNode } from 'react'
import { useProyeccion, type Coordenadas } from '../estado/mapa'
import estilos from './CapaDelMapa.module.css'

/**
 * Qué punto del elemento cae sobre las coordenadas: su centro, el centro de su borde de abajo (el pin)
 * o el de su borde de arriba (las Etiquetas de lote de 4.1, debajo de su rebaño).
 */
export type Ancla = 'centro' | 'abajo' | 'arriba'

/** Coloca algo en la capa del mapa sobre un punto del terreno. No cambia de tamaño con el zoom. */
export function EnElMapa({ en, ancla = 'centro', children }: { en: Coordenadas; ancla?: Ancla; children: ReactNode }) {
  const { aPixel } = useProyeccion()
  const [x, y] = aPixel(en)
  return (
    <div className={`${estilos.punto} ${estilos[ancla]}`} style={{ left: x, top: y }}>
      {children}
    </div>
  )
}

export default function CapaDelMapa({ children }: { children: ReactNode }) {
  const { ancho, alto } = useProyeccion()
  return (
    <div className={estilos.capa} style={{ width: ancho, height: alto }}>
      {children}
    </div>
  )
}
