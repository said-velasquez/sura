// Etiqueta de lote - Figma: página Components, nodo 550:401 (SCRUM-218).
// Nombre de un lote sobre el mapa de 4.1 Descargar sector, con su marca: No elegido (círculo vacío,
// fondo blanco) o Elegido (marca con el icono Hecho, fondo petróleo). Se toca para elegirlo o quitarlo.
// Es un botón para el teclado; con el dedo o el ratón, 4.1 recoge el toque en la superficie del mapa
// (así arrastrar desde una etiqueta mueve el mapa).
import { forwardRef } from 'react'
import { Check } from 'lucide-react'
import estilos from './EtiquetaDeLote.module.css'

type Props = {
  lote: string
  elegido: boolean
  onClick: () => void
}

const EtiquetaDeLote = forwardRef<HTMLButtonElement, Props>(function EtiquetaDeLote({ lote, elegido, onClick }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={`${estilos.etiqueta} ${elegido ? estilos.elegido : ''}`}
      aria-pressed={elegido}
      onClick={onClick}
    >
      <span className={estilos.marca} aria-hidden="true">
        {elegido && <Check className={estilos.icono} strokeWidth={3} />}
      </span>
      {lote}
    </button>
  )
})

export default EtiquetaDeLote
