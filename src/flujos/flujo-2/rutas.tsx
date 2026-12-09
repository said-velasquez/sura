// Rutas del Flujo 2 (SCRUM-165): alerta de fuga, pin de última posición y pestaña Alertas.
// El aviso 1.0.1 no es una ruta: sale encima de cualquier pantalla (ver LayoutMovil).
import { useEffect } from 'react'
import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import { useSura } from '../../estado/useSura'

import AlertaActiva from './aviso-de-fuga/2-2-AlertaActiva'
import PinUltimaPosicion from './buscar-y-cerrar/1-5-PinUltimaPosicion'
import SinAlertasActivas from './buscar-y-cerrar/2-1-SinAlertasActivas'

/** Pestaña Alertas: 2.2 si hay una alerta abierta; si no, 2.1. */
function PestanaAlertas() {
  const alertaAbierta = useSura((s) => s.alertaAbierta)
  return alertaAbierta ? <AlertaActiva /> : <SinAlertasActivas />
}

/** /mapa/alerta-de-fuga: provoca la fuga simulada al momento (para enseñarla) y vuelve a 1.0. */
function ProvocarFuga() {
  const abrirAlertaDeFuga = useSura((s) => s.abrirAlertaDeFuga)
  useEffect(() => abrirAlertaDeFuga(), [abrirAlertaDeFuga])
  return <Navigate to="/mapa" replace />
}

/** Pantallas con Barra de pestañas. */
export const rutasFlujo2ConPestanas: RouteObject[] = [
  { path: 'mapa/alerta-de-fuga', element: <ProvocarFuga /> },
  { path: 'mapa/pin', element: <PinUltimaPosicion /> },
  { path: 'alertas', element: <PestanaAlertas /> },
]
