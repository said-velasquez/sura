// 1.5 Pin de última posición - SCRUM-89
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   1.5 Pin de última posición (101:2079)
// El mapa se centra en el pin "Arete #405, última señal 10:42" con la zona de búsqueda y su líder,
// L-02, seleccionado. "Ya lo encontré" cierra la alerta y "Volver" la deja abierta; los dos vuelven
// a la pantalla de origen (el aviso 1.0.1 en cualquier pantalla o la pestaña Alertas).
// SCRUM-213: el pin, la zona de búsqueda y el rebaño están en coordenadas del terreno. Al entrar, el
// mapa se centra en la zona de búsqueda con la curva de la app, donde la pone Figma (3,5 px a la
// derecha y 96 px por encima del centro, para dejar sitio a los botones), y al salir vuelve a la
// vista que tenía. Se puede arrastrar y acercar, como 1.0; el Control de zoom va a la derecha, 12 px
// por debajo del aviso (SCRUM-214).
// SCRUM-223: el líder del animal perdido sigue resaltado y el aviso lo dice; tocar una vaca líder abre
// su hoja.
import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import { ZoomDelMapa } from '../../../componentes/ControlDeZoom'
import { EnElMapa } from '../../../componentes/CapaDelMapa'
import PantallaDelMapa, { ConAtribucion } from '../../../componentes/PantallaDelMapa'
import PinDeUltimaPosicion from '../../../componentes/PinDeUltimaPosicion'
import HojaDeLider from '../../../componentes/HojaDeLider'
import RebanoEnElMapa, { liderEn } from '../../../componentes/RebanoEnElMapa'
import ZonaDeBusqueda from '../../../componentes/ZonaDeBusqueda'
import posiciones from '../../../datos/posiciones.json'
import { irA, useProyeccion, vistaActual, volverA, VISTA_INICIAL, type Coordenadas, type Punto } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import estilos from './PinUltimaPosicion.module.css'

const ZONA_DE_BUSQUEDA = posiciones.alerta.zonaDeBusqueda as Coordenadas
const PIN = posiciones.alerta.pin as Coordenadas
/** Dónde queda el centro de la zona de búsqueda respecto al centro de la pantalla, como en Figma. */
const SITIO_DE_LA_ZONA: Punto = [3.5, -96]
/** Diámetro de la zona de búsqueda: 220 px a zoom 16,3, donde un píxel son 0,709 m. */
const DIAMETRO_DE_BUSQUEDA_EN_METROS = 156

export default function PinUltimaPosicion() {
  const navegar = useNavigate()
  const { state } = useLocation()
  const alerta = useSura((s) => s.alertas[0])
  const alertaAbierta = useSura((s) => s.alertaAbierta)
  const resolverAlerta = useSura((s) => s.resolverAlerta)
  // El rebaño que se ve es el del lote del arete (Lote Producción), esté activo el que esté (SCRUM-218).
  const lote = useSura((s) => s.lotes.find((l) => l.id === s.alertas[0].lote) ?? s.lotes[0])
  const { pixelesDeMetros } = useProyeccion()
  // Se mira solo al entrar: al pulsar "Ya lo encontré" la alerta se cierra antes de salir.
  const [habiaAlerta] = useState(alertaAbierta)
  const [liderAbierto, setLiderAbierto] = useState<string | null>(null)

  useEffect(() => {
    const anterior = vistaActual()
    irA(ZONA_DE_BUSQUEDA, { zoom: VISTA_INICIAL.zoom, desplazamiento: SITIO_DE_LA_ZONA })
    return () => volverA(anterior)
  }, [])

  if (!habiaAlerta) return <Navigate to="/alertas" replace />

  // Vuelve a donde se pulsó "Ver dónde buscarlo"; si se ha entrado directamente, a 1.0.
  const volver = () => (state?.desde ? navegar(-1) : navegar('/mapa', { replace: true }))

  return (
    <PantallaDelMapa
      mapa={
        <>
          <EnElMapa en={ZONA_DE_BUSQUEDA}>
            <ZonaDeBusqueda tamano={pixelesDeMetros(DIAMETRO_DE_BUSQUEDA_EN_METROS, ZONA_DE_BUSQUEDA[1])} />
          </EnElMapa>
          <RebanoEnElMapa lote={lote.id} lideres={lote.lideres} seleccionado={alerta.lider} onTocarLider={setLiderAbierto} />
          <EnElMapa en={PIN} ancla="abajo">
            <PinDeUltimaPosicion datos={`${alerta.animal}, última señal ${alerta.horaPerdida}`} />
          </EnElMapa>
        </>
      }
      alTocar={(punto) => {
        const lider = liderEn(punto, lote.id, lote.lideres)
        if (lider) setLiderAbierto(lider)
      }}
      arriba={
        <ConAtribucion ancha>
          <div className={estilos.aviso}>
            <AvisoEnLinea
              titulo="Busca dentro del círculo"
              detalle={`El pin marca la última señal del ${alerta.animal.toLowerCase()}. Su líder, ${alerta.lider}, es el que está resaltado.`}
            />
            <div className={estilos.zoom}>
              <ZoomDelMapa />
            </div>
          </div>
        </ConAtribucion>
      }
      acciones={
        <div className={estilos.acciones}>
          <Boton tipo="Secundario" texto="Volver" onClick={volver} />
          <Boton
            texto="Ya lo encontré"
            onClick={() => {
              resolverAlerta()
              volver()
            }}
          />
        </div>
      }
    >
      {liderAbierto && <HojaDeLider loteId={lote.id} nombre={liderAbierto} onCerrar={() => setLiderAbierto(null)} />}
    </PantallaDelMapa>
  )
}
