// Marco del móvil: la app se diseña a 393 × 852 (iPhone). En el escritorio se ve centrada con
// ese tamaño; en el móvil ocupa toda la pantalla.
// El mapa de satélite está siempre detrás, como en Figma: las pantallas del mapa son transparentes
// y el resto lo tapa con su fondo.
import { Outlet } from 'react-router'
import MapaDeFondo from '../componentes/MapaDeFondo'
import estilos from './LayoutMovil.module.css'

export default function LayoutMovil() {
  return (
    <div className={estilos.escritorio}>
      <div id="movil" className={estilos.movil}>
        <MapaDeFondo />
        <div className={estilos.pantallas}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
