// Cabecera del mapa - Figma: página Components, nodo 30:40.
// Chip del lote sobre el mapa, en una línea: punto de estado, nombre del lote con flecha
// para abrir el selector y estado corto. El estado mide 93 px como máximo y el chip 297 px,
// cortados con puntos suspensivos si no caben.
// Estados: Normal ("3/3 líderes"), Alerta abierta ("1 alerta abierta"),
// Zonas activas ("Zonas activas") y Pendiente de envío ("Por enviar").
import { ChevronDown } from 'lucide-react'
import estilos from './CabeceraDelMapa.module.css'

export type EstadoDeCabecera = 'Normal' | 'Alerta abierta' | 'Zonas activas' | 'Pendiente de envío'

type Props = {
  estado?: EstadoDeCabecera
  lote?: string
  /** Texto corto del estado; si no se pasa, se usa el de Figma para cada estado. */
  resumen?: string
  onAbrirSelector?: () => void
}

const resumenPorEstado: Record<EstadoDeCabecera, string> = {
  Normal: '3/3 líderes',
  'Alerta abierta': '1 alerta abierta',
  'Zonas activas': 'Zonas activas',
  'Pendiente de envío': 'Por enviar',
}

const clasePorEstado: Record<EstadoDeCabecera, string> = {
  Normal: estilos.correcto,
  'Alerta abierta': estilos.alerta,
  'Zonas activas': estilos.correcto,
  'Pendiente de envío': estilos.aviso,
}

export default function CabeceraDelMapa({
  estado = 'Normal',
  lote = 'Lote Producción',
  resumen,
  onAbrirSelector,
}: Props) {
  return (
    <div className={`${estilos.cabecera} ${clasePorEstado[estado]}`}>
      <button type="button" className={estilos.selector} onClick={onAbrirSelector} aria-haspopup="listbox">
        <span className={estilos.punto} aria-hidden="true" />
        <span className={estilos.lote}>{lote}</span>
        <ChevronDown className={estilos.flecha} aria-hidden="true" />
      </button>
      <span className={estilos.estado}>{resumen ?? resumenPorEstado[estado]}</span>
    </div>
  )
}
