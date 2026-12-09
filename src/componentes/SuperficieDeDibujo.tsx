// Superficie donde se dibuja con el dedo en el modo edición. Mide lo mismo que la capa del mapa
// (393 × 852, centrada y pegada arriba), así que los puntos salen con las coordenadas de Figma.
// Contorno (1.2): se ve el trazo mientras se dibuja y al soltar se entrega entero.
// Franja (1.3): se ve la zona bloqueada del primer punto al dedo y al soltar se entrega.
// Punto (1.4): cada toque entrega un punto.
import { useRef, useState, type PointerEvent } from 'react'
import type { Punto } from '../estado/useSura'
import ZonaBloqueada from './ZonaBloqueada'
import estilos from './SuperficieDeDibujo.module.css'

export type ModoDeDibujo = 'contorno' | 'franja' | 'punto'

type Props = {
  modo: ModoDeDibujo
  onTerminar: (puntos: Punto[]) => void
}

/** Distancia mínima entre dos puntos seguidos del trazo. */
const PASO = 4

export default function SuperficieDeDibujo({ modo, onTerminar }: Props) {
  const [trazo, setTrazo] = useState<Punto[]>([])
  const dibujando = useRef(false)

  const punto = (e: PointerEvent<HTMLDivElement>): Punto => {
    const caja = e.currentTarget.getBoundingClientRect()
    return [Math.round(e.clientX - caja.left), Math.round(e.clientY - caja.top)]
  }

  const empezar = (e: PointerEvent<HTMLDivElement>) => {
    if (modo === 'punto') {
      onTerminar([punto(e)])
      return
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Sin captura el trazo sigue funcionando mientras el dedo no salga de la superficie.
    }
    dibujando.current = true
    setTrazo([punto(e)])
  }

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (!dibujando.current) return
    const p = punto(e)
    setTrazo((t) => {
      const ultimo = t[t.length - 1]
      if (modo === 'franja') return [t[0], p]
      return Math.hypot(p[0] - ultimo[0], p[1] - ultimo[1]) >= PASO ? [...t, p] : t
    })
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    if (!dibujando.current) return
    dibujando.current = false
    const p = punto(e)
    const final = modo === 'franja' ? [trazo[0], p] : [...trazo, p]
    setTrazo([])
    onTerminar(final)
  }

  return (
    <div
      className={estilos.superficie}
      data-superficie-de-dibujo={modo}
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={() => {
        dibujando.current = false
        setTrazo([])
      }}
    >
      {modo === 'contorno' && trazo.length > 1 && (
        <svg className={estilos.trazo} aria-hidden="true">
          <polyline points={trazo.join(' ')} />
        </svg>
      )}
      {modo === 'franja' && trazo.length > 1 && <ZonaBloqueada desde={trazo[0]} hasta={trazo[1]} />}
    </div>
  )
}
