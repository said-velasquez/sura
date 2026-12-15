// Barra de pestañas - Figma: página Components, nodo 30:197.
// Cinco pestañas: Mapa, Alertas, Rebaño, Zonas y Offline. Una variante por pestaña activa.
// El contador aparece en la pestaña Alertas cuando hay alertas abiertas (regla R9),
// sea cual sea la pestaña activa. Iconos de Lucide (Rebaño, la vaca de línea de Sura, SCRUM-223):
// inactivos en texto secundario y activos en acción principal con trazo de 2,5 px.
import { Bell, CloudOff, Layers, Map } from 'lucide-react'
import { IconoVaca } from './iconos'
import type { LucideIcon } from 'lucide-react'
import estilos from './BarraDePestanas.module.css'

export type Pestana = 'Mapa' | 'Alertas' | 'Rebaño' | 'Zonas' | 'Offline'

type Props = {
  pestanaActiva?: Pestana
  contadorDeAlertas?: boolean
  alertasAbiertas?: string
  onCambiar?: (pestana: Pestana) => void
}

const pestanas: { nombre: Pestana; icono: LucideIcon }[] = [
  { nombre: 'Mapa', icono: Map },
  { nombre: 'Alertas', icono: Bell },
  { nombre: 'Rebaño', icono: IconoVaca },
  { nombre: 'Zonas', icono: Layers },
  { nombre: 'Offline', icono: CloudOff },
]

export default function BarraDePestanas({
  pestanaActiva = 'Mapa',
  contadorDeAlertas = false,
  alertasAbiertas = '1',
  onCambiar,
}: Props) {
  return (
    <nav className={estilos.barra} aria-label="Secciones">
      <div className={estilos.pestanas}>
        {pestanas.map(({ nombre, icono: Icono }) => {
          const activa = nombre === pestanaActiva
          return (
            <button
              key={nombre}
              type="button"
              className={`${estilos.pestana} ${activa ? estilos.activa : ''}`}
              aria-current={activa ? 'page' : undefined}
              onClick={() => onCambiar?.(nombre)}
            >
              <span className={estilos.icono}>
                <Icono aria-hidden="true" />
                {nombre === 'Alertas' && contadorDeAlertas && (
                  <span className={estilos.contador} aria-label={`${alertasAbiertas} alertas abiertas`}>
                    {alertasAbiertas}
                  </span>
                )}
              </span>
              <span className={estilos.etiqueta}>{nombre}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
