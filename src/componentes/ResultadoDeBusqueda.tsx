// Resultado de búsqueda - Figma: página Components, nodo 483:285.
// Una fila de resultados del Campo de búsqueda: tocarla lleva el mapa a ese lugar.
// Las filas se apilan dentro de una tarjeta blanca con Sombra/Flotante (ver ListaDeResultados).
// Lleva el Icono/Última posición (20:87), que es el pin de Lucide.
import type { ReactNode } from 'react'
import { MapPin } from 'lucide-react'
import estilos from './ResultadoDeBusqueda.module.css'

type Props = {
  lugar: string
  detalle: string
  onClick?: () => void
}

export default function ResultadoDeBusqueda({ lugar, detalle, onClick }: Props) {
  return (
    <button type="button" className={estilos.resultado} onClick={onClick}>
      <MapPin className={estilos.icono} aria-hidden="true" />
      <span className={estilos.textos}>
        <span className={estilos.lugar}>{lugar}</span>
        <span className={estilos.detalle}>{detalle}</span>
      </span>
    </button>
  )
}

/** Tarjeta blanca con Sombra/Flotante que agrupa los resultados. */
export function ListaDeResultados({ children }: { children: ReactNode }) {
  return <div className={estilos.lista}>{children}</div>
}
