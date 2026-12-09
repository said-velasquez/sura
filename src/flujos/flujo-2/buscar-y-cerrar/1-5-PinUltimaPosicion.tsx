// 1.5 Pin de última posición - SCRUM-89
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   1.5 Pin de última posición (101:2079)
// El mapa se centra en el pin "Arete #405, última señal 10:42" con la zona de búsqueda y su líder,
// L-02, seleccionado. "Ya lo encontré" cierra la alerta y "Volver" la deja abierta; los dos vuelven
// a la pantalla de origen (el aviso 1.0.1 en cualquier pantalla o la pestaña Alertas).
import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import { EnElMapa } from '../../../componentes/CapaDelMapa'
import PantallaDelMapa, { ConAtribucion } from '../../../componentes/PantallaDelMapa'
import PinDeUltimaPosicion from '../../../componentes/PinDeUltimaPosicion'
import RebanoEnElMapa from '../../../componentes/RebanoEnElMapa'
import ZonaDeBusqueda from '../../../componentes/ZonaDeBusqueda'
import posiciones from '../../../datos/posiciones.json'
import { useLoteActivo, useSura } from '../../../estado/useSura'
import estilos from './PinUltimaPosicion.module.css'

/** Lo que mueve el mapa para centrarlo en el pin (--mapa-desplazamiento-pin-x/y en tokens.css). */
const DESPLAZAMIENTO_AL_PIN: [number, number] = [60, -73]

export default function PinUltimaPosicion() {
  const navegar = useNavigate()
  const { state } = useLocation()
  const alerta = useSura((s) => s.alertas[0])
  const alertaAbierta = useSura((s) => s.alertaAbierta)
  const resolverAlerta = useSura((s) => s.resolverAlerta)
  const setDesplazamientoDelMapa = useSura((s) => s.setDesplazamientoDelMapa)
  const lote = useLoteActivo()
  // Se mira solo al entrar: al pulsar "Ya lo encontré" la alerta se cierra antes de salir.
  const [habiaAlerta] = useState(alertaAbierta)

  useEffect(() => {
    setDesplazamientoDelMapa(DESPLAZAMIENTO_AL_PIN)
    return () => setDesplazamientoDelMapa([0, 0])
  }, [setDesplazamientoDelMapa])

  if (!habiaAlerta) return <Navigate to="/alertas" replace />

  // Vuelve a donde se pulsó "Ver dónde buscarlo"; si se ha entrado directamente, a 1.0.
  const volver = () => (state?.desde ? navegar(-1) : navegar('/mapa', { replace: true }))
  const [x, y] = posiciones.alerta.zonaDeBusqueda
  const [xPin, yPin] = posiciones.alerta.pin

  return (
    <PantallaDelMapa
      mapa={
        <>
          <EnElMapa x={x} y={y}>
            <ZonaDeBusqueda />
          </EnElMapa>
          <RebanoEnElMapa lideres={lote.lideres} seleccionado={alerta.lider} />
          <EnElMapa x={xPin} y={yPin} centrado>
            <PinDeUltimaPosicion datos={`${alerta.animal}, última señal ${alerta.horaPerdida}`} />
          </EnElMapa>
        </>
      }
      arriba={
        <ConAtribucion ancha>
          <AvisoEnLinea
            titulo="Busca dentro del círculo"
            detalle={`El pin marca la última señal del ${alerta.animal.toLowerCase()}. La corona es su líder, ${alerta.lider}.`}
          />
        </ConAtribucion>
      }
      acciones={
        <div className={estilos.acciones} data-pin-de-ultima-posicion>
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
    />
  )
}
