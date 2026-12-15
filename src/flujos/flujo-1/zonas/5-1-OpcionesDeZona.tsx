// 5.1 Opciones de una zona - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.1 Opciones - Potrero (424:4276)
//   5.1 Opciones - Zona bloqueada (424:4473)
//   5.1 Opciones - Ruta (424:4667)
// Hoja sobre 5.0: Ver en el mapa, Cambiar nombre (5.2), Editar forma o Editar puntos (modo edición
// con lo demás ya dibujado) y Eliminar (5.3). Cancelar o tocar fuera vuelve a 5.0.
// "Ver en el mapa" abre 1.0 con el mapa centrado en la zona (SCRUM-213).
import { Map as IconoMapa, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router'
import SobreLaPantalla from '../../../app/SobreLaPantalla'
import Boton from '../../../componentes/Boton'
import HojaInferior from '../../../componentes/HojaInferior'
import { IconoBloquearZona, IconoEditar, IconoPoligono, IconoRuta } from '../../../componentes/iconos'
import { centroDe, irA } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import Zonas from './5-0-Zonas'
import { delLote, useZonaDeLaRuta } from './usarZona'
import estilos from './Zonas.module.css'

function Opcion({ icono, nombre, detalle, peligro = false, onClick }: {
  icono: ReactNode
  nombre: string
  detalle?: string
  peligro?: boolean
  onClick: () => void
}) {
  return (
    <button type="button" className={`${estilos.opcion} ${peligro ? estilos.peligro : ''}`} onClick={onClick}>
      {icono}
      <span className={estilos.textosDeOpcion}>
        <span className={estilos.nombreDeOpcion}>{nombre}</span>
        {detalle && <span className={estilos.detalleDeOpcion}>{detalle}</span>}
      </span>
    </button>
  )
}

export default function OpcionesDeZona() {
  const navegar = useNavigate()
  const setLoteActivo = useSura((s) => s.setLoteActivo)
  const editarZonas = useSura((s) => s.editarZonas)
  const { lote, zonas, clave, zona, volver } = useZonaDeLaRuta()
  if (!lote || !zonas || !zona) return <Navigate to={volver} replace />

  const pendiente = zonas.estado === 'Pendiente de envío'
  const subtitulo = {
    Potrero: pendiente ? `Potrero ${delLote(lote.nombre)}, pendiente de envío` : `Potrero activo ${delLote(lote.nombre)}, desde hoy ${zonas.hora}`,
    'Zona bloqueada': `Zona bloqueada ${delLote(lote.nombre)}, ${pendiente ? 'pendiente de envío' : `desde hoy ${zonas.hora}`}`,
    Ruta: `Última ruta ${delLote(lote.nombre)}, ${pendiente ? 'pendiente de envío' : `enviada hoy ${zonas.hora}`}`,
  }[zona.tipo]

  // Puntos de la zona, para centrar el mapa en ella.
  const puntosDeLaZona =
    zona.tipo === 'Potrero'
      ? zonas.potrero!.puntos
      : zona.tipo === 'Ruta'
        ? zonas.ruta!.puntos
        : (({ desde, hasta }) => [desde, hasta])(zonas.bloqueos[Number(clave.replace('bloqueo-', ''))].franja)

  // Editar: el modo edición se abre con lo que se conserva y la zona elegida por dibujar de nuevo.
  const franjas = zonas.bloqueos.map((b) => b.franja)
  const editar = () => {
    if (zona.tipo === 'Potrero') {
      editarZonas(lote.id, { potrero: null, bloqueos: franjas, ruta: [] })
      navegar('/editar/poligono')
    } else if (zona.tipo === 'Zona bloqueada') {
      editarZonas(lote.id, { potrero: zonas.potrero?.puntos ?? null, bloqueos: franjas.filter((_, i) => `bloqueo-${i}` !== clave), ruta: [] })
      navegar(zonas.potrero ? '/editar/bloquear-zona' : '/editar/poligono')
    } else {
      editarZonas(lote.id, { potrero: zonas.potrero?.puntos ?? null, bloqueos: franjas, ruta: [] })
      navegar('/editar/ruta')
    }
  }

  return (
    <Zonas loteId={lote.id}>
      <SobreLaPantalla>
        <HojaInferior titulo={zona.nombre} subtitulo={subtitulo} compacta onCerrar={() => navegar(volver, { replace: true })}>
          <div className={estilos.opciones}>
            <Opcion
              icono={<IconoMapa />}
              nombre="Ver en el mapa"
              onClick={() => {
                setLoteActivo(lote.id)
                irA(centroDe(puntosDeLaZona))
                navegar('/mapa')
              }}
            />
            <Opcion
              icono={<IconoEditar />}
              nombre="Cambiar nombre"
              onClick={() => navegar(`/zonas/${lote.id}/${clave}/nombre`, { replace: true })}
            />
            <Opcion
              icono={zona.tipo === 'Potrero' ? <IconoPoligono /> : zona.tipo === 'Ruta' ? <IconoRuta /> : <IconoBloquearZona />}
              nombre={zona.tipo === 'Ruta' ? 'Editar puntos' : 'Editar forma'}
              detalle="Vuelve a dibujarla y envíala a los collares"
              onClick={editar}
            />
            <Opcion
              icono={<Trash2 />}
              nombre="Eliminar"
              peligro
              onClick={() => navegar(`/zonas/${lote.id}/${clave}/eliminar`, { replace: true })}
            />
          </div>
          <Boton tipo="Texto" texto="Cancelar" anchoCompleto onClick={() => navegar(volver, { replace: true })} />
        </HojaInferior>
      </SobreLaPantalla>
    </Zonas>
  )
}
