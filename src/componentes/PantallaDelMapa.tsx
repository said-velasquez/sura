// Plantilla de las pantallas sobre el mapa (1.0 y sus variantes, modo edición, pin...).
// Igual que en Figma: la capa del mapa detrás, los "Controles superiores" (120 px, margen 16) y el
// "Área del mapa" con lo que va abajo a la derecha (las herramientas). El fondo es transparente
// para que se vea el mapa de satélite.
// Abajo a la izquierda, a la altura del borde de abajo de las herramientas, va la atribución de Esri:
// así queda siempre por encima de la barra de abajo y de los botones a todo el ancho, sin tapar ninguno.
import type { ReactNode } from 'react'
import AtribucionDelMapa from './AtribucionDelMapa'
import CapaDelMapa from './CapaDelMapa'
import estilos from './PantallaDelMapa.module.css'

type Props = {
  /** Lo que se dibuja sobre el mapa, con las coordenadas de Figma. */
  mapa?: ReactNode
  /** Fila de arriba: el chip o la Cabecera de paso a la izquierda y los botones a la derecha. */
  arriba?: ReactNode
  /** Aviso en línea debajo de la fila de arriba, a todo el ancho (1.0 con la alerta resuelta). */
  avisoArriba?: ReactNode
  /** Abajo a la derecha: las herramientas. */
  abajo?: ReactNode
  /** Debajo de las herramientas, a todo el ancho (botón del paso en modo edición, acciones de 1.5). */
  acciones?: ReactNode
  /** Superficie para dibujar con el dedo (modo edición), entre el mapa y los controles. */
  superficie?: ReactNode
  /** Lo que va pegado abajo en lugar de la Barra de pestañas (la Barra de edición). */
  pie?: ReactNode
  /** Lo que va encima de todo (modales, selector, recorrido...). */
  children?: ReactNode
}

export default function PantallaDelMapa({ mapa, superficie, arriba, avisoArriba, abajo, acciones, pie, children }: Props) {
  return (
    <div className={estilos.pantalla}>
      {mapa && <CapaDelMapa>{mapa}</CapaDelMapa>}
      {superficie}
      <div className={estilos.controles}>
        {arriba}
        {avisoArriba && <div className={estilos.avisoArriba}>{avisoArriba}</div>}
      </div>
      <div className={estilos.area}>
        <div className={estilos.fila}>
          <AtribucionDelMapa />
          {abajo}
        </div>
        {acciones && <div className={estilos.acciones}>{acciones}</div>}
      </div>
      {pie}
      {children}
    </div>
  )
}

/** Columna de botones redondos (Solo líderes y Ayuda: separación 8; herramientas: 12). */
export function ColumnaDeBotones({ separacion = 8, children }: { separacion?: 8 | 12; children: ReactNode }) {
  return <div className={`${estilos.columna} ${separacion === 12 ? estilos.separada : ''}`}>{children}</div>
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
