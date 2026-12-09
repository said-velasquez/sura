// Barra de progreso - Figma: página Components, nodo 34:258.
// Progreso de la descarga de un sector en 4.1: "Descargando" y el porcentaje encima de una pista de
// 8 px. Va de 0 a 100 % y termina en verde ("Descarga completada"). Es lo único que se mueve lineal.
import estilos from './BarraDeProgreso.module.css'

export default function BarraDeProgreso({ progreso }: { progreso: number }) {
  const completada = progreso >= 100
  return (
    <div className={`${estilos.barra} ${completada ? estilos.completada : ''}`}>
      <div className={estilos.textos}>
        <span className={estilos.estado}>{completada ? 'Descarga completada' : 'Descargando'}</span>
        <span className={estilos.porcentaje}>{progreso} %</span>
      </div>
      <div
        className={estilos.pista}
        role="progressbar"
        aria-label="Progreso de la descarga"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progreso}
      >
        <div className={estilos.avance} style={{ width: `${progreso}%` }} />
      </div>
    </div>
  )
}
