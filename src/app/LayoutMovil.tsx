// Marco del móvil: la app se diseña a 393 × 852 (iPhone). En el escritorio se ve centrada con
// ese tamaño; en el móvil ocupa toda la pantalla.
import { Outlet } from 'react-router'
import estilos from './LayoutMovil.module.css'

export default function LayoutMovil() {
  return (
    <div className={estilos.escritorio}>
      <div className={estilos.movil}>
        <Outlet />
      </div>
    </div>
  )
}
