// Zona bloqueada - Figma: página Components, nodo 33:212.
// Zona que los animales no pueden cruzar (carreteras, barrancos o cultivos): franja de 32 px de
// alto, rellena de rojo arcilla con rayado fino blanco (trazo de 2 px) y borde de 1,5 px.
// Borrador: borde blanco discontinuo. Activa: borde y relleno arcilla más intenso.
// Va de un punto a otro del terreno (lo que el dedo ha pintado), girada lo necesario: su largo sigue
// al terreno al mover el mapa.
import { useId } from 'react'
import { useProyeccion, type Coordenadas } from '../estado/mapa'
import estilos from './ZonaBloqueada.module.css'

export type EstadoDeZonaBloqueada = 'Borrador' | 'Activa'

type Props = {
  desde: Coordenadas
  hasta: Coordenadas
  estado?: EstadoDeZonaBloqueada
  /** Texto de la etiqueta; por defecto, el del estado. */
  etiqueta?: string
}

const ALTO = 32

export default function ZonaBloqueada({ desde, hasta, estado = 'Borrador', etiqueta }: Props) {
  const id = useId()
  const { aPixel } = useProyeccion()
  const [inicio, fin] = [aPixel(desde), aPixel(hasta)]
  // La etiqueta siempre se lee de izquierda a derecha.
  const [a, b] = fin[0] < inicio[0] ? [fin, inicio] : [inicio, fin]
  const largo = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), ALTO)
  const angulo = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
  const texto = etiqueta ?? (estado === 'Borrador' ? 'Zona bloqueada: borrador' : 'Carretera bloqueada')
  return (
    <div
      className={`${estilos.franja} ${estado === 'Activa' ? estilos.activa : ''}`}
      style={{ left: a[0], top: a[1], width: largo, transform: `translateY(-50%) rotate(${angulo}deg)` }}
      role="img"
      aria-label={texto}
    >
      <svg className={estilos.dibujo} width={largo} height={ALTO} aria-hidden="true">
        <defs>
          <pattern id={`rayado-${id}`} patternUnits="userSpaceOnUse" width="17.76" height="10" patternTransform="rotate(42.3)">
            <rect className={estilos.raya} width="2" height="10" />
          </pattern>
          <clipPath id={`forma-${id}`}>
            <rect width={largo} height={ALTO} rx="8" />
          </clipPath>
        </defs>
        <g clipPath={`url(#forma-${id})`}>
          <rect className={estilos.relleno} width={largo} height={ALTO} />
          <rect width={largo} height={ALTO} fill={`url(#rayado-${id})`} />
        </g>
        <rect className={estilos.borde} x="0.75" y="0.75" width={largo - 1.5} height={ALTO - 1.5} rx="7.25" />
      </svg>
      <span className={estilos.etiqueta}>{texto}</span>
    </div>
  )
}
