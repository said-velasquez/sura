// Paso del recorrido - Figma: página Components, nodo 341:261.
// Tarjeta de 288 px con el contador ("1 de 7"), el título, el texto y el pie con "Saltar" y
// "Siguiente" (en el último paso, solo "Terminar").
import type { CSSProperties } from 'react'
import estilos from './PasoDelRecorrido.module.css'

type Props = {
  paso: number
  total: number
  titulo: string
  texto: string
  onSaltar?: () => void
  onSiguiente: () => void
  /** Posición de la tarjeta en la pantalla. */
  posicion: CSSProperties
}

export default function PasoDelRecorrido({ paso, total, titulo, texto, onSaltar, onSiguiente, posicion }: Props) {
  const ultimo = paso === total
  return (
    <div className={estilos.tarjeta} style={posicion} role="dialog" aria-label={titulo}>
      <p className={estilos.contador}>
        {paso} de {total}
      </p>
      <h2 className={estilos.titulo}>{titulo}</h2>
      <p className={estilos.texto}>{texto}</p>
      <div className={estilos.pie}>
        {!ultimo && (
          <button type="button" className={estilos.saltar} onClick={onSaltar}>
            Saltar
          </button>
        )}
        <button type="button" className={estilos.siguiente} onClick={onSiguiente} autoFocus>
          {ultimo ? 'Terminar' : 'Siguiente'}
        </button>
      </div>
    </div>
  )
}
