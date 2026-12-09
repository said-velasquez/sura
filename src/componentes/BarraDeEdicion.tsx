// Barra de edición - Figma: página Components, nodo 30:239.
// Sustituye a la Barra de pestañas entre 1.2 y 1.4. Deshacer quita el último trazo o punto;
// Cancelar abre "¿Descartar los cambios?". Estados: Por defecto o Sin nada que deshacer.
import { Undo2, X } from 'lucide-react'
import Boton from './Boton'
import estilos from './BarraDeEdicion.module.css'

type Props = {
  puedeDeshacer: boolean
  onDeshacer: () => void
  onCancelar: () => void
}

export default function BarraDeEdicion({ puedeDeshacer, onDeshacer, onCancelar }: Props) {
  return (
    <div className={estilos.barra} data-barra-de-edicion>
      <Boton
        tipo="Texto"
        texto="Deshacer"
        icono={<Undo2 />}
        estado={puedeDeshacer ? 'Por defecto' : 'Desactivado'}
        onClick={onDeshacer}
      />
      <Boton tipo="Texto" texto="Cancelar" icono={<X />} onClick={onCancelar} />
    </div>
  )
}
