// ¿Está el punto dentro del polígono? (algoritmo del rayo)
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
