// Superficie donde se dibuja en el modo edición. Mide lo mismo que el contenedor del mapa y va en su
// misma esquina, así que los puntos salen en px de la pantalla; la pantalla los comprueba y los pasa
// a coordenadas del terreno al aceptarlos.
// Contorno (1.2): se ve el trazo mientras se dibuja y al soltar se entrega entero.
// Franja (1.3): se ve la zona bloqueada del primer punto al dedo y al soltar se entrega.
// Punto (1.4): cada toque entrega un punto (al levantar el dedo, por si llega un segundo dedo).
// Mover el mapa (SCRUM-213): un dedo dibuja y dos dedos mueven el mapa. Si llega el segundo dedo a
// mitad de un trazo, el trazo se cancela sin añadir nada. Con ratón, el botón izquierdo dibuja y el
// derecho arrastra el mapa, sin menú contextual.
// Zoom (SCRUM-214): los dos dedos mueven y acercan a la vez, y la rueda acerca sin dibujar.
import { useRef, useState, type PointerEvent } from 'react'
import { useProyeccion, type Punto } from '../estado/mapa'
import { crearGestoDelMapa, useRuedaDelMapa } from './gestoDelMapa'
import ZonaBloqueada from './ZonaBloqueada'
import estilos from './SuperficieDeDibujo.module.css'

export type ModoDeDibujo = 'contorno' | 'franja' | 'punto'

type Props = {
  modo: ModoDeDibujo
  onTerminar: (puntos: Punto[]) => void
}

/** Distancia mínima entre dos puntos seguidos del trazo. */
const PASO = 4
/** Si el dedo se mueve más que esto, ya no es un toque (en 1.4 no pone punto). */
const MOVIMIENTO_DE_TOQUE = 12

export default function SuperficieDeDibujo({ modo, onTerminar }: Props) {
  const { ancho, alto, aCoordenadas } = useProyeccion()
  const [trazo, setTrazo] = useState<Punto[]>([])
  const gesto = useRef(crearGestoDelMapa()).current
  const superficie = useRef<HTMLDivElement>(null)
  useRuedaDelMapa(superficie)
  /** Dedo (o botón izquierdo) que está dibujando y su trazo. */
  const dibujo = useRef<{ id: number; puntos: Punto[] } | null>(null)

  const punto = (e: PointerEvent<HTMLDivElement>): Punto => {
    const caja = e.currentTarget.getBoundingClientRect()
    return [Math.round(e.clientX - caja.left), Math.round(e.clientY - caja.top)]
  }

  const cancelarDibujo = () => {
    dibujo.current = null
    setTrazo([])
  }

  const empezar = (e: PointerEvent<HTMLDivElement>) => {
    const p = punto(e)
    const esRaton = e.pointerType === 'mouse'
    if (esRaton && e.button !== 0 && e.button !== 2) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Sin captura el gesto sigue funcionando mientras el dedo no salga de la superficie.
    }
    // Botón derecho o un dedo más: se mueve el mapa.
    if ((esRaton && e.button === 2) || gesto.dedos > 0) {
      gesto.poner(e.pointerId, p)
      return
    }
    if (dibujo.current && !esRaton) {
      // Segundo dedo a mitad del trazo: el trazo se cancela y los dos dedos mueven el mapa.
      const primero = dibujo.current
      cancelarDibujo()
      gesto.poner(primero.id, primero.puntos[primero.puntos.length - 1])
      gesto.poner(e.pointerId, p)
      return
    }
    dibujo.current = { id: e.pointerId, puntos: [p] }
    if (modo !== 'punto') setTrazo([p])
  }

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const p = punto(e)
    if (gesto.tiene(e.pointerId)) {
      gesto.mover(e.pointerId, p)
      return
    }
    const actual = dibujo.current
    if (!actual || actual.id !== e.pointerId) return
    const ultimo = actual.puntos[actual.puntos.length - 1]
    if (modo === 'franja') actual.puntos = [actual.puntos[0], p]
    else if (Math.hypot(p[0] - ultimo[0], p[1] - ultimo[1]) >= PASO) actual.puntos = [...actual.puntos, p]
    if (modo !== 'punto') setTrazo(actual.puntos)
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    if (gesto.tiene(e.pointerId)) {
      gesto.quitar(e.pointerId)
      return
    }
    const actual = dibujo.current
    if (!actual || actual.id !== e.pointerId) return
    const p = punto(e)
    const inicio = actual.puntos[0]
    cancelarDibujo()
    if (modo === 'punto') {
      if (Math.hypot(p[0] - inicio[0], p[1] - inicio[1]) < MOVIMIENTO_DE_TOQUE) onTerminar([inicio])
      return
    }
    onTerminar(modo === 'franja' ? [inicio, p] : [...actual.puntos, p])
  }

  return (
    <div
      ref={superficie}
      className={estilos.superficie}
      style={{ width: ancho, height: alto }}
      data-superficie-de-dibujo={modo}
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={(e) => {
        if (gesto.tiene(e.pointerId)) gesto.quitar(e.pointerId)
        else if (dibujo.current?.id === e.pointerId) cancelarDibujo()
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {modo === 'contorno' && trazo.length > 1 && (
        <svg className={estilos.trazo} aria-hidden="true">
          <polyline points={trazo.join(' ')} />
        </svg>
      )}
      {modo === 'franja' && trazo.length > 1 && <ZonaBloqueada desde={aCoordenadas(trazo[0])} hasta={aCoordenadas(trazo[1])} />}
    </div>
  )
}
