// Tarjeta de lote - Figma: página Components, nodo 34:200.
// Fila de 3.0 Rebaño: cada lote con sus animales, sus líderes y la conexión. Al tocarla abre 3.1.
// Seleccionado: el lote que se ve ahora en el mapa (borde de foco).
import { ChevronRight } from 'lucide-react'
import estilos from './TarjetaDeLote.module.css'

type Props = {
  nombre: string
  animales: number
  lideres: number
  seleccionado?: boolean
  onClick?: () => void
}

export default function TarjetaDeLote({ nombre, animales, lideres, seleccionado = false, onClick }: Props) {
  return (
    <button
      type="button"
      className={`${estilos.tarjeta} ${seleccionado ? estilos.seleccionado : ''}`}
      aria-current={seleccionado ? 'true' : undefined}
      onClick={onClick}
    >
      <span className={estilos.textos}>
        <span className={estilos.nombre}>{nombre}</span>
        <span className={estilos.detalle}>
          {animales} animales, {lideres} líderes con collar
        </span>
        <span className={estilos.estado}>
          <span className={estilos.punto} aria-hidden="true" />
          {lideres}/{lideres} líderes conectados
        </span>
      </span>
      <ChevronRight className={estilos.icono} aria-hidden="true" />
    </button>
  )
}
