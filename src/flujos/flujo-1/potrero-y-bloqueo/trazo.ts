// Cierre y validación del trazo del potrero (1.2 y 1.2.1).
// El dedo dibuja el contorno; al soltarlo, la app cierra el trazo uniendo el último punto con el
// primero. Si los bordes se cruzan o la zona es demasiado pequeña, el trazo no es válido.
// Editar una zona guardada (5.4, SCRUM-215) usa la misma comprobación (formaValida) y deja el
// potrero en 12 puntos como mucho (reducirPuntos), para que se puedan arrastrar con el dedo.
// SCRUM-217: el tamaño mínimo (del potrero y de una zona bloqueada en área) se mide en metros del
// terreno, así que la misma zona da lo mismo con cualquier zoom, al dibujarla y al editarla en 5.4.
// Lo que sigue en px son las holguras del dedo: cerrar el trazo, los temblores y el toque.
import { aCoordenadas, pixelesDeMetros } from '../../../estado/mapa'
import type { Punto } from '../../../estado/useSura'

/** Área mínima del potrero en m² (unos 42 × 42 m: lo que medían 60 × 60 px con el zoom inicial de 1.0). */
export const AREA_MINIMA = 1810
/**
 * Área mínima de una zona bloqueada en área, en m² (unos 23 × 23 m: lo que medían 32 × 32 px con el
 * zoom inicial de 1.0); por debajo, es una línea.
 */
export const AREA_MINIMA_DE_BLOQUEO = 515
/** Si el dedo vuelve a menos de esta distancia del inicio, el trazo se corta ahí (se pasó de largo). */
const DISTANCIA_DE_CIERRE = 24
/** Tolerancia al simplificar el trazo (quita los temblores del dedo). */
const TOLERANCIA = 3
/** Un trazo más corto que esto es un toque, no un dibujo. */
export const LONGITUD_DE_TOQUE = 12

const distancia = (a: Punto, b: Punto) => Math.hypot(a[0] - b[0], a[1] - b[1])

export function longitud(puntos: Punto[]) {
  let total = 0
  for (let i = 1; i < puntos.length; i++) total += distancia(puntos[i - 1], puntos[i])
  return total
}

/** Simplificación de Ramer-Douglas-Peucker. */
function simplificar(puntos: Punto[], tolerancia: number): Punto[] {
  if (puntos.length < 3) return puntos
  const [a, b] = [puntos[0], puntos[puntos.length - 1]]
  let maxima = 0
  let indice = 0
  for (let i = 1; i < puntos.length - 1; i++) {
    const d = distanciaASegmento(puntos[i], a, b)
    if (d > maxima) {
      maxima = d
      indice = i
    }
  }
  if (maxima <= tolerancia) return [a, b]
  const izquierda = simplificar(puntos.slice(0, indice + 1), tolerancia)
  const derecha = simplificar(puntos.slice(indice), tolerancia)
  return [...izquierda.slice(0, -1), ...derecha]
}

function distanciaASegmento(p: Punto, a: Punto, b: Punto) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const largo = dx * dx + dy * dy
  if (largo === 0) return distancia(p, a)
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / largo))
  return distancia(p, [a[0] + t * dx, a[1] + t * dy])
}

/** Área en px² de la pantalla. */
export function area(poligono: Punto[]) {
  let suma = 0
  for (let i = 0; i < poligono.length; i++) {
    const [x1, y1] = poligono[i]
    const [x2, y2] = poligono[(i + 1) % poligono.length]
    suma += x1 * y2 - x2 * y1
  }
  return Math.abs(suma) / 2
}

/** Área en m² del terreno de un polígono dibujado en px, con la escala del zoom actual. */
export function areaEnMetros(poligono: Punto[]) {
  if (poligono.length < 3) return 0
  const pixelesPorMetro = pixelesDeMetros(1, aCoordenadas(poligono[0])[1])
  return area(poligono) / pixelesPorMetro ** 2
}

const orientacion = (a: Punto, b: Punto, c: Punto) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))

function seCruzan(a: Punto, b: Punto, c: Punto, d: Punto) {
  return orientacion(a, b, c) * orientacion(a, b, d) < 0 && orientacion(c, d, a) * orientacion(c, d, b) < 0
}

/** ¿Algún borde del polígono cerrado cruza a otro que no sea su vecino? */
export function bordesCruzados(poligono: Punto[]) {
  const n = poligono.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue
      if (seCruzan(poligono[i], poligono[(i + 1) % n], poligono[j], poligono[(j + 1) % n])) return true
    }
  }
  return false
}

/** Por debajo de esta compacidad (4π por el área entre el perímetro al cuadrado: 1 en un círculo) un área es casi recta. */
const COMPACIDAD_MINIMA = 0.1

/**
 * Una zona bloqueada cerrada que en realidad es una línea (SCRUM-217): demasiado pequeña o casi
 * recta. Se guarda como línea en vez de dar error.
 */
export function pareceUnaLinea(poligono: Punto[]) {
  const perimetro = longitud([...poligono, poligono[0]])
  return areaEnMetros(poligono) < AREA_MINIMA_DE_BLOQUEO || (perimetro > 0 && (4 * Math.PI * area(poligono)) / perimetro ** 2 < COMPACIDAD_MINIMA)
}

/** ¿Es una zona válida? Sus bordes no se cruzan y no es demasiado pequeña (área mínima en m²). */
export function formaValida(poligono: Punto[], areaMinima = AREA_MINIMA) {
  return poligono.length >= 3 && areaEnMetros(poligono) >= areaMinima && !bordesCruzados(poligono)
}

/**
 * El polígono con `maximo` puntos como mucho: se simplifica con una tolerancia cada vez mayor (en px)
 * hasta que quepa. Se trata como cerrado: el primer punto también cuenta como último.
 */
export function reducirPuntos(poligono: Punto[], maximo: number): Punto[] {
  let puntos = poligono
  for (let tolerancia = TOLERANCIA; puntos.length > maximo; tolerancia *= 1.5) {
    puntos = simplificar([...poligono, poligono[0]], tolerancia).slice(0, -1)
  }
  return puntos
}

/** Cierra el trazo y lo devuelve como polígono, o null si no es válido. */
export function cerrarTrazo(trazo: Punto[]): Punto[] | null {
  let puntos = trazo
  // Si el dedo vuelve al inicio y se pasa un poco, se corta donde volvió.
  const vuelta = puntos.findIndex((p, i) => i > puntos.length / 2 && distancia(p, puntos[0]) < DISTANCIA_DE_CIERRE)
  if (vuelta > 0) puntos = puntos.slice(0, vuelta)
  const poligono = simplificar(puntos, TOLERANCIA)
  if (!formaValida(poligono)) return null
  return poligono.map(([x, y]) => [Math.round(x), Math.round(y)])
}
