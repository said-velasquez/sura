// Control de zoom - Figma: página Components, nodo 546:304 (SCRUM-214).
// Botones + y - del mapa, de 48 × 48 px, en una píldora blanca con la sombra flotante y un separador
// de 24 px entre los dos. Cada toque acerca o aleja un nivel; en el límite (zoom 13 o 18) el botón se
// ve desactivado. Va en 1.0 y sus variantes (encima de las herramientas), en 1.5 (a la derecha, debajo
// del aviso) y en 0.3 (dentro del mapa de la finca). En el modo edición no hay botones.
import { Minus, Plus } from 'lucide-react'
import { cambiarZoom, useZoom } from '../estado/mapa'
import estilos from './ControlDeZoom.module.css'

type Props = {
  puedeAcercar: boolean
  puedeAlejar: boolean
  onAcercar: () => void
  onAlejar: () => void
}

export default function ControlDeZoom({ puedeAcercar, puedeAlejar, onAcercar, onAlejar }: Props) {
  return (
    <div className={estilos.control} role="group" aria-label="Zoom del mapa">
      <button type="button" className={estilos.boton} aria-label="Acercar" disabled={!puedeAcercar} onClick={onAcercar}>
        <Plus aria-hidden="true" />
      </button>
      <span className={estilos.separador} aria-hidden="true" />
      <button type="button" className={estilos.boton} aria-label="Alejar" disabled={!puedeAlejar} onClick={onAlejar}>
        <Minus aria-hidden="true" />
      </button>
    </div>
  )
}

/** Control de zoom del mapa de fondo (1.0 y sus variantes, 1.1 y 1.5). */
export function ZoomDelMapa() {
  const { puedeAcercar, puedeAlejar } = useZoom()
  return (
    <ControlDeZoom
      puedeAcercar={puedeAcercar}
      puedeAlejar={puedeAlejar}
      onAcercar={() => cambiarZoom(1)}
      onAlejar={() => cambiarZoom(-1)}
    />
  )
}
