// Botón de herramienta - Figma: página Components, nodo 29:86.
// Herramientas del mapa (Polígono, Bloquear zona, Ruta) y botón "?" de Ayuda:
// círculo de 56 px con sombra flotante y su icono, sin texto (el recorrido en vivo explica cada uno).
// Estados: Por defecto, Activo o Desactivado.
import type { ReactNode } from 'react'
import estilos from './BotonDeHerramienta.module.css'

export type EstadoDeHerramienta = 'Por defecto' | 'Activo' | 'Desactivado'

type Props = {
  /** Icono de Lucide (24 px, trazo 2). */
  icono: ReactNode
  /** Nombre de la herramienta para lectores de pantalla (no se ve). */
  etiqueta: string
  estado?: EstadoDeHerramienta
  onClick?: () => void
}

export default function BotonDeHerramienta({ icono, etiqueta, estado = 'Por defecto', onClick }: Props) {
  return (
    <button
      type="button"
      className={`${estilos.circulo} ${estado === 'Activo' ? estilos.activo : ''}`}
      aria-label={etiqueta}
      aria-pressed={estado === 'Activo'}
      disabled={estado === 'Desactivado'}
      onClick={onClick}
    >
      <span className={estilos.icono} aria-hidden="true">
        {icono}
      </span>
    </button>
  )
}
