// Contenido común de Bienvenida 1 y 2 (y de la parte final de 0 Inicio), igual que en Figma:
// "Contenido" con margen 16/16/48/16 y el mensaje arriba y las acciones abajo (SPACE_BETWEEN).
// "Mensaje" (separación 24): Logo Completo, Ilustración y Textos (Título 1 y Cuerpo grande).
// "Acciones" (separación 16, centradas): Indicador de pasos y los botones Siguiente y Saltar.
// La pantalla de inicio pasa "clases" para que cada grupo aparezca a su tiempo.
import Boton from '../../../componentes/Boton'
import IndicadorDePasos from '../../../componentes/IndicadorDePasos'
import Logo from '../../../componentes/Logo'
import estilos from './ContenidoDeBienvenida.module.css'

export type Bienvenida = {
  ilustracion: string
  descripcion: string
  titulo: string
  texto: string
  paso: 1 | 2
}

export const BIENVENIDAS: Record<1 | 2, Bienvenida> = {
  1: {
    ilustracion: '/ilustraciones/que-es-sura.svg',
    descripcion: 'Un móvil con el potrero dibujado sobre el mapa y tres líderes dentro.',
    titulo: 'Mueve tu rebaño desde el móvil',
    texto:
      'Dibuja en el mapa el potrero de hoy y Sura guía a tus animales hasta allí, sin mover cercas ni subir al monte.',
    paso: 1,
  },
  2: {
    ilustracion: '/ilustraciones/lideres-y-rebano.svg',
    descripcion: 'Una vaca líder con collar que emite sonido y, detrás, el resto del rebaño con arete.',
    titulo: 'Collar para los líderes, arete para el resto',
    texto:
      'Los líderes llevan collar y guían al rebaño con sonido y vibración, nunca con descargas. El resto lleva un arete: si una vaca se aleja, te avisamos.',
    paso: 2,
  },
}

type Clases = { logo?: string; resto?: string }

type Props = {
  bienvenida: Bienvenida
  onSiguiente: () => void
  onSaltar: () => void
  clases?: Clases
}

export default function ContenidoDeBienvenida({ bienvenida, onSiguiente, onSaltar, clases = {} }: Props) {
  const { ilustracion, descripcion, titulo, texto, paso } = bienvenida
  return (
    <div className={estilos.contenido}>
      <div className={estilos.mensaje}>
        <div className={clases.logo}>
          <Logo />
        </div>
        <img className={`${estilos.ilustracion} ${clases.resto ?? ''}`} src={ilustracion} alt={descripcion} />
        <div className={`${estilos.textos} ${clases.resto ?? ''}`}>
          <h1 className={estilos.titulo}>{titulo}</h1>
          <p className={estilos.texto}>{texto}</p>
        </div>
      </div>
      <div className={`${estilos.acciones} ${clases.resto ?? ''}`}>
        <IndicadorDePasos total={2} paso={paso} />
        <div className={estilos.botones}>
          <Boton texto="Siguiente" anchoCompleto onClick={onSiguiente} />
          <Boton texto="Saltar" tipo="Texto" anchoCompleto onClick={onSaltar} />
        </div>
      </div>
    </div>
  )
}
