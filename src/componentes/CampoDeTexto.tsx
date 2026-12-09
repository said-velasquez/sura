// Campo de texto - Figma: página Components, nodo 29:136.
// Etiqueta encima y caja de 48 px. Estados: Vacío (se ve la pista), Escribiendo (borde de foco,
// es el foco real del campo), Relleno, Error (borde y mensaje en rojo) y Desactivado.
import { useId } from 'react'
import estilos from './CampoDeTexto.module.css'

type Props = {
  etiqueta: string
  valor: string
  onCambiar?: (valor: string) => void
  tipo?: 'text' | 'email' | 'password'
  /** Pista del estado Vacío. */
  pista?: string
  /** Mensaje del estado Error. */
  error?: string
  /** Texto de ayuda debajo del campo (Leyenda en texto secundario). */
  ayuda?: string
  desactivado?: boolean
  autoFocus?: boolean
  autoComplete?: string
}

export default function CampoDeTexto({
  etiqueta,
  valor,
  onCambiar,
  tipo = 'text',
  pista,
  error,
  ayuda,
  desactivado = false,
  autoFocus = false,
  autoComplete,
}: Props) {
  const id = useId()
  const idMensaje = `${id}-mensaje`
  const mensaje = error ?? ayuda

  return (
    <div className={estilos.campo}>
      <label className={estilos.etiqueta} htmlFor={id}>
        {etiqueta}
      </label>
      <input
        id={id}
        className={`${estilos.caja} ${error ? estilos.conError : ''}`}
        type={tipo}
        value={valor}
        placeholder={pista}
        disabled={desactivado}
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={mensaje ? idMensaje : undefined}
        onChange={(e) => onCambiar?.(e.target.value)}
      />
      {mensaje && (
        <p id={idMensaje} className={error ? estilos.error : estilos.ayuda}>
          {mensaje}
        </p>
      )}
    </div>
  )
}
