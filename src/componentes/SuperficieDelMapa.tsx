// Superficie para mover el mapa (SCRUM-213): en 1.0 y sus variantes, 1.1 y 1.5 se arrastra con un
// dedo o con el botón izquierdo del ratón; con dos dedos o la rueda, además, se acerca y se aleja
// alrededor de los dedos o del cursor (SCRUM-214). Va entre la capa del mapa y los controles, y mide lo mismo
// que el contenedor del mapa: los controles reciben su toque y el resto de la pantalla mueve el mapa.
// Lo que se abre encima (modales, selector de lote, recorrido) la tapa, así que entonces no se mueve.
// Sin satélite (imagen fija) no hace nada.
import { useRef, type PointerEvent } from 'react'
import { useProyeccion, type Punto } from '../estado/mapa'
import { crearGestoDelMapa, useRuedaDelMapa } from './gestoDelMapa'
import estilos from './SuperficieDelMapa.module.css'

export default function SuperficieDelMapa() {
  const { ancho, alto } = useProyeccion()
  const gesto = useRef(crearGestoDelMapa()).current
  const superficie = useRef<HTMLDivElement>(null)
  useRuedaDelMapa(superficie)

  const punto = (e: PointerEvent<HTMLDivElement>): Punto => {
    const caja = e.currentTarget.getBoundingClientRect()
    return [e.clientX - caja.left, e.clientY - caja.top]
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => gesto.quitar(e.pointerId)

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
        gesto.poner(e.pointerId, punto(e))
      }}
      onPointerMove={(e) => gesto.mover(e.pointerId, punto(e))}
      onPointerUp={soltar}
      onPointerCancel={soltar}
    />
  )
}
