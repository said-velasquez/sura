// Franja de una zona bloqueada en línea (SCRUM-217; Figma: Zona bloqueada, Forma=Línea, 33:212).
// Una carretera o un camino se marca como una línea de puntos y se pinta como una franja de unos
// 23 m de ancho en el terreno, que al alejar el mapa no baja de 8 px. La franja es un polígono (el
// contorno de la línea con ese ancho), así que se rellena, se raya y se bordea igual que un área.
import type { Punto } from '../estado/mapa'

/** Ancho de la franja en el terreno. */
export const ANCHO_DE_LINEA_EN_METROS = 23
/** Ancho mínimo en la pantalla, para que se siga viendo al alejar el mapa. */
export const ANCHO_MINIMO_DE_LINEA = 8

/** Ancho de la franja en px, con la conversión de metros del mapa a esa latitud. */
export function anchoDeFranja(pixelesDeMetros: (metros: number, latitud: number) => number, latitud: number) {
  return Math.max(ANCHO_MINIMO_DE_LINEA, pixelesDeMetros(ANCHO_DE_LINEA_EN_METROS, latitud))
}

const normal = (a: Punto, b: Punto): Punto => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const largo = Math.hypot(dx, dy) || 1
  return [-dy / largo, dx / largo]
}

/** Lado de la franja a una distancia `r` de la línea (r negativo: el otro lado). */
function lado(puntos: Punto[], r: number): Punto[] {
  const n = puntos.length
  const resultado: Punto[] = []
  for (let i = 0; i < n; i++) {
    const p = puntos[i]
    const n1 = i > 0 ? normal(puntos[i - 1], p) : normal(p, puntos[i + 1])
    const n2 = i < n - 1 ? normal(p, puntos[i + 1]) : n1
    const suma: Punto = [n1[0] + n2[0], n1[1] + n2[1]]
    const largo = Math.hypot(suma[0], suma[1])
    const coseno = largo / 2
    // En los giros muy cerrados, la esquina en punta se corta en dos puntos (bisel).
    if (largo < 1e-6 || coseno < 0.5) {
      resultado.push([p[0] + n1[0] * r, p[1] + n1[1] * r], [p[0] + n2[0] * r, p[1] + n2[1] * r])
    } else {
      const k = r / coseno
      resultado.push([p[0] + (suma[0] / largo) * k, p[1] + (suma[1] / largo) * k])
    }
  }
  return resultado
}

/** Contorno de la franja de `ancho` px a lo largo de los puntos. */
export function franja(puntos: Punto[], ancho: number): Punto[] {
  // Dos puntos seguidos iguales no tienen dirección: se quitan.
  const limpios = puntos.filter((p, i) => i === 0 || p[0] !== puntos[i - 1][0] || p[1] !== puntos[i - 1][1])
  if (limpios.length < 2) return limpios
  return [...lado(limpios, ancho / 2), ...lado(limpios, -ancho / 2).reverse()]
}

function distanciaASegmento(p: Punto, a: Punto, b: Punto) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const largo = dx * dx + dy * dy
  const t = largo === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / largo))
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))
}

/** ¿Cae el píxel sobre la franja? */
export function sobreLaFranja(p: Punto, puntos: Punto[], ancho: number) {
  for (let i = 1; i < puntos.length; i++) if (distanciaASegmento(p, puntos[i - 1], puntos[i]) <= ancho / 2) return true
  return false
}

/** Largo total de la línea, en px. */
export function largoDeLaLinea(puntos: Punto[]) {
  return puntos.slice(1).reduce((suma, p, i) => suma + Math.hypot(p[0] - puntos[i][0], p[1] - puntos[i][1]), 0)
}

/** El punto de la línea a esa distancia de su principio. */
export function puntoDeLaLinea(puntos: Punto[], distancia: number): Punto {
  const tramos = puntos.slice(1).map((p, i) => Math.hypot(p[0] - puntos[i][0], p[1] - puntos[i][1]))
  let falta = distancia
  for (let i = 0; i < tramos.length; i++) {
    if (falta <= tramos[i] && tramos[i] > 0) {
      const t = falta / tramos[i]
      return [puntos[i][0] + (puntos[i + 1][0] - puntos[i][0]) * t, puntos[i][1] + (puntos[i + 1][1] - puntos[i][1]) * t]
    }
    falta -= tramos[i]
  }
  return puntos[puntos.length - 1]
}
