// Rutas del Flujo 2 (SCRUM-165): alerta de fuga, pin de última posición y pestaña Alertas.
import type { RouteObject } from 'react-router'
import { useSura } from '../../estado/useSura'

import AlertaDeFuga from './aviso-de-fuga/1-0-1-AlertaDeFuga'
import AlertaActiva from './aviso-de-fuga/2-2-AlertaActiva'
import PinUltimaPosicion from './buscar-y-cerrar/1-5-PinUltimaPosicion'
import SinAlertasActivas from './buscar-y-cerrar/2-1-SinAlertasActivas'

/** Pestaña Alertas: 2.2 si hay una alerta abierta; si no, 2.1. */
function PestanaAlertas() {
  const alertaAbierta = useSura((s) => s.alertaAbierta)
  return alertaAbierta ? <AlertaActiva /> : <SinAlertasActivas />
}

/** Pantallas con Barra de pestañas. */
export const rutasFlujo2ConPestanas: RouteObject[] = [
  { path: 'mapa/alerta-de-fuga', element: <AlertaDeFuga /> },
  { path: 'mapa/pin', element: <PinUltimaPosicion /> },
  { path: 'alertas', element: <PestanaAlertas /> },
]
