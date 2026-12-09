// Tarjeta de zona - Figma: página Components, nodo 418:348.
// Cada zona guardada de un lote en la pestaña Zonas (5.0). Tipos:
//   Potrero, Zona bloqueada y Ruta: miniatura con su icono, nombre, detalle y flecha. Toda la
//   tarjeta se toca para abrir las opciones de la zona (5.1).
//   Sin potrero: borde sin relleno, "Sin potrero activo" y el botón "Dibujar".
import { ChevronRight } from 'lucide-react'
import type { TipoDeZona } from '../estado/zonas'
import Boton from './Boton'
import { IconoBloquearZona, IconoPoligono, IconoRuta } from './iconos'
import estilos from './TarjetaDeZona.module.css'

type Props =
  | { tipo: TipoDeZona; nombre: string; detalle: string; onClick: () => void }
  | { tipo: 'Sin potrero'; onDibujar: () => void }

const miniatura = {
  Potrero: { clase: estilos.potrero, icono: <IconoPoligono /> },
  'Zona bloqueada': { clase: estilos.bloqueada, icono: <IconoBloquearZona /> },
  Ruta: { clase: estilos.ruta, icono: <IconoRuta /> },
}

export default function TarjetaDeZona(props: Props) {
  if (props.tipo === 'Sin potrero') {
    return (
      <div className={`${estilos.tarjeta} ${estilos.sinPotrero}`}>
        <div className={estilos.textos}>
          <p className={estilos.nombre}>Sin potrero activo</p>
          <p className={estilos.detalle}>Los collares no guían a este lote</p>
        </div>
        <Boton texto="Dibujar" onClick={props.onDibujar} />
      </div>
    )
  }

  const { clase, icono } = miniatura[props.tipo]
  return (
    <button type="button" className={estilos.tarjeta} onClick={props.onClick}>
      <span className={`${estilos.miniatura} ${clase}`} aria-hidden="true">
        {icono}
      </span>
      <span className={estilos.textos}>
        <span className={estilos.nombre}>{props.nombre}</span>
        <span className={estilos.detalle}>{props.detalle}</span>
      </span>
      <span className={estilos.abrir} aria-hidden="true">
        <ChevronRight />
      </span>
    </button>
  )
}
