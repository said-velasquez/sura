// Selector de lote desplegado (Figma: nodo 30:56) con sus Opciones de lote (nodo 30:54).
// Se abre desde el chip del lote. La opción del lote activo va Seleccionada (fondo petróleo claro
// y el icono Hecho).
import { Check } from 'lucide-react'
import type { Lote } from '../estado/useSura'
import estilos from './SelectorDeLote.module.css'

type Props = {
  lotes: Lote[]
  loteActivoId: string
  onElegir: (id: string) => void
}

export function detalleDeLote(lote: Lote) {
  return `${lote.animales} animales, ${lote.lideres} líderes con collar`
}

export default function SelectorDeLote({ lotes, loteActivoId, onElegir }: Props) {
  return (
    <div className={estilos.selector} role="listbox" aria-label="Lotes">
      {lotes.map((lote) => {
        const seleccionada = lote.id === loteActivoId
        return (
          <button
            key={lote.id}
            type="button"
            role="option"
            aria-selected={seleccionada}
            className={`${estilos.opcion} ${seleccionada ? estilos.seleccionada : ''}`}
            onClick={() => onElegir(lote.id)}
          >
            <span className={estilos.textos}>
              <span className={estilos.nombre}>{lote.nombre}</span>
              <span className={estilos.detalle}>{detalleDeLote(lote)}</span>
            </span>
            {seleccionada && <Check className={estilos.icono} aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}
