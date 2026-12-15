// Dónde va el asa para mover una zona entera en 5.4 (SCRUM-215). La usan la superficie de edición,
// que dibuja el asa, y la Zona de pasto, que pone su etiqueta debajo.
// El asa va en el centro de la zona. Si la zona es tan pequeña que el asa taparía alguno de sus
// puntos, se separa y va debajo de la zona, para que se puedan tocar los dos.
import type { Punto } from '../estado/mapa'
import { puntoDeDentro } from '../flujos/flujo-1/ruta-y-envio/geometria'

/** El asa mide 40 px y cada punto unos 12: a menos de 26 px de su centro, el asa taparía el punto. */
const SEPARACION_MINIMA = 26
/** Separada, el centro del asa queda a 48 px del punto más bajo: las zonas táctiles no se solapan. */
const DISTANCIA_FUERA = 48

export function centroDelAsa(puntos: Punto[]): Punto {
  const centro = puntoDeDentro(puntos)
  const tapa = puntos.some(([x, y]) => Math.hypot(x - centro[0], y - centro[1]) < SEPARACION_MINIMA)
  if (!tapa) return centro
  return [centro[0], Math.max(...puntos.map((p) => p[1])) + DISTANCIA_FUERA]
}
