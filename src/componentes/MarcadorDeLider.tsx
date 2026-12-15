// Marcador de líder - Figma: página Components, nodo 33:132.
// Círculo de 36 px con la vaca rellena y, arriba a la derecha, la insignia de líder con la corona
// (SCRUM-223), y el nombre del líder debajo. Estados: Normal, Seleccionado (borde de foco) o Sin señal
// (círculo gris). En el mapa se coloca por el centro del círculo; la insignia y la sombra sobresalen
// sin recortarse.
import { IconoVacaRellena } from './iconos'
import estilos from './MarcadorDeLider.module.css'

export type EstadoDeLider = 'Normal' | 'Seleccionado' | 'Sin señal'

type Props = {
  nombre: string
  estado?: EstadoDeLider
  /** Con nombre debajo (en el mapa) o solo el círculo (en la Tarjeta de líder). */
  conNombre?: boolean
}

const clase: Record<EstadoDeLider, string> = {
  Normal: '',
  Seleccionado: estilos.seleccionado,
  'Sin señal': estilos.sinSenal,
}

export default function MarcadorDeLider({ nombre, estado = 'Normal', conNombre = true }: Props) {
  return (
    <span className={`${estilos.marcador} ${clase[estado]}`} role="img" aria-label={`Líder ${nombre}`}>
      <span className={estilos.circulo}>
        <IconoVacaRellena className={estilos.vaca} />
      </span>
      <span className={estilos.insignia}>
        <svg className={estilos.corona} viewBox="0 0 11 9.9" aria-hidden="true">
          <path d="M1 3.15L3.25 4.95L5.5 1.35L7.75 4.95L10 3.15L9.1 8.55H1.9L1 3.15Z" />
        </svg>
      </span>
      {conNombre && <span className={estilos.nombre}>{nombre}</span>}
    </span>
  )
}
