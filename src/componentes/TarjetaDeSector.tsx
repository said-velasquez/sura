// Tarjeta de sector - Figma: página Components, nodo 34:287.
// Fila de 4.0 Offline. Descargado: nombre, detalle, el check con "Descargado" y la papelera, que abre
// "¿Eliminar…?" (4.0.1). Descargando (4.1): nombre, tamaño y la Barra de progreso.
import { Check, Trash2 } from 'lucide-react'
import BarraDeProgreso from './BarraDeProgreso'
import estilos from './TarjetaDeSector.module.css'

type Props = {
  nombre: string
  detalle: string
} & ({ estado: 'Descargado'; onEliminar: () => void } | { estado: 'Descargando'; progreso: number })

export default function TarjetaDeSector(props: Props) {
  const { nombre, detalle } = props
  return (
    <div className={estilos.tarjeta}>
      <div className={estilos.fila}>
        <div className={estilos.textos}>
          <p className={estilos.nombre}>{nombre}</p>
          <p className={estilos.detalle}>{detalle}</p>
          {props.estado === 'Descargado' && (
            <p className={estilos.estado}>
              <Check className={estilos.check} strokeWidth={2} aria-hidden="true" />
              Descargado
            </p>
          )}
        </div>
        {props.estado === 'Descargado' && (
          <button type="button" className={estilos.eliminar} aria-label={`Eliminar ${nombre}`} onClick={props.onEliminar}>
            <Trash2 size={24} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>
      {props.estado === 'Descargando' && <BarraDeProgreso progreso={props.progreso} />}
    </div>
  )
}
