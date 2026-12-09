// Campo de búsqueda - Figma: página Components, nodo 481:324.
// Buscador de lugares sobre el mapa del paso 1 del alta (¿Dónde está tu finca?): lleva al pueblo
// o al paraje y después se ajusta el punto tocando el mapa.
// Estado Vacío (muestra la pista) o Escribiendo (el texto con el cursor y el borde de foco).
// Lleva el Icono/Buscar (481:15), que es la lupa de Lucide.
import { Search } from 'lucide-react'
import estilos from './CampoDeBusqueda.module.css'

export type EstadoDeCampoDeBusqueda = 'Vacío' | 'Escribiendo'

type Props = {
  estado?: EstadoDeCampoDeBusqueda
  /** Texto escrito (solo en Escribiendo). */
  texto?: string
  /** Pista que se ve con el campo vacío. */
  pista?: string
  onClick?: () => void
}

export default function CampoDeBusqueda({
  estado = 'Vacío',
  texto = '',
  pista = 'Busca tu pueblo o paraje',
  onClick,
}: Props) {
  const escribiendo = estado === 'Escribiendo'
  return (
    <button
      type="button"
      className={`${estilos.campo} ${escribiendo ? estilos.escribiendo : ''}`}
      aria-label={escribiendo ? `Buscar: ${texto}` : pista}
      onClick={onClick}
    >
      <Search className={estilos.icono} aria-hidden="true" />
      <span className={escribiendo ? estilos.texto : estilos.pista}>{escribiendo ? texto : pista}</span>
      {escribiendo && <span className={estilos.cursor} aria-hidden="true" />}
    </button>
  )
}
