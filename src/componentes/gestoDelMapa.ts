// Arrastre del mapa con uno o dos dedos, o con el ratón (SCRUM-213). El mapa se mueve lo mismo que el
// centro de los dedos, sin animación, así que el terreno va pegado al dedo. Cuando entra o sale un
// dedo se toma el centro nuevo como punto de partida, para que el mapa no dé un salto.
import { moverPixeles, type Punto } from '../estado/mapa'

export type GestoDelMapa = ReturnType<typeof crearGestoDelMapa>

export function crearGestoDelMapa() {
  const dedos = new Map<number, Punto>()
  let anterior: Punto | null = null

  const centro = (): Punto | null => {
    if (dedos.size === 0) return null
    let x = 0
    let y = 0
    dedos.forEach(([dx, dy]) => {
      x += dx
      y += dy
    })
    return [x / dedos.size, y / dedos.size]
  }

  return {
    /** Entra un dedo (o se pulsa el botón del ratón). */
    poner(id: number, punto: Punto) {
      dedos.set(id, punto)
      anterior = centro()
    },
    /** Se mueve un dedo: el mapa sigue al centro de los dedos. */
    mover(id: number, punto: Punto) {
      if (!dedos.has(id)) return
      dedos.set(id, punto)
      const actual = centro()
      if (anterior && actual) moverPixeles(actual[0] - anterior[0], actual[1] - anterior[1])
      anterior = actual
    },
    /** Sale un dedo (o se suelta el botón). */
    quitar(id: number) {
      dedos.delete(id)
      anterior = centro()
    },
    tiene: (id: number) => dedos.has(id),
    get dedos() {
      return dedos.size
    },
  }
}
