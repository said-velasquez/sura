// Asa para mover - Figma: parte de la variante Editando de Zona de pasto (548:464) y de Zona
// bloqueada (33:212), con el Icono/Mover (559:7906).
// Círculo blanco de 40 px con sombra flotante y las cuatro flechas en petróleo, en el centro de la
// zona que se edita en 5.4 (SCRUM-215). Su zona táctil es de 48 px. El arrastre lo lleva la
// superficie de edición; con el teclado, el asa recibe el foco y las flechas mueven la zona (con
// Mayúsculas, más deprisa).
import type { KeyboardEvent } from 'react'
import type { Punto } from '../estado/mapa'
import { IconoMover } from './iconos'
import estilos from './AsaParaMover.module.css'

type Props = {
  /** Centro del asa, en píxeles de la pantalla del mapa. */
  en: Punto
  /** Nombre accesible: "Mover Potrero 1". */
  etiqueta: string
  /** Una flecha del teclado: cuántos píxeles se mueve la zona. */
  onMover: (desplazamiento: Punto) => void
}

/** Píxeles por pulsación de flecha (con Mayúsculas, cuatro veces más). */
const PASO = 8

const direccion: Record<string, Punto> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
}

export default function AsaParaMover({ en: [x, y], etiqueta, onMover }: Props) {
  const tecla = (e: KeyboardEvent<HTMLButtonElement>) => {
    const d = direccion[e.key]
    if (!d) return
    e.preventDefault()
    const paso = e.shiftKey ? PASO * 4 : PASO
    onMover([d[0] * paso, d[1] * paso])
  }
  return (
    <button type="button" className={estilos.asa} style={{ left: x, top: y }} aria-label={etiqueta} onKeyDown={tecla}>
      <IconoMover className={estilos.icono} aria-hidden="true" />
    </button>
  )
}
