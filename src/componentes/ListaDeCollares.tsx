// Lista de collares encontrados por Bluetooth (0.5 y 0.5b del alta, 3.3 y 3.3b de Añadir lote).
// Línea de estado de la búsqueda (con el icono de Señal mientras busca), una fila por collar con la
// insignia del líder y, mientras busca, la caja discontinua "Buscando más collares…".
import type { ReactNode } from 'react'
import { CircleCheck, Signal } from 'lucide-react'
import estilos from './ListaDeCollares.module.css'

export type Collar = { lider: string; collar: string; crotal: string | null }

type Props = {
  /** Texto de la línea de estado, por ejemplo "BUSCANDO COLLARES - 2 ENCONTRADOS". */
  estado: string
  collares: Collar[]
  buscando: boolean
  /** Lo que va debajo de la lista (el botón "¿Falta alguno? Escribe su número de serie"). */
  children?: ReactNode
}

export function FilaDeCollar({ lider, collar, crotal }: Collar) {
  return (
    <li className={estilos.fila}>
      <span className={estilos.insignia}>{lider}</span>
      <span className={estilos.textos}>
        <span className={estilos.collar}>{collar}</span>
        <span className={estilos.crotal}>{crotal ? `Crotal ${crotal}` : 'Sin crotal (opcional)'}</span>
      </span>
      <CircleCheck className={estilos.correcto} aria-label="Vinculable" />
    </li>
  )
}

export default function ListaDeCollares({ estado, collares, buscando, children }: Props) {
  return (
    <div className={estilos.grupo}>
      <p className={estilos.estado} aria-live="polite">
        {buscando && <Signal className={estilos.senal} aria-hidden="true" />}
        {estado}
      </p>
      <ul className={estilos.lista}>
        {collares.map((c) => (
          <FilaDeCollar key={c.lider} {...c} />
        ))}
      </ul>
      {buscando && <p className={estilos.buscandoMas}>Buscando más collares…</p>}
      {children}
    </div>
  )
}
