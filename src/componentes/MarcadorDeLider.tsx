// Marcador de líder - Figma: página Components, nodo 33:132.
// Círculo de 36 px con la corona y el nombre del líder debajo. Estados: Normal, Seleccionado
// (borde de foco) o Sin señal (círculo gris). En el mapa se coloca por el centro del círculo.
import estilos from './MarcadorDeLider.module.css'

export type EstadoDeLider = 'Normal' | 'Seleccionado' | 'Sin señal'

type Props = {
  nombre: string
  estado?: EstadoDeLider
  /** Con nombre debajo (en el mapa) o solo el círculo (en la Tarjeta de líder). */
  conNombre?: boolean
}

const clase: Record<EstadoDeLider, string> = {
  Normal: '',
  Seleccionado: estilos.seleccionado,
  'Sin señal': estilos.sinSenal,
}

export default function MarcadorDeLider({ nombre, estado = 'Normal', conNombre = true }: Props) {
  return (
    <span className={`${estilos.marcador} ${clase[estado]}`} role="img" aria-label={`Líder ${nombre}`}>
      <span className={estilos.circulo}>
        <svg className={estilos.corona} viewBox="0 0 20 18" aria-hidden="true">
          <path d="M1.81818 5.72732L5.90909 9.00004L9.99999 2.45459L14.0909 9.00004L18.1818 5.72732L16.5454 15.5455H3.45454L1.81818 5.72732Z" />
        </svg>
      </span>
      {conNombre && <span className={estilos.nombre}>{nombre}</span>}
    </span>
  )
}
