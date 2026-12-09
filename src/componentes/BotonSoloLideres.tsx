// Botón Solo líderes - Figma: página Components, nodo 227:257.
// Círculo de 56 px con la corona: Apagado (blanco) o Encendido (petróleo, solo se ven los líderes).
import { Crown } from 'lucide-react'
import estilos from './BotonSoloLideres.module.css'

type Props = {
  encendido?: boolean
  onClick?: () => void
}

export default function BotonSoloLideres({ encendido = false, onClick }: Props) {
  return (
    <button
      type="button"
      className={`${estilos.circulo} ${encendido ? estilos.encendido : ''}`}
      aria-label="Ver solo líderes"
      aria-pressed={encendido}
      onClick={onClick}
    >
      <Crown className={estilos.icono} aria-hidden="true" />
    </button>
  )
}
