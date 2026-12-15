// 5.0 Zonas - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// un solo frame que cambia según el estado:
//   5.0b Zonas - Lote sin zonas (423:4356): el lote aún no ha enviado ninguna ruta
//   5.0 Zonas - Zonas guardadas del lote (423:4171): potrero activo, zonas bloqueadas y última ruta
//   Sin potrero activo: el mismo frame con la Tarjeta de zona, variante Sin potrero
// Los chips eligen el lote (por defecto, el del mapa). Tocar una Tarjeta de zona abre 5.1.
import type { ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import Boton from '../../../componentes/Boton'
import { IconoPoligono } from '../../../componentes/iconos'
import { irAlLote } from '../../../componentes/RebanoEnElMapa'
import TarjetaDeZona from '../../../componentes/TarjetaDeZona'
import { useSura } from '../../../estado/useSura'
import estilos from './Zonas.module.css'

type Props = {
  /** Lote elegido; si no, el de "?lote=" o el lote del mapa. */
  loteId?: string
  /** Lo que se abre encima (5.1, 5.2 y 5.3). */
  children?: ReactNode
}

export default function Zonas({ loteId, children }: Props) {
  const navegar = useNavigate()
  const [parametros] = useSearchParams()
  const lotes = useSura((s) => s.lotes)
  const loteActivoId = useSura((s) => s.loteActivoId)
  const setLoteActivo = useSura((s) => s.setLoteActivo)
  const editarZonas = useSura((s) => s.editarZonas)
  const id = loteId ?? parametros.get('lote') ?? loteActivoId
  const lote = lotes.find((l) => l.id === id) ?? lotes[0]
  const zonas = useSura((s) => s.zonasPorLote[lote.id])

  const abrir = (clave: string) => navegar(`/zonas/${lote.id}/${clave}/opciones`)
  const pendiente = zonas?.estado === 'Pendiente de envío'
  const collares = `${lote.lideres} ${lote.lideres === 1 ? 'collar' : 'collares'}`

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <div className={estilos.cabecera}>
          <h1 className={estilos.titulo}>Zonas</h1>
          <p className={estilos.resumen}>Lo que has enviado a los collares de cada lote.</p>
        </div>

        <div className={estilos.lotes} role="group" aria-label="Lote">
          {lotes.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`${estilos.lote} ${l.id === lote.id ? estilos.loteElegido : ''}`}
              aria-pressed={l.id === lote.id}
              onClick={() => navegar(`/zonas?lote=${l.id}`, { replace: true })}
            >
              {l.nombre}
            </button>
          ))}
        </div>

        {zonas ? (
          <div className={estilos.zonas}>
            <section className={estilos.seccion}>
              <h2 className={estilos.tituloDeSeccion}>POTRERO ACTIVO</h2>
              {zonas.potrero ? (
                <TarjetaDeZona
                  tipo="Potrero"
                  nombre={zonas.potrero.nombre}
                  detalle={pendiente ? `Pendiente de envío - ${collares}` : `Activo desde hoy ${zonas.hora} - ${collares}`}
                  onClick={() => abrir('potrero')}
                />
              ) : (
                <TarjetaDeZona
                  tipo="Sin potrero"
                  onDibujar={() => {
                    editarZonas(lote.id, { potrero: null, bloqueos: zonas.bloqueos.map((b) => ({ puntos: b.puntos, forma: b.forma ?? 'Área' })), ruta: [] })
                    irAlLote(lote)
                    navegar('/editar/poligono')
                  }}
                />
              )}
            </section>

            {zonas.bloqueos.length > 0 && (
              <section className={estilos.seccion}>
                <h2 className={estilos.tituloDeSeccion}>ZONAS BLOQUEADAS</h2>
                {zonas.bloqueos.map((b, i) => (
                  <TarjetaDeZona
                    key={i}
                    tipo="Zona bloqueada"
                    nombre={b.nombre}
                    detalle={pendiente ? 'Pendiente de envío' : `Bloqueada desde hoy ${zonas.hora}`}
                    onClick={() => abrir(`bloqueo-${i}`)}
                  />
                ))}
                {!zonas.potrero && (
                  <p className={estilos.nota}>
                    Las zonas bloqueadas se quedan: el rebaño sigue sin cruzarlas aunque no tenga potrero.
                  </p>
                )}
              </section>
            )}

            {zonas.ruta && (
              <section className={estilos.seccion}>
                <h2 className={estilos.tituloDeSeccion}>ÚLTIMA RUTA</h2>
                <TarjetaDeZona
                  tipo="Ruta"
                  nombre={zonas.ruta.nombre}
                  detalle={`${zonas.ruta.puntos.length} ${zonas.ruta.puntos.length === 1 ? 'punto' : 'puntos'} - ${pendiente ? 'pendiente de envío' : `enviada hoy ${zonas.hora}`}`}
                  onClick={() => abrir('ruta')}
                />
              </section>
            )}

            <p className={estilos.nota}>
              Sura pone el nombre al enviar. Toca una zona para cambiarlo, verla en el mapa, editarla o eliminarla.
            </p>
          </div>
        ) : (
          <div className={estilos.sinZonas}>
            <span className={estilos.icono} aria-hidden="true">
              <IconoPoligono />
            </span>
            <div className={estilos.textos}>
              <h2 className={estilos.tituloVacio}>{lote.nombre} aún no tiene zonas</h2>
              <p className={estilos.resumen}>
                Dibuja un potrero en el mapa y envíalo a sus collares. Aparecerá aquí con su nombre.
              </p>
            </div>
            <Boton
              texto="Ir al mapa"
              anchoCompleto
              onClick={() => {
                setLoteActivo(lote.id)
                irAlLote(lote)
                navegar('/mapa')
              }}
            />
          </div>
        )}
      </div>
      {children}
    </div>
  )
}
