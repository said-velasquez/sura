// Plantilla de las pantallas sobre el mapa (1.0 y sus variantes, modo edición, pin...).
// Igual que en Figma: la capa del mapa detrás, los "Controles superiores" (120 px, margen 16) y el
// "Área del mapa" con lo que va abajo a la derecha (las herramientas). El fondo es transparente
// para que se vea el mapa de satélite.
// SCRUM-213: entre la capa y los controles va la superficie que recibe el dedo. Por defecto es la
// SuperficieDelMapa (arrastrar mueve el mapa); en el modo edición, la SuperficieDeDibujo del paso.
// Los huecos de los controles dejan pasar el dedo a la superficie y solo los controles lo reciben.
// La atribución de Esri va arriba a la izquierda, justo debajo de la cabecera de cada pantalla
// (ConAtribucion): ahí no tapa el rebaño, que está abajo, ni ningún botón.
import type { ReactNode } from 'react'
import type { Punto } from '../estado/mapa'
import AtribucionDelMapa from './AtribucionDelMapa'
import CapaDelMapa from './CapaDelMapa'
import SuperficieDelMapa from './SuperficieDelMapa'
import estilos from './PantallaDelMapa.module.css'

type Props = {
  /** Lo que se dibuja sobre el mapa, en coordenadas del terreno (ver CapaDelMapa). */
  mapa?: ReactNode
  /** Fila de arriba: el chip o la Cabecera de paso a la izquierda y los botones a la derecha. */
  arriba?: ReactNode
  /** Aviso en línea debajo de la fila de arriba, a todo el ancho (1.0 con la alerta resuelta). */
  avisoArriba?: ReactNode
  /** Abajo a la derecha: las herramientas. */
  abajo?: ReactNode
  /** Debajo de las herramientas, a todo el ancho (botón del paso en modo edición, acciones de 1.5). */
  acciones?: ReactNode
  /** Superficie para dibujar con el dedo (modo edición); por defecto, la que mueve el mapa. */
  superficie?: ReactNode
  /** Toque sin arrastre sobre el mapa (abre la hoja del líder tocado, SCRUM-223). */
  alTocar?: (punto: Punto) => void
  /** Lo que va pegado abajo en lugar de la Barra de pestañas (la Barra de edición). */
  pie?: ReactNode
  /** Lo que va encima de todo (modales, selector, recorrido...). */
  children?: ReactNode
}

export default function PantallaDelMapa({ mapa, superficie, alTocar, arriba, avisoArriba, abajo, acciones, pie, children }: Props) {
  return (
    <div className={estilos.pantalla}>
      {mapa && <CapaDelMapa>{mapa}</CapaDelMapa>}
      {superficie ?? <SuperficieDelMapa onToque={alTocar} />}
      <div className={estilos.controles}>
        {arriba}
        {avisoArriba && <div className={estilos.avisoArriba}>{avisoArriba}</div>}
      </div>
      <div className={estilos.area}>
        <div className={estilos.fila}>{abajo}</div>
        {acciones && <div className={estilos.acciones}>{acciones}</div>}
      </div>
      {pie}
      {children}
    </div>
  )
}

/**
 * Cabecera de la pantalla con la atribución de Esri justo debajo. Con `ancha`, la cabecera ocupa todo
 * el ancho (Cabecera de paso con su aviso, aviso de 1.5); sin ella, mide lo que su contenido (chip del lote).
 */
export function ConAtribucion({ ancha = false, children }: { ancha?: boolean; children: ReactNode }) {
  return (
    <div className={`${estilos.conAtribucion} ${ancha ? estilos.ancha : ''}`}>
      {children}
      <AtribucionDelMapa />
    </div>
  )
}

/**
 * Columna de botones redondos (Solo líderes y Ayuda: separación 8; herramientas: 12). Centrados, o a la
 * derecha con alDerecha (el zoom sobre "Nuevo potrero", que es más ancho).
 */
export function ColumnaDeBotones({
  separacion = 8,
  alDerecha = false,
  children,
}: {
  separacion?: 8 | 12
  alDerecha?: boolean
  children: ReactNode
}) {
  return (
    <div className={`${estilos.columna} ${separacion === 12 ? estilos.separada : ''} ${alDerecha ? estilos.alDerecha : ''}`}>
      {children}
    </div>
  )
}

/**
 * Marca un elemento para el recorrido en vivo: el velo deja un hueco sobre él.
 * No cambia el tamaño de lo que envuelve.
 */
export function ParaElRecorrido({ foco, children }: { foco: string; children: ReactNode }) {
  return (
    <div className={estilos.recorrido} data-recorrido={foco}>
      {children}
    </div>
  )
}
