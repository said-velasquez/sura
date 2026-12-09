// ¿Está el punto dentro del polígono? (algoritmo del rayo)
import type { Punto } from '../../../estado/useSura'

export function dentroDe([x, y]: Punto, poligono: Punto[]) {
  let dentro = false
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i]
    const [xj, yj] = poligono[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro
  }
  return dentro
}
