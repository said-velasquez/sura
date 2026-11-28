// Indicador de pasos - Figma: página Components, nodo 34:326.
// Total 2: las 2 pantallas de bienvenida. Total 3: los 3 pasos del alta inicial.
// El paso actual es una píldora en acción principal; el resto, puntos en borde fuerte.
import estilos from './IndicadorDePasos.module.css'

type Props = {
  total: 2 | 3
  paso: 1 | 2 | 3
}

export default function IndicadorDePasos({ total, paso }: Props) {
  return (
    <div className={estilos.indicador} role="img" aria-label={`Paso ${paso} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`${estilos.punto} ${i + 1 === paso ? estilos.actual : ''}`} />
      ))}
    </div>
  )
}
