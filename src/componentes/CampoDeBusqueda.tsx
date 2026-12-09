// Campo de búsqueda - Figma: página Components, nodo 481:324.
// Buscador de lugares sobre el mapa del paso 1 del alta (¿Dónde está tu finca?): lleva al pueblo
// o al paraje y después se ajusta el punto tocando el mapa.
// Estado Vacío (muestra la pista; tocarlo abre la búsqueda) o Escribiendo (campo real con el borde
// de foco). Lleva el Icono/Buscar (481:15), que es la lupa de Lucide.
import { Search } from 'lucide-react'
import estilos from './CampoDeBusqueda.module.css'

export type EstadoDeCampoDeBusqueda = 'Vacío' | 'Escribiendo'

type Props = {
  estado?: EstadoDeCampoDeBusqueda
  /** Texto escrito (solo en Escribiendo). */
  texto?: string
  onCambiar?: (texto: string) => void
  /** Pista que se ve con el campo vacío. */
  pista?: string
  /** Solo en Vacío: se toca para empezar a buscar. */
  onClick?: () => void
}

export default function CampoDeBusqueda({
  estado = 'Vacío',
  texto = '',
  onCambiar,
  pista = 'Busca tu pueblo o paraje',
  onClick,
}: Props) {
  if (estado === 'Escribiendo') {
    return (
      <label className={`${estilos.campo} ${estilos.escribiendo}`}>
        <Search className={estilos.icono} aria-hidden="true" />
        <input
          className={estilos.entrada}
          type="search"
          value={texto}
          placeholder={pista}
          aria-label={pista}
          autoFocus
          onChange={(e) => onCambiar?.(e.target.value)}
        />
      </label>
    )
  }

  return (
    <button type="button" className={estilos.campo} aria-label={pista} onClick={onClick}>
      <Search className={estilos.icono} aria-hidden="true" />
      <span className={estilos.pista}>{pista}</span>
    </button>
  )
}
