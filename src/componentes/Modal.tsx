// Modal - Figma: página Components, nodo 31:176.
// Ventana sobre el mapa oscurecido (fondo velo). Sin iconos.
// Carga (1.4.1): barra fina de progreso en lugar de spinner, sin botones.
// Éxito (1.4.2): botón Principal y, opcional, un botón Texto.
// Aviso (1.2.1 y 1.4.3): botón Principal y, opcional, un botón Texto ("Entendido" en 1.4.3).
// Alerta (1.0.1): sin borde rojo; solo la línea de datos va en rojo. Principal y Texto ("Cerrar").
// Confirmación (4.0.1 y "¿Descartar los cambios?"): botón Peligro y Texto ("Cancelar").
import Boton from './Boton'
import estilos from './Modal.module.css'

export type TipoDeModal = 'Carga' | 'Éxito' | 'Aviso' | 'Alerta' | 'Confirmación'

type AccionDeModal = {
  texto: string
  onClick?: () => void
}

type Props = {
  tipo: TipoDeModal
  titulo: string
  texto: string
  /** Solo en Alerta: línea de datos en rojo (por ejemplo "Arete #405, Lote Producción, hace 2 min"). */
  lineaDeDatos?: string
  /** Solo en Carga: avance de 0 a 1. */
  progreso?: number
  /** Botón Principal (Peligro en Confirmación). No se usa en Carga. */
  accionPrincipal?: AccionDeModal
  /** Botón Texto. Opcional en Éxito y Aviso. */
  accionSecundaria?: AccionDeModal
  /** Muestra el velo que oscurece la pantalla. */
  conVelo?: boolean
}

export default function Modal({
  tipo,
  titulo,
  texto,
  lineaDeDatos,
  progreso = 0,
  accionPrincipal,
  accionSecundaria,
  conVelo = true,
}: Props) {
  const ventana = (
    <div
      className={estilos.modal}
      role={tipo === 'Alerta' ? 'alertdialog' : 'dialog'}
      aria-modal="true"
      aria-label={titulo}
    >
      <div className={estilos.textos}>
        <h2 className={estilos.titulo}>{titulo}</h2>
        {tipo === 'Alerta' && lineaDeDatos && <p className={estilos.lineaDeDatos}>{lineaDeDatos}</p>}
        <p className={estilos.texto}>{texto}</p>
      </div>

      {tipo === 'Carga' ? (
        <div
          className={estilos.progreso}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progreso * 100)}
        >
          <div className={estilos.avance} style={{ width: `${progreso * 100}%` }} />
        </div>
      ) : (
        <div className={estilos.botones}>
          {accionPrincipal && (
            <Boton
              anchoCompleto
              tipo={tipo === 'Confirmación' ? 'Peligro' : 'Principal'}
              texto={accionPrincipal.texto}
              onClick={accionPrincipal.onClick}
            />
          )}
          {accionSecundaria && (
            <Boton anchoCompleto tipo="Texto" texto={accionSecundaria.texto} onClick={accionSecundaria.onClick} />
          )}
        </div>
      )}
    </div>
  )

  if (!conVelo) return ventana
  return <div className={estilos.velo}>{ventana}</div>
}
