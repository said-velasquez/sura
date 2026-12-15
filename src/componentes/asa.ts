// Dónde va el asa para mover una zona entera en 5.4 (SCRUM-215). La usan la superficie de edición,
// que dibuja el asa, y la Zona de pasto, que pone su etiqueta debajo.
// El asa va en el centro de la zona; en una zona bloqueada en línea (SCRUM-217), sobre la línea, lo
// más cerca de su mitad sin tapar ningún punto. Si la zona es tan pequeña que el asa taparía alguno
// de sus puntos, se separa y va debajo de la zona, para que se puedan tocar los dos.
import type { Punto } from '../estado/mapa'
import type { FormaDeBloqueo } from '../estado/zonas'
import { puntoDeDentro } from '../flujos/flujo-1/ruta-y-envio/geometria'
import { largoDeLaLinea, puntoDeLaLinea } from './franja'

/** El asa mide 40 px y cada punto unos 12: a menos de 26 px de su centro, el asa taparía el punto. */
const SEPARACION_MINIMA = 26
/** Separada, el centro del asa queda a 48 px del punto más bajo: las zonas táctiles no se solapan. */
const DISTANCIA_FUERA = 48

const tapaAlguno = (puntos: Punto[], [cx, cy]: Punto) => puntos.some(([x, y]) => Math.hypot(x - cx, y - cy) < SEPARACION_MINIMA)

export function centroDelAsa(puntos: Punto[], forma: FormaDeBloqueo = 'Área'): Punto {
  let centro = puntoDeDentro(puntos)
  if (forma === 'Línea') {
    // Desde la mitad de la línea hacia los dos lados, cada 2 px, hasta encontrar un sitio libre.
    const largo = largoDeLaLinea(puntos)
    centro = puntoDeLaLinea(puntos, largo / 2)
    for (let paso = 0; paso <= largo / 2; paso += 2) {
      const libre = [largo / 2 - paso, largo / 2 + paso].map((d) => puntoDeLaLinea(puntos, d)).find((p) => !tapaAlguno(puntos, p))
      if (libre) return libre
    }
  }
  if (!tapaAlguno(puntos, centro)) return centro
  return [centro[0], Math.max(...puntos.map((p) => p[1])) + DISTANCIA_FUERA]
}
