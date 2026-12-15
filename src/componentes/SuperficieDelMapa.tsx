// Superficie para mover el mapa (SCRUM-213): en 1.0 y sus variantes, 1.1 y 1.5 se arrastra con un
// dedo o con el botón izquierdo del ratón; con dos dedos o la rueda, además, se acerca y se aleja
// alrededor de los dedos o del cursor (SCRUM-214). Va entre la capa del mapa y los controles, y mide lo mismo
// que el contenedor del mapa: los controles reciben su toque y el resto de la pantalla mueve el mapa.
// Lo que se abre encima (modales, selector de lote, recorrido) la tapa, así que entonces no se mueve.
// Sin satélite (imagen fija) no hace nada.
// SCRUM-223: un toque sin arrastre (un solo dedo o el botón izquierdo, que se mueve menos de 8 px) se
// avisa con onToque, para que la pantalla abra la hoja del líder que haya debajo. Si el dedo arrastra,
// solo se mueve el mapa. El toque se reconoce al levantar el dedo, pero se avisa en el click que el
// navegador manda justo después: si la hoja se abriera antes, ese click caería en su zona de fuera y
// la cerraría al momento (pasa con el dedo en los líderes que quedan por encima de la hoja).
import { useRef, type MouseEvent, type PointerEvent } from 'react'
import { useProyeccion, type Punto } from '../estado/mapa'
import { crearGestoDelMapa, useRuedaDelMapa } from './gestoDelMapa'
import estilos from './SuperficieDelMapa.module.css'

/** Lo que puede moverse el dedo en un toque sin que cuente como arrastre. */
const HOLGURA_DEL_TOQUE = 8

type Props = {
  /** Toque sin arrastre, en píxeles de la pantalla del mapa. */
  onToque?: (punto: Punto) => void
}

export default function SuperficieDelMapa({ onToque }: Props) {
  const { ancho, alto } = useProyeccion()
  const gesto = useRef(crearGestoDelMapa()).current
  /** Dónde empezó el toque; se olvida si entra otro dedo o el dedo se aleja. */
  const toque = useRef<{ id: number; inicio: Punto } | null>(null)
  /** El último toque reconocido, que espera a su click para avisarse. */
  const tocado = useRef(false)
  const superficie = useRef<HTMLDivElement>(null)
  useRuedaDelMapa(superficie)

  const punto = (e: MouseEvent<HTMLDivElement>): Punto => {
    const caja = e.currentTarget.getBoundingClientRect()
    return [e.clientX - caja.left, e.clientY - caja.top]
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    gesto.quitar(e.pointerId)
    if (toque.current?.id !== e.pointerId) return
    toque.current = null
    if (e.type === 'pointerup') tocado.current = true
  }

  return (
    <div
      ref={superficie}
      className={estilos.superficie}
      style={{ width: ancho, height: alto }}
      data-superficie-del-mapa
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // Sin captura, el arrastre sigue mientras el dedo no salga de la superficie.
        }
        const p = punto(e)
        tocado.current = false
        toque.current = gesto.dedos === 0 ? { id: e.pointerId, inicio: p } : null
        gesto.poner(e.pointerId, p)
      }}
      onPointerMove={(e) => {
        const p = punto(e)
        const t = toque.current
        if (t?.id === e.pointerId && Math.hypot(p[0] - t.inicio[0], p[1] - t.inicio[1]) > HOLGURA_DEL_TOQUE) toque.current = null
        gesto.mover(e.pointerId, p)
      }}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onClick={(e) => {
        if (!tocado.current) return
        tocado.current = false
        onToque?.(punto(e))
      }}
    />
  )
}
