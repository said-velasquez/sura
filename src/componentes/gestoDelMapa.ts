// Gestos del mapa (SCRUM-213 y SCRUM-214).
// Arrastre con uno o dos dedos, o con el ratón: el mapa se mueve lo mismo que el centro de los dedos,
// sin animación, así que el terreno va pegado al dedo. Con dos dedos, además, se acerca o se aleja
// alrededor de los dedos según se separan o se juntan. Cuando entra o sale un dedo se toma la postura
// nueva como punto de partida, para que el mapa no dé un salto.
// Rueda del ratón: acerca o aleja alrededor del cursor.
import { useEffect, type RefObject } from 'react'
import { moverPixeles, zoomAlrededor, type Punto } from '../estado/mapa'

export type GestoDelMapa = ReturnType<typeof crearGestoDelMapa>

type Postura = { centro: Punto; separacion: number }

export function crearGestoDelMapa() {
  const dedos = new Map<number, Punto>()
  let anterior: Postura | null = null

  /** Centro de los dedos y separación media de cada dedo a ese centro. */
  const postura = (): Postura | null => {
    if (dedos.size === 0) return null
    let x = 0
    let y = 0
    dedos.forEach(([dx, dy]) => {
      x += dx
      y += dy
    })
    const centro: Punto = [x / dedos.size, y / dedos.size]
    let separacion = 0
    dedos.forEach(([dx, dy]) => (separacion += Math.hypot(dx - centro[0], dy - centro[1])))
    return { centro, separacion: separacion / dedos.size }
  }

  return {
    /** Entra un dedo (o se pulsa el botón del ratón). */
    poner(id: number, punto: Punto) {
      dedos.set(id, punto)
      anterior = postura()
    },
    /** Se mueve un dedo: el mapa sigue al centro de los dedos y, con dos, a su separación. */
    mover(id: number, punto: Punto) {
      if (!dedos.has(id)) return
      dedos.set(id, punto)
      const actual = postura()
      if (anterior && actual) {
        moverPixeles(actual.centro[0] - anterior.centro[0], actual.centro[1] - anterior.centro[1])
        if (dedos.size > 1 && anterior.separacion > 0 && actual.separacion > 0) {
          zoomAlrededor(actual.centro, Math.log2(actual.separacion / anterior.separacion))
        }
      }
      anterior = actual
    },
    /** Sale un dedo (o se suelta el botón). */
    quitar(id: number) {
      dedos.delete(id)
      anterior = postura()
    },
    tiene: (id: number) => dedos.has(id),
    get dedos() {
      return dedos.size
    },
  }
}

/** Niveles de zoom por cada px de rueda (una vuelta de la rueda, unos 100 px, es medio nivel). */
const NIVELES_POR_PIXEL_DE_RUEDA = 1 / 200
const PIXELES_POR_LINEA = 40

/**
 * La rueda sobre la superficie acerca o aleja alrededor del cursor. Va con un oyente no pasivo para
 * que el navegador no haga zoom de la página (el pellizco del panel táctil llega como rueda con Ctrl).
 */
export function useRuedaDelMapa(superficie: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const elemento = superficie.current
    if (!elemento) return
    const alGirar = (e: WheelEvent) => {
      e.preventDefault()
      const caja = elemento.getBoundingClientRect()
      const pixeles = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * PIXELES_POR_LINEA : e.deltaY
      const niveles = Math.max(-1, Math.min(1, -pixeles * NIVELES_POR_PIXEL_DE_RUEDA))
      zoomAlrededor([e.clientX - caja.left, e.clientY - caja.top], niveles)
    }
    elemento.addEventListener('wheel', alGirar, { passive: false })
    return () => elemento.removeEventListener('wheel', alGirar)
  }, [superficie])
}
