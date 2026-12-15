// Fila de datos - Figma: página Components, nodo 549:7061 (SCRUM-219).
// Un dato de la cuenta (nombre, correo, finca o ajuste): etiqueta pequeña encima y el valor debajo.
// Con flecha (Icono/Siguiente) si al tocarla abre algo: entonces es un botón.
import { ChevronRight } from 'lucide-react'
import estilos from './FilaDeDatos.module.css'

type Props = {
  etiqueta: string
  valor: string
  /** Si se pasa, la fila lleva flecha y se puede tocar. */
  onClick?: () => void
}

export default function FilaDeDatos({ etiqueta, valor, onClick }: Props) {
  const textos = (
    <span className={estilos.textos}>
      <span className={estilos.etiqueta}>{etiqueta}</span>
      <span className={estilos.valor}>{valor}</span>
    </span>
  )
  if (!onClick) return <div className={estilos.fila}>{textos}</div>
  return (
    <button type="button" className={`${estilos.fila} ${estilos.boton}`} onClick={onClick}>
      {textos}
      <ChevronRight className={estilos.flecha} aria-hidden="true" />
    </button>
  )
}
