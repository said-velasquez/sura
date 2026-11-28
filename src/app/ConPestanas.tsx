// Layout de las pantallas que llevan la Barra de pestañas (Mapa, Alertas, Rebaño, Zonas y Offline).
// La pestaña activa sale de la ruta y el contador de Alertas, de si hay una alerta abierta.
import { Outlet, useLocation, useNavigate } from 'react-router'
import BarraDePestanas from '../componentes/BarraDePestanas'
import type { Pestana } from '../componentes/BarraDePestanas'
import { useSura } from '../estado/useSura'
import estilos from './ConPestanas.module.css'

export const rutaDePestana: Record<Pestana, string> = {
  Mapa: '/mapa',
  Alertas: '/alertas',
  Rebaño: '/rebano',
  Zonas: '/zonas',
  Offline: '/offline',
}

function pestanaDeRuta(ruta: string): Pestana {
  const encontrada = (Object.keys(rutaDePestana) as Pestana[]).find((p) => ruta.startsWith(rutaDePestana[p]))
  return encontrada ?? 'Mapa'
}

export default function ConPestanas() {
  const { pathname } = useLocation()
  const navegar = useNavigate()
  const alertaAbierta = useSura((s) => s.alertaAbierta)

  return (
    <>
      <main className={estilos.contenido}>
        <Outlet />
      </main>
      <BarraDePestanas
        pestanaActiva={pestanaDeRuta(pathname)}
        contadorDeAlertas={alertaAbierta}
        alertasAbiertas="1"
        onCambiar={(p) => navegar(rutaDePestana[p])}
      />
    </>
  )
}
