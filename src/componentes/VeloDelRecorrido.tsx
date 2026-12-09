// Velo del recorrido - Figma: página Components, nodo 343:296.
// Oscurece toda la pantalla (velo al 56 %) y deja un hueco con borde blanco sobre el elemento que se
// explica. El elemento se busca por su marca data-recorrido (ver ParaElRecorrido) y el hueco se
// calcula con su tamaño real: 6 px de margen alrededor (los botones y el chip) o 4 px por arriba en
// la Barra de pestañas, como en Figma.
// Va dentro del marco del móvil para tapar también la Barra de pestañas, que sigue funcionando.
import { useLayoutEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import estilos from './VeloDelRecorrido.module.css'

type Hueco = { x: number; y: number; ancho: number; alto: number; radio: number }

const MARGEN = 6
const MARGEN_PESTANAS = 4
const RADIO_PESTANAS = 16

type Props = {
  /** Marca data-recorrido del elemento que se explica, o "pestanas" para la Barra de pestañas. */
  foco: string
  /** La tarjeta del paso. */
  children: ReactNode
}

export default function VeloDelRecorrido({ foco, children }: Props) {
  // El marco se busca al montar: en el primer render todavía no está en la página.
  const [marco, setMarco] = useState<HTMLElement | null>(null)
  const [hueco, setHueco] = useState<Hueco | null>(null)
  const [altoBloqueo, setAltoBloqueo] = useState<number>(0)

  useLayoutEffect(() => setMarco(document.getElementById('movil')), [])

  useLayoutEffect(() => {
    if (!marco) return
    const medir = () => {
      const caja = marco.getBoundingClientRect()
      const barra = marco.querySelector('nav[aria-label="Secciones"]')?.getBoundingClientRect()
      setAltoBloqueo(barra ? barra.top - caja.top : caja.height)
      const objetivo =
        foco === 'pestanas' ? barra : marco.querySelector(`[data-recorrido="${foco}"]`)?.getBoundingClientRect()
      if (!objetivo) return setHueco(null)
      if (foco === 'pestanas') {
        setHueco({ x: 0, y: objetivo.top - caja.top - MARGEN_PESTANAS, ancho: caja.width, alto: caja.bottom - objetivo.top + MARGEN_PESTANAS, radio: RADIO_PESTANAS })
      } else {
        const alto = objetivo.height + MARGEN * 2
        setHueco({ x: objetivo.left - caja.left - MARGEN, y: objetivo.top - caja.top - MARGEN, ancho: objetivo.width + MARGEN * 2, alto, radio: alto / 2 })
      }
    }
    medir()
    // Se vuelve a medir si cambia el tamaño (por ejemplo, cuando terminan de cargar las fuentes).
    const observador = new ResizeObserver(medir)
    observador.observe(marco)
    marco.querySelectorAll('[data-recorrido]').forEach((e) => observador.observe(e))
    document.fonts?.ready.then(medir)
    return () => observador.disconnect()
  }, [foco, marco])

  if (!marco) return null

  const { width, height } = marco.getBoundingClientRect()
  const recorte = hueco
    ? `M${hueco.x + hueco.radio},${hueco.y} h${hueco.ancho - hueco.radio * 2} a${hueco.radio},${hueco.radio} 0 0 1 ${hueco.radio},${hueco.radio} v${hueco.alto - hueco.radio * 2} a${hueco.radio},${hueco.radio} 0 0 1 -${hueco.radio},${hueco.radio} h-${hueco.ancho - hueco.radio * 2} a${hueco.radio},${hueco.radio} 0 0 1 -${hueco.radio},-${hueco.radio} v-${hueco.alto - hueco.radio * 2} a${hueco.radio},${hueco.radio} 0 0 1 ${hueco.radio},-${hueco.radio} Z`
    : ''

  return createPortal(
    <div className={estilos.recorrido}>
      <svg className={estilos.velo} width={width} height={height} aria-hidden="true">
        <path className={estilos.oscuro} fillRule="evenodd" d={`M0,0 H${width} V${height} H0 Z ${recorte}`} />
        {hueco && <path className={estilos.contorno} d={recorte} />}
      </svg>
      {/* Durante el recorrido no se toca el mapa; la Barra de pestañas sí funciona, como en Figma. */}
      <div className={estilos.bloqueo} style={{ height: altoBloqueo }} />
      {children}
    </div>,
    marco,
  )
}
