// Plantilla del modo edición (1.2 Polígono, 1.3 Bloquear zona y 1.4 Ruta por puntos), igual que en
// Figma: el mapa con los líderes y lo dibujado, la Cabecera de paso arriba, las tres herramientas
// abajo a la derecha con el botón del paso encima de la Barra de edición, que sustituye a la Barra
// de pestañas. Cancelar abre "¿Descartar los cambios?".
// SCRUM-217: la zona bloqueada que se está marcando se ve en estado Dibujando; si se cambia de
// herramienta sin terminarla, con dos puntos o más se queda como línea y con uno se descarta. En 1.3 sin puntos ni zonas bloqueadas, Deshacer va
// desactivado, como en Figma: desde ese paso no se borra el potrero. En 1.4 Deshacer solo quita puntos
// de la ruta y, sin puntos, va desactivado (Figma 101:558): no reabre una zona bloqueada ni toca el potrero.
import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import Boton, { type TipoDeBoton } from '../../../componentes/Boton'
import BarraDeEdicion from '../../../componentes/BarraDeEdicion'
import BotonDeHerramienta from '../../../componentes/BotonDeHerramienta'
import CabeceraDePaso, { type PasoDeEdicion } from '../../../componentes/CabeceraDePaso'
import { IconoBloquearZona, IconoPoligono, IconoRuta } from '../../../componentes/iconos'
import PantallaDelMapa, { ColumnaDeBotones, ConAtribucion } from '../../../componentes/PantallaDelMapa'
import RebanoEnElMapa from '../../../componentes/RebanoEnElMapa'
import ZonaBloqueada from '../../../componentes/ZonaBloqueada'
import ZonaDePasto from '../../../componentes/ZonaDePasto'
import { useLoteActivo, useSura } from '../../../estado/useSura'
import DescartarCambios from './DescartarCambios'
import estilos from './ModoEdicion.module.css'

type Herramienta = 'poligono' | 'bloquear' | 'ruta'

type Props = {
  paso: PasoDeEdicion
  herramienta: Herramienta
  /** Superficie para dibujar (la del paso). */
  superficie?: ReactNode
  /** Lo que se dibuja encima del borrador (la ruta en 1.4). */
  encima?: ReactNode
  /** Aviso en línea debajo de la Cabecera de paso (1.4 con la ruta a medias). */
  aviso?: ReactNode
  /** Etiqueta de las zonas bloqueadas en este paso (en Figma, 1.3 dice "Zona bloqueada: borrador"). */
  etiquetaDeBloqueo?: string
  /** Botón del paso, encima de la Barra de edición. */
  botonDelPaso?: { texto: string; tipo?: TipoDeBoton; desactivado?: boolean; onClick: () => void }
  /** Abre "¿Descartar los cambios?" al entrar (ruta /editar/descartar). */
  descartando?: boolean
  /** Modales del paso (Trazo no válido, Sincronizando...). */
  children?: ReactNode
}

const rutaDe: Record<Herramienta, string> = {
  poligono: '/editar/poligono',
  bloquear: '/editar/bloquear-zona',
  ruta: '/editar/ruta',
}

export default function ModoEdicion({
  paso,
  herramienta,
  superficie,
  encima,
  aviso,
  etiquetaDeBloqueo = 'Carretera bloqueada',
  botonDelPaso,
  descartando = false,
  children,
}: Props) {
  const navegar = useNavigate()
  const lote = useLoteActivo()
  const borrador = useSura((s) => s.borrador)
  const puedeDeshacer = useSura((s) =>
    herramienta === 'ruta'
      ? s.borrador.ruta.length > 0
      : s.historialDelBorrador.length > 0 &&
        (herramienta !== 'bloquear' || s.borrador.bloqueos.length > 0 || s.borrador.bloqueoEnCurso.length > 0),
  )
  const deshacerTodo = useSura((s) => s.deshacer)
  const quitarPuntoDeRuta = useSura((s) => s.quitarPuntoDeRuta)
  const deshacer = herramienta === 'ruta' ? quitarPuntoDeRuta : deshacerTodo
  const descartarBorrador = useSura((s) => s.descartarBorrador)
  const terminarBloqueoEnCurso = useSura((s) => s.terminarBloqueoEnCurso)
  const [confirmando, setConfirmando] = useState(descartando)

  // Bloquear zona y Ruta se activan cuando hay potrero.
  const estadoDe = (h: Herramienta) =>
    h === herramienta ? 'Activo' : h !== 'poligono' && !borrador.potrero ? 'Desactivado' : 'Por defecto'
  const ir = (h: Herramienta) => {
    if (h === herramienta) return
    terminarBloqueoEnCurso()
    navegar(rutaDe[h], { replace: true })
  }

  return (
    <PantallaDelMapa
      mapa={
        <>
          {borrador.potrero && <ZonaDePasto puntos={borrador.potrero} />}
          {borrador.bloqueos.map((b, i) => (
            <ZonaBloqueada key={i} puntos={b.puntos} forma={b.forma} etiqueta={etiquetaDeBloqueo} />
          ))}
          {borrador.bloqueoEnCurso.length > 0 && <ZonaBloqueada puntos={borrador.bloqueoEnCurso} estado="Dibujando" />}
          <RebanoEnElMapa lote={lote.id} soloLideres lideres={lote.lideres} />
          {encima}
        </>
      }
      superficie={superficie}
      arriba={
        <ConAtribucion ancha>
          <div className={estilos.arriba}>
            <CabeceraDePaso paso={paso} />
            {aviso}
          </div>
        </ConAtribucion>
      }
      abajo={
        <ColumnaDeBotones separacion={12}>
          <BotonDeHerramienta icono={<IconoPoligono />} etiqueta="Polígono" estado={estadoDe('poligono')} onClick={() => ir('poligono')} />
          <BotonDeHerramienta icono={<IconoBloquearZona />} etiqueta="Bloquear zona" estado={estadoDe('bloquear')} onClick={() => ir('bloquear')} />
          <BotonDeHerramienta icono={<IconoRuta />} etiqueta="Ruta" estado={estadoDe('ruta')} onClick={() => ir('ruta')} />
        </ColumnaDeBotones>
      }
      acciones={
        botonDelPaso && (
          <Boton
            anchoCompleto
            tipo={botonDelPaso.tipo}
            estado={botonDelPaso.desactivado ? 'Desactivado' : 'Por defecto'}
            texto={botonDelPaso.texto}
            onClick={botonDelPaso.onClick}
          />
        )
      }
      pie={<BarraDeEdicion puedeDeshacer={puedeDeshacer} onDeshacer={deshacer} onCancelar={() => setConfirmando(true)} />}
    >
      {children}
      {confirmando && (
        <DescartarCambios
          onDescartar={() => {
            navegar('/mapa', { replace: true })
            descartarBorrador()
          }}
          onSeguir={() => {
            setConfirmando(false)
            if (descartando) navegar('/editar/poligono', { replace: true })
          }}
        />
      )}
    </PantallaDelMapa>
  )
}
