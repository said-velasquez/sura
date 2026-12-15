// Plantilla de las pantallas de formulario (Entrar, Crear cuenta, el alta y Añadir lote).
// Igual que en Figma: fondo papel; "Contenido" con margen 16/16/48/16 y separación 24; arriba el
// "Mensaje" (Logo o Paso, Textos y el formulario) y abajo las "Acciones".
// Si el mensaje no cabe en la pantalla, se desplaza y las acciones se quedan abajo.
// En 0.1 y 0.2 las acciones llevan además "O continúa con" Google y Apple (SCRUM-222).
import type { ReactNode } from 'react'
import Boton from './Boton'
import IndicadorDePasos from './IndicadorDePasos'
import estilos from './PantallaDeFormulario.module.css'

type Props = {
  /** Lo que va encima del título: el Logo o el Paso. */
  cabecera?: ReactNode
  titulo: string
  texto?: string
  /** Separación entre los bloques del mensaje: 24 en general, 20 en la búsqueda de collares. */
  separacion?: 20 | 24
  /** Reparte el mensaje y las acciones a lo alto de la pantalla (0.6 Todo listo). */
  repartido?: boolean
  children?: ReactNode
  acciones: ReactNode
}

export default function PantallaDeFormulario({
  cabecera,
  titulo,
  texto,
  separacion = 24,
  repartido = false,
  children,
  acciones,
}: Props) {
  return (
    <div className={estilos.pantalla}>
      <div className={`${estilos.contenido} ${repartido ? estilos.repartido : ''}`}>
        <div className={`${estilos.mensaje} ${separacion === 20 ? estilos.compacto : ''}`}>
          {cabecera}
          <div className={estilos.textos}>
            <h1 className={estilos.titulo}>{titulo}</h1>
            {texto && <p className={estilos.texto}>{texto}</p>}
          </div>
          {children}
        </div>
        <div className={estilos.acciones}>{acciones}</div>
      </div>
    </div>
  )
}

/** "Paso": Indicador de pasos y "PASO n DE 3" (el alta) o "PASO n DE 2" (Añadir lote). */
export function Paso({ paso, total = 3 }: { paso: 1 | 2 | 3; total?: 2 | 3 }) {
  return (
    <div className={estilos.paso}>
      <IndicadorDePasos total={total} paso={paso} />
      <p className={estilos.numeroDePaso}>
        PASO {paso} DE {total}
      </p>
    </div>
  )
}

/** Botones en fila con el mismo ancho (Atrás y Siguiente). */
export function FilaDeBotones({ children }: { children: ReactNode }) {
  return <div className={estilos.fila}>{children}</div>
}

/**
 * "Otras formas de entrar": "O continúa con" y los botones Secundario Google y Apple, con el mismo
 * ancho. Solo texto, sin logos.
 */
export function OtrasFormasDeEntrar({ onGoogle, onApple }: { onGoogle: () => void; onApple: () => void }) {
  return (
    <div className={estilos.otrasFormas}>
      <p className={estilos.continua}>O continúa con</p>
      <FilaDeBotones>
        <Boton tipo="Secundario" texto="Google" etiquetaAccesible="Continuar con Google" onClick={onGoogle} />
        <Boton tipo="Secundario" texto="Apple" etiquetaAccesible="Continuar con Apple" onClick={onApple} />
      </FilaDeBotones>
    </div>
  )
}

/** Pregunta y botón Texto centrados en la misma línea ("¿Es tu primera vez en Sura?" y "Crear cuenta"). */
export function Alternativa({ pregunta, children }: { pregunta: string; children: ReactNode }) {
  return (
    <div className={estilos.alternativa}>
      <p className={estilos.pregunta}>{pregunta}</p>
      {children}
    </div>
  )
}

/** Grupo de campos del formulario, separados 16 px. */
export function Formulario({ children }: { children: ReactNode }) {
  return <div className={estilos.formulario}>{children}</div>
}
