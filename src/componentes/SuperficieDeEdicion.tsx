// Superficie para editar una zona guardada (5.4, SCRUM-215). Mide lo mismo que el contenedor del mapa.
// Cada punto de la zona tiene una zona táctil de 48 px: si el dedo (o el botón izquierdo del ratón)
// empieza ahí, arrastra ese punto; si empieza fuera, mueve el mapa como en 1.0. Con dos dedos se
// mueve y se acerca el mapa (si el segundo dedo llega mientras se arrastra un punto, el punto se
// queda donde estaba en ese momento), y la rueda acerca sin mover ningún punto.
import { useRef, useState, type PointerEvent } from 'react'
import { useProyeccion, type Coordenadas, type Punto } from '../estado/mapa'
import { crearGestoDelMapa, useRuedaDelMapa } from './gestoDelMapa'
import estilos from './SuperficieDeEdicion.module.css'

type Props = {
  puntos: Coordenadas[]
  /** Se ha movido el punto `indice` a esas coordenadas. */
  onMover: (indice: number, punto: Coordenadas) => void
}

/** Radio de la zona táctil de cada punto: 48 px de diámetro. */
const RADIO_TACTIL = 24

export default function SuperficieDeEdicion({ puntos, onMover }: Props) {
  const { ancho, alto, aPixel, aCoordenadas } = useProyeccion()
  const gesto = useRef(crearGestoDelMapa()).current
  const superficie = useRef<HTMLDivElement>(null)
  useRuedaDelMapa(superficie)
  /** Dedo que arrastra un punto, qué punto y la distancia del dedo al centro del punto. */
  const arrastre = useRef<{ id: number; indice: number; desfase: Punto } | null>(null)
  const [sobreUnPunto, setSobreUnPunto] = useState(false)

  const posicion = (e: PointerEvent<HTMLDivElement>): Punto => {
    const caja = e.currentTarget.getBoundingClientRect()
    return [e.clientX - caja.left, e.clientY - caja.top]
  }

  /** El punto más cercano dentro de la zona táctil, o -1. */
  const puntoEn = ([x, y]: Punto) => {
    let elegido = -1
    let menor = RADIO_TACTIL
    puntos.forEach((c, i) => {
      const [px, py] = aPixel(c)
      const d = Math.hypot(px - x, py - y)
      if (d <= menor) {
        menor = d
        elegido = i
      }
    })
    return elegido
  }

  const empezar = (e: PointerEvent<HTMLDivElement>) => {
    const esRaton = e.pointerType === 'mouse'
    if (esRaton && e.button !== 0 && e.button !== 2) return
    const p = posicion(e)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Sin captura el gesto sigue funcionando mientras el dedo no salga de la superficie.
    }
    const actual = arrastre.current
    if (actual && !esRaton) {
      // Segundo dedo: se deja el punto y los dos dedos mueven el mapa.
      arrastre.current = null
      const [px, py] = aPixel(puntos[actual.indice])
      gesto.poner(actual.id, [px + actual.desfase[0], py + actual.desfase[1]])
      gesto.poner(e.pointerId, p)
      return
    }
    const indice = esRaton && e.button === 2 ? -1 : gesto.dedos > 0 ? -1 : puntoEn(p)
    if (indice < 0) {
      gesto.poner(e.pointerId, p)
      return
    }
    const [px, py] = aPixel(puntos[indice])
    arrastre.current = { id: e.pointerId, indice, desfase: [p[0] - px, p[1] - py] }
  }

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const p = posicion(e)
    if (gesto.tiene(e.pointerId)) {
      gesto.mover(e.pointerId, p)
      return
    }
    const actual = arrastre.current
    if (actual?.id === e.pointerId) {
      onMover(actual.indice, aCoordenadas([p[0] - actual.desfase[0], p[1] - actual.desfase[1]]))
      return
    }
    // Con el ratón, el cursor dice si debajo hay un punto que se puede arrastrar.
    if (e.pointerType === 'mouse' && e.buttons === 0) setSobreUnPunto(puntoEn(p) >= 0)
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    if (gesto.tiene(e.pointerId)) gesto.quitar(e.pointerId)
    else if (arrastre.current?.id === e.pointerId) arrastre.current = null
  }

  return (
    <div
      ref={superficie}
      className={`${estilos.superficie} ${sobreUnPunto ? estilos.sobreUnPunto : ''}`}
      style={{ width: ancho, height: alto }}
      data-superficie-de-edicion
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
