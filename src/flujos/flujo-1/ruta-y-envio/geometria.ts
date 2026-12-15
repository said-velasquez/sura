// ¿Está el punto dentro del polígono? (algoritmo del rayo), y un punto de dentro del polígono.
// Trabaja con coordenadas del terreno [longitud, latitud]: en una finca, tratarlas como un plano no
// cambia la respuesta.
import type { Coordenadas } from '../../../estado/mapa'

export function dentroDe([x, y]: Coordenadas, poligono: Coordenadas[]) {
  let dentro = false
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i]
    const [xj, yj] = poligono[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro
  }
  return dentro
}

/**
 * Un punto dentro del polígono, lo más centrado posible (SCRUM-215: el final de la ruta cuando el
 * potrero cambia y lo deja fuera). Es el centroide; si cae fuera (potrero en forma de L), se acerca
 * a cada esquina hasta encontrar uno de dentro.
 */
export function puntoDeDentro(poligono: Coordenadas[]): Coordenadas {
  let [cx, cy, a] = [0, 0, 0]
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i]
    const [xj, yj] = poligono[j]
    const cruz = xj * yi - xi * yj
    a += cruz
    cx += (xj + xi) * cruz
    cy += (yj + yi) * cruz
  }
  const centro: Coordenadas = a ? [cx / (3 * a), cy / (3 * a)] : poligono[0]
  if (dentroDe(centro, poligono)) return centro
  for (const t of [0.5, 0.75, 0.9]) {
    for (const [x, y] of poligono) {
      const p: Coordenadas = [centro[0] + (x - centro[0]) * t, centro[1] + (y - centro[1]) * t]
      if (dentroDe(p, poligono)) return p
    }
  }
  return poligono[0]
}
