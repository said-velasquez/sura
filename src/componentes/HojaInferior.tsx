// Hoja inferior (0.5c y 3.3c "Escribe el número de serie", 5.1 Opciones, 5.2 Cambiar nombre y la hoja
// del líder): sube desde abajo sobre la pantalla oscurecida con el velo. Tocar fuera o Escape la cierra. Lleva el agarre,
// el título, su contenido y los botones en fila.
// Compacta (5.1): separación de 8 entre filas y una cabecera con el título y un subtítulo.
import { useEffect, useRef, type ReactNode } from 'react'
import estilos from './HojaInferior.module.css'

type Props = {
  titulo: string
  /** Leyenda debajo del título (5.1: "Potrero activo del Lote Producción, desde hoy 10:15"). */
  subtitulo?: string
  /** Separación de 8 entre filas, como la hoja de opciones de 5.1. */
  compacta?: boolean
  onCerrar: () => void
  children: ReactNode
  /** Botones de la hoja, en fila. */
  acciones?: ReactNode
}

export default function HojaInferior({ titulo, subtitulo, compacta = false, onCerrar, children, acciones }: Props) {
  const cerrar = useRef(onCerrar)
  useEffect(() => {
    cerrar.current = onCerrar
  })
  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrar.current()
    }
    document.addEventListener('keydown', alPulsar)
    return () => document.removeEventListener('keydown', alPulsar)
  }, [])

  return (
    <div className={estilos.velo}>
      <button type="button" className={estilos.fuera} aria-label="Cerrar" onClick={onCerrar} />
      <div className={`${estilos.hoja} ${compacta ? estilos.compacta : ''}`} role="dialog" aria-modal="true" aria-label={titulo}>
        <span className={estilos.agarre} aria-hidden="true" />
        {subtitulo ? (
          <div className={estilos.cabecera}>
            <h2 className={estilos.titulo}>{titulo}</h2>
            <p className={estilos.subtitulo}>{subtitulo}</p>
          </div>
        ) : (
          <h2 className={estilos.titulo}>{titulo}</h2>
        )}
        {children}
        {acciones && <div className={estilos.acciones}>{acciones}</div>}
      </div>
    </div>
  )
}
