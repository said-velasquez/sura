// Hoja inferior (0.5c y 3.3c "Escribe el número de serie"): sube desde abajo sobre la pantalla
// oscurecida con el velo. Tocar fuera la cierra. Lleva el agarre, el título, su contenido y los
// botones en fila.
import type { ReactNode } from 'react'
import estilos from './HojaInferior.module.css'

type Props = {
  titulo: string
  onCerrar: () => void
  children: ReactNode
  /** Botones de la hoja, en fila. */
  acciones: ReactNode
}

export default function HojaInferior({ titulo, onCerrar, children, acciones }: Props) {
  return (
    <div className={estilos.velo}>
      <button type="button" className={estilos.fuera} aria-label="Cerrar" onClick={onCerrar} />
      <div className={estilos.hoja} role="dialog" aria-modal="true" aria-label={titulo}>
        <span className={estilos.agarre} aria-hidden="true" />
        <h2 className={estilos.titulo}>{titulo}</h2>
        {children}
        <div className={estilos.acciones}>{acciones}</div>
      </div>
    </div>
  )
}
