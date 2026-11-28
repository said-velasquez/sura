// Botón - Figma: página Components, nodo 29:75.
// Tipo Principal, Secundario, Texto o Peligro; Estado Por defecto, Pulsado o Desactivado; con o sin icono.
// Alto 56 px, pensado para pulsar con guantes. El estado Pulsado se ve al tocarlo (:active)
// y también se puede forzar con la prop "estado".
import type { ReactNode } from 'react'
import estilos from './Boton.module.css'

export type TipoDeBoton = 'Principal' | 'Secundario' | 'Texto' | 'Peligro'
export type EstadoDeBoton = 'Por defecto' | 'Pulsado' | 'Desactivado'

type Props = {
  texto: string
  tipo?: TipoDeBoton
  estado?: EstadoDeBoton
  /** Icono de Lucide (24 px, trazo 2). Si se pasa, el botón va "con icono". */
  icono?: ReactNode
  /** Ocupa todo el ancho disponible (como en los modales). */
  anchoCompleto?: boolean
  onClick?: () => void
}

const claseDeTipo: Record<TipoDeBoton, string> = {
  Principal: estilos.principal,
  Secundario: estilos.secundario,
  Texto: estilos.texto,
  Peligro: estilos.peligro,
}

export default function Boton({
  texto,
  tipo = 'Principal',
  estado = 'Por defecto',
  icono,
  anchoCompleto = false,
  onClick,
}: Props) {
  const clases = [
    estilos.boton,
    claseDeTipo[tipo],
    estado === 'Pulsado' ? estilos.pulsado : '',
    anchoCompleto ? estilos.anchoCompleto : '',
  ].join(' ')

  return (
    <button type="button" className={clases} disabled={estado === 'Desactivado'} onClick={onClick}>
      {icono && <span className={estilos.icono}>{icono}</span>}
      <span>{texto}</span>
    </button>
  )
}
