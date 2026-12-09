// Tarjeta de alerta - Figma: página Components (Modales y tarjetas).
// Activa (2.2): título, línea de datos en rojo (sin borde rojo) y el botón "Ver dónde buscarlo".
// Resuelta (2.1 y 2.2): título y detalle en texto secundario.
import Boton from './Boton'
import estilos from './TarjetaDeAlerta.module.css'

type Props =
  | { estado: 'Activa'; titulo: string; detalle: string; onVerDondeBuscarlo: () => void }
  | { estado: 'Resuelta'; titulo: string; detalle: string }

export default function TarjetaDeAlerta(props: Props) {
  return (
    <article className={estilos.tarjeta}>
      <div className={estilos.textos}>
        <h3 className={estilos.titulo}>{props.titulo}</h3>
        <p className={props.estado === 'Activa' ? estilos.datos : estilos.detalle}>{props.detalle}</p>
      </div>
      {props.estado === 'Activa' && <Boton texto="Ver dónde buscarlo" anchoCompleto onClick={props.onVerDondeBuscarlo} />}
    </article>
  )
}
