// Contador del número de animales (0.4 Tu primer lote y 3.2 Nuevo lote).
// Caja con Restar y Sumar a los lados (cuadrados de 48 px) y la cifra en el centro.
import estilos from './Contador.module.css'

type Props = {
  etiqueta: string
  valor: number
  onCambiar: (valor: number) => void
  minimo?: number
}

export default function Contador({ etiqueta, valor, onCambiar, minimo = 1 }: Props) {
  return (
    <div className={estilos.grupo} role="group" aria-label={etiqueta}>
      <p className={estilos.etiqueta}>{etiqueta}</p>
      <div className={estilos.contador}>
        <button
          type="button"
          className={estilos.boton}
          aria-label="Restar"
          disabled={valor <= minimo}
          onClick={() => onCambiar(Math.max(minimo, valor - 1))}
        >
          −
        </button>
        <output className={estilos.valor} aria-live="polite">
          {valor}
        </output>
        <button type="button" className={estilos.boton} aria-label="Sumar" onClick={() => onCambiar(valor + 1)}>
          +
        </button>
      </div>
    </div>
  )
}
