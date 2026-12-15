// Zona de pasto - Figma: página Components, nodo 33:168.
// El potrero sobre el mapa: relleno verde y contorno con su etiqueta en el centro.
// Borrador: contorno blanco discontinuo hasta sincronizar. Activa: contorno verde continuo.
// Pendiente de envío: guardada en el móvil sin cobertura, en color de aviso y discontinua.
// Editando (5.4, SCRUM-215): como Borrador, con un punto en cada esquina para arrastrarlo. El Asa
// para mover la dibuja la superficie de edición en el centro; la etiqueta va debajo del asa, como en
// Figma (548:464), para que el asa no la tape.
// Se dibuja en la capa del mapa: sus puntos son coordenadas del terreno, así que sigue al terreno al
// mover el mapa. La etiqueta va en el centro y no cambia de tamaño.
import { useProyeccion, type Coordenadas } from '../estado/mapa'
import { centroDelAsa } from './asa'
import estilos from './ZonaDePasto.module.css'

export type EstadoDeZonaDePasto = 'Borrador' | 'Activa' | 'Pendiente de envío' | 'Editando'

const etiquetaPorDefecto: Record<EstadoDeZonaDePasto, string> = {
  Borrador: 'Nueva zona: borrador',
  Activa: 'Pasto activo',
  'Pendiente de envío': 'Pendiente de envío',
  Editando: 'Nueva zona: borrador',
}

const clase: Record<EstadoDeZonaDePasto, string> = {
  Borrador: estilos.borrador,
  Activa: estilos.activa,
  'Pendiente de envío': estilos.pendiente,
  Editando: estilos.borrador,
}

type Props = {
  puntos: Coordenadas[]
  estado?: EstadoDeZonaDePasto
  /** Texto de la etiqueta; por defecto, el del estado. */
  etiqueta?: string
  /** Sin la etiqueta a la vista (4.1, donde los lotes llevan su Etiqueta de lote; SCRUM-218). */
  sinEtiqueta?: boolean
}

export default function ZonaDePasto({ puntos: coordenadas, estado = 'Borrador', etiqueta, sinEtiqueta = false }: Props) {
  const { aPixel } = useProyeccion()
  const puntos = coordenadas.map(aPixel)
  const xs = puntos.map((p) => p[0])
  const ys = puntos.map((p) => p[1])
  const asa = estado === 'Editando' ? centroDelAsa(puntos) : null
  // Con el asa, la etiqueta se centra 32 px a la derecha y 42 px por debajo del centro del asa (Figma).
  const centro = asa
    ? { left: asa[0] + 32, top: asa[1] + 42 }
    : { left: (Math.min(...xs) + Math.max(...xs)) / 2, top: (Math.min(...ys) + Math.max(...ys)) / 2 }
  return (
    <div className={`${estilos.zona} ${clase[estado]}`} role="img" aria-label={etiqueta ?? etiquetaPorDefecto[estado]}>
      <svg className={estilos.dibujo} aria-hidden="true">
        <polygon className={estilos.relleno} points={puntos.join(' ')} />
        <polygon className={estilos.contorno} points={puntos.join(' ')} />
        {estado === 'Editando' && puntos.map(([x, y], i) => <circle key={i} className={estilos.punto} cx={x} cy={y} r={5.5} />)}
      </svg>
      {!sinEtiqueta && (
        <span className={estilos.etiqueta} style={centro}>
          {etiqueta ?? etiquetaPorDefecto[estado]}
        </span>
      )}
    </div>
  )
}
