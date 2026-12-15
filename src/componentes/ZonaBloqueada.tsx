// Zona bloqueada - Figma: página Components, nodo 33:212.
// Zona que el rebaño no puede cruzar (carreteras, barrancos o cultivos), con la forma que quiera el
// ganadero (SCRUM-217): un polígono de coordenadas del terreno que se marca punto a punto.
// Dibujando: los puntos marcados unidos por una línea blanca discontinua, sin relleno; el primero es
//   más grande porque se toca para cerrar la zona.
// Borrador: relleno arcilla con rayado blanco fino recortado a la forma y borde blanco discontinuo.
// Editando: como Borrador, con un punto en cada esquina para arrastrarlo; la etiqueta va encima de la
//   zona para que el Asa para mover (la dibuja la superficie de edición) no la tape.
// Activa: enviada a los collares; relleno más intenso y borde arcilla continuo.
// Sigue al terreno al mover y acercar el mapa; los puntos, las rayas y la etiqueta no cambian de tamaño.
import { useId } from 'react'
import { useProyeccion, type Coordenadas } from '../estado/mapa'
import estilos from './ZonaBloqueada.module.css'

export type EstadoDeZonaBloqueada = 'Dibujando' | 'Borrador' | 'Editando' | 'Activa'

type Props = {
  puntos: Coordenadas[]
  estado?: EstadoDeZonaBloqueada
  /** Texto de la etiqueta; por defecto, el del estado. */
  etiqueta?: string
}

const clase: Record<EstadoDeZonaBloqueada, string> = {
  Dibujando: estilos.dibujando,
  Borrador: estilos.borrador,
  Editando: estilos.borrador,
  Activa: estilos.activa,
}

export default function ZonaBloqueada({ puntos: coordenadas, estado = 'Borrador', etiqueta }: Props) {
  const id = useId()
  const { aPixel } = useProyeccion()
  const puntos = coordenadas.map(aPixel)
  const texto = etiqueta ?? (estado === 'Activa' ? 'Carretera bloqueada' : 'Zona bloqueada: borrador')

  if (estado === 'Dibujando') {
    return (
      <div className={`${estilos.zona} ${clase[estado]}`} role="img" aria-label={`Zona bloqueada: ${puntos.length} ${puntos.length === 1 ? 'punto marcado' : 'puntos marcados'}`}>
        <svg className={estilos.dibujo} aria-hidden="true">
          {puntos.length > 1 && <polyline className={estilos.trazo} points={puntos.join(' ')} />}
          {puntos.map(([x, y], i) => (
            <circle key={i} className={estilos.punto} cx={x} cy={y} r={i === 0 ? 7.5 : 4.5} />
          ))}
        </svg>
      </div>
    )
  }

  // La etiqueta va a la izquierda de la zona, centrada en su alto, como en Figma; al editarla, encima.
  const xs = puntos.map((p) => p[0])
  const ys = puntos.map((p) => p[1])
  const posicionDeEtiqueta =
    estado === 'Editando'
      ? // Encima de la zona, con 6 px de aire para que no tape los puntos de arriba (24 px de alto).
        { left: Math.min(...xs) + 12, top: Math.min(...ys) - 30, transform: 'none' }
      : { left: Math.min(...xs) + 10, top: (Math.min(...ys) + Math.max(...ys)) / 2 }
  const forma = puntos.join(' ')
  return (
    <div className={`${estilos.zona} ${clase[estado]}`} role="img" aria-label={texto}>
      <svg className={estilos.dibujo} aria-hidden="true">
        <defs>
          {/* Rayas de 2 px a 62,5 grados, una cada 24 px en horizontal. */}
          <pattern id={`rayado-${id}`} patternUnits="userSpaceOnUse" width="21.29" height="10" patternTransform="rotate(27.5)">
            <rect className={estilos.raya} width="2" height="10" />
          </pattern>
          <clipPath id={`forma-${id}`}>
            <polygon points={forma} />
          </clipPath>
        </defs>
        <polygon className={estilos.relleno} points={forma} />
        <rect width="100%" height="100%" fill={`url(#rayado-${id})`} clipPath={`url(#forma-${id})`} />
        <polygon className={estilos.contorno} points={forma} />
        {estado === 'Editando' && puntos.map(([x, y], i) => <circle key={i} className={estilos.punto} cx={x} cy={y} r={4.5} />)}
      </svg>
      <span className={estilos.etiqueta} style={posicionDeEtiqueta}>
        {texto}
      </span>
    </div>
  )
}
