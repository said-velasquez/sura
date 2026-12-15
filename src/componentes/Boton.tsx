// Botón - Figma: página Components, nodo 29:75.
// Tipo Principal, Secundario, Texto o Peligro; Estado Por defecto, Pulsado o Desactivado; con o sin icono.
// Alto 56 px, pensado para pulsar con guantes. El estado Pulsado se ve al tocarlo (:active)
// y también se puede forzar con la prop "estado".
// Flotante: sobre el mapa lleva la sombra flotante ("Nuevo potrero" en 1.0, SCRUM-216).
// etiquetaAccesible: nombre para el lector de pantalla cuando el texto solo no basta ("Google" se
// lee "Continuar con Google", SCRUM-222).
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
  /** Va sobre el mapa: con la sombra flotante. */
  flotante?: boolean
  /** Nombre accesible si es distinto del texto. */
  etiquetaAccesible?: string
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
  flotante = false,
  etiquetaAccesible,
  onClick,
}: Props) {
  const clases = [
    estilos.boton,
    claseDeTipo[tipo],
    estado === 'Pulsado' ? estilos.pulsado : '',
    anchoCompleto ? estilos.anchoCompleto : '',
    flotante ? estilos.flotante : '',
  ].join(' ')

  return (
    <button
      type="button"
      className={clases}
      disabled={estado === 'Desactivado'}
      aria-label={etiquetaAccesible}
      onClick={onClick}
    >
      {icono && <span className={estilos.icono}>{icono}</span>}
      <span>{texto}</span>
    </button>
  )
}
