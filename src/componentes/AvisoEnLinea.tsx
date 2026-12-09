// Aviso en línea - Figma: página Components, nodo 34:312.
// Tarjeta de color con título y detalle, sin icono. Tipo Éxito, Aviso o Información.
import estilos from './AvisoEnLinea.module.css'

export type TipoDeAviso = 'Éxito' | 'Aviso' | 'Información'

type Props = {
  tipo?: TipoDeAviso
  titulo: string
  detalle: string
}

const clase: Record<TipoDeAviso, string> = {
  Éxito: estilos.exito,
  Aviso: estilos.aviso,
  Información: estilos.informacion,
}

export default function AvisoEnLinea({ tipo = 'Información', titulo, detalle }: Props) {
  return (
    <div className={`${estilos.tarjeta} ${clase[tipo]}`} role={tipo === 'Información' ? undefined : 'status'}>
      <p className={estilos.titulo}>{titulo}</p>
      <p className={estilos.detalle}>{detalle}</p>
    </div>
  )
}
