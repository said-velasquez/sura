// Pantalla vacía del esqueleto: muestra solo el número del sitemap, el nombre de la pantalla,
// el estado que se está viendo (si tiene varios) y los botones que llevan a la pantalla siguiente.
// Cada historia sustituye estas pantallas por las de verdad en el Sprint 3.
//
// Textos de los botones: si en Figma la acción es un Botón, se usa su texto tal cual
// ("Siguiente", "Ver dónde buscarlo"...). Si en Figma se llega tocando otra cosa (el chip del lote,
// un botón de herramienta, una tarjeta, una papelera o un tiempo de espera), el botón lleva el
// número y el nombre de la pantalla a la que va. Cuando lo que se toca en Figma es un componente
// propio (el Campo de búsqueda, un Resultado de búsqueda...), la pantalla lo pasa como contenido
// y se muestra encima de los botones.
import type { ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import Boton from '../componentes/Boton'
import type { EstadoDeBoton, TipoDeBoton } from '../componentes/Boton'
import MapaDeFondo from '../componentes/MapaDeFondo'
import estilos from './PantallaVacia.module.css'

export type BotonDeNavegacion = {
  texto: string
  /** Ruta de destino. */
  a?: string
  /** Vuelve a la pantalla anterior. */
  atras?: boolean
  tipo?: TipoDeBoton
  estado?: EstadoDeBoton
  /** Icono de Lucide, si el Botón de Figma lo lleva. */
  icono?: ReactNode
  /** Se ejecuta antes de navegar (solo para el estado de navegación del store). */
  alPulsar?: () => void
}

type Props = {
  numero?: string
  nombre: string
  estado?: string
  /** Muestra el mapa de fondo (pantallas sobre el mapa). */
  sobreElMapa?: boolean
  botones: BotonDeNavegacion[]
  /** Componentes de Figma que se tocan para navegar y no son un Botón. */
  children?: ReactNode
}

/**
 * Lee de la URL (?estado=...) cuál de los estados de Figma de la pantalla se está viendo.
 * Si no hay ninguno o no existe, devuelve el primero.
 */
export function useEstadoDePantalla<T extends string>(estados: readonly T[]): T {
  const [parametros] = useSearchParams()
  const pedido = parametros.get('estado')
  return estados.find((e) => e === pedido) ?? estados[0]
}

export default function PantallaVacia({ numero, nombre, estado, sobreElMapa = false, botones, children }: Props) {
  const navegar = useNavigate()

  return (
    <div className={estilos.pantalla}>
      {sobreElMapa && <MapaDeFondo />}
      <section className={estilos.tarjeta}>
        {numero && <p className={estilos.numero}>{numero}</p>}
        <h1 className={estilos.nombre}>{nombre}</h1>
        {estado && <p className={estilos.estado}>Estado: {estado}</p>}
        {children && <div className={estilos.contenido}>{children}</div>}
        <div className={estilos.botones}>
          {botones.map((b) => (
            <Boton
              key={b.texto}
              anchoCompleto
              texto={b.texto}
              tipo={b.tipo}
              estado={b.estado}
              icono={b.icono}
              onClick={() => {
                b.alPulsar?.()
                if (b.atras) navegar(-1)
                else if (b.a) navegar(b.a)
              }}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
