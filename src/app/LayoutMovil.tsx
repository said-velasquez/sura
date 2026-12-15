// Marco del móvil: la app se diseña a 393 × 852 (iPhone). En el escritorio se ve centrada con
// ese tamaño; en el móvil ocupa toda la pantalla.
// El mapa de satélite está siempre detrás, como en Figma: las pantallas del mapa son transparentes
// y el resto lo tapa con su fondo.
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import MapaDeFondo from '../componentes/MapaDeFondo'
import { useSura } from '../estado/useSura'
import AlertaDeFuga from '../flujos/flujo-2/aviso-de-fuga/1-0-1-AlertaDeFuga'
import estilos from './LayoutMovil.module.css'

/**
 * Fuga simulada (SCRUM-88): el Arete #405 pierde la conexión con su líder un rato después de enviar
 * la primera ruta, cuando el rebaño ya se mueve. El aviso sale en la pantalla en la que se esté.
 * También se puede abrir a mano con /mapa/alerta-de-fuga.
 */
const ESPERA_DE_LA_FUGA_MS = 30_000

/** Arranque, cuenta y alta: aquí no sale el aviso de fuga (SCRUM-219). */
const RUTAS_DE_ARRANQUE = ['/bienvenida', '/entrar', '/crear-cuenta', '/alta', '/todo-listo']
const esDeArranque = (ruta: string) => ruta === '/' || RUTAS_DE_ARRANQUE.some((r) => ruta === r || ruta.startsWith(`${r}/`))

export default function LayoutMovil() {
  const { pathname } = useLocation()
  const hayEnvio = useSura((s) => Object.keys(s.zonasPorLote).length > 0)
  const alertaDisparada = useSura((s) => s.alertaDisparada)
  const avisoDeFugaVisible = useSura((s) => s.avisoDeFugaVisible)
  // Con la sesión cerrada o durante el alta, la fuga espera: no se dispara ni se ve su aviso.
  const sesionAbierta = useSura((s) => s.sesionAbierta)
  const puedeAvisar = sesionAbierta && !esDeArranque(pathname)

  // Las zonas guardadas sin cobertura (1.4.3) se envían solas al recuperar la señal.
  useEffect(() => {
    const alVolverLaConexion = () => useSura.getState().confirmarEnvioPendiente()
    window.addEventListener('online', alVolverLaConexion)
    return () => window.removeEventListener('online', alVolverLaConexion)
  }, [])

  useEffect(() => {
    if (!hayEnvio || alertaDisparada || !puedeAvisar) return
    const temporizador = setTimeout(() => useSura.getState().abrirAlertaDeFuga(), ESPERA_DE_LA_FUGA_MS)
    return () => clearTimeout(temporizador)
  }, [hayEnvio, alertaDisparada, puedeAvisar])

  // "Aviso cerrado" (1.0 con la alerta resuelta) se quita al salir del mapa.
  useEffect(() => {
    if (!pathname.startsWith('/mapa')) useSura.getState().ocultarAvisoCerrado()
  }, [pathname])

  // El aviso "Sector ... descargado" de 4.0 se quita al salir de Offline (4.0.1 va encima de 4.0).
  useEffect(() => {
    if (pathname !== '/offline' && !pathname.startsWith('/offline/eliminar')) useSura.getState().ocultarAvisoDeDescarga()
  }, [pathname])

  return (
    <div className={estilos.escritorio}>
      <div id="movil" className={estilos.movil}>
        <MapaDeFondo />
        <div className={estilos.pantallas}>
          <Outlet />
        </div>
        {avisoDeFugaVisible && puedeAvisar && <AlertaDeFuga />}
      </div>
    </div>
  )
}
