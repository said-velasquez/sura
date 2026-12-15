// 4.1 Descargar sector - SCRUM-124 (corrección SCRUM-218)
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), un solo frame que cambia según el estado:
//   4.1 Descargar sector - elegir zona (102:2599)
//   4.1 Descargar sector - zona elegida (102:2680)
//   4.1 Descargar sector - escribiendo el nombre (102:2767)
//   4.1 Descargar sector - listo para descargar (102:2855)
//   4.1 Descargar sector - progreso 0 % (102:2942)
//   4.1 Descargar sector - progreso 50 % (102:3021)
//   4.1 Descargar sector - progreso 100 % (102:3090)
//   4.1 Descargar sector - sector ya descargado (102:3473)
// SCRUM-218: sobre el mapa están todos los lotes (también los añadidos), cada uno en su sitio con
// algunos de sus animales, sus zonas de verdad y su Etiqueta de lote. Al entrar, el mapa encuadra
// todos los lotes encima del panel y, al salir, vuelve a la vista que tenía. Tocar una etiqueta elige
// el lote o lo quita; tocar otra parte del mapa pone ahí el recuadro "Otra zona" y tocarlo lo quita.
// Arrastrar mueve el mapa. Cada lote suma su tamaño (sectores.json) y el recuadro, el suyo: la suma
// sale en el aviso, en la tarjeta del progreso y en Offline. Descargar se activa con algo elegido y
// un nombre. El progreso pasa de 0 a 50 % y a 100 % como en Figma (0,8 s cada tramo) y, 1 s después,
// vuelve a 4.0 con el sector descargado. Si lo elegido ya está descargado en otro sector, el panel lo
// dice (102:3473).
import { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { useNavigate } from 'react-router'
import AtribucionDelMapa from '../../../componentes/AtribucionDelMapa'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import CapaDelMapa, { EnElMapa } from '../../../componentes/CapaDelMapa'
import EtiquetaDeLote from '../../../componentes/EtiquetaDeLote'
import MarcadorDeSeguidor from '../../../componentes/MarcadorDeSeguidor'
import { seguidoresDelLote } from '../../../componentes/RebanoEnElMapa'
import RecuadroDeSeleccion from '../../../componentes/RecuadroDeSeleccion'
import SuperficieDelMapa from '../../../componentes/SuperficieDelMapa'
import TarjetaDeSector from '../../../componentes/TarjetaDeSector'
import ZonaBloqueada from '../../../componentes/ZonaBloqueada'
import ZonaDePasto from '../../../componentes/ZonaDePasto'
import datosDeSectores from '../../../datos/sectores.json'
import { aCoordenadas, encuadrar, useProyeccion, vistaActual, volverA, type Coordenadas, type Punto } from '../../../estado/mapa'
import { useSura, type Lote, type ZonasDelLote } from '../../../estado/useSura'
import estilos from './Offline.module.css'

/** Tiempos del prototipo: 0 % → 50 % → 100 % y vuelta a 4.0. */
const TRAMO_DE_DESCARGA_MS = 800
const ESPERA_AL_TERMINAR_MS = 1000
/** Al encuadrar los lotes, el mapa tarda lo mismo que antes al ir al sector (600 ms). */
const DURACION_AL_SECTOR_MS = 600
/** De cada lote se ven algunos animales (uno de cada cinco), como en Figma. */
const UNO_DE_CADA = 5
/** Separación entre el borde de la pantalla o del panel y lo que se encuadra. */
const MARGEN = 16
/** Lo que ocupa la Etiqueta de lote debajo de su rebaño: 8 de separación y 48 de alto. */
const ALTO_DE_ETIQUETA = 56
/** Separación mínima entre dos etiquetas. */
const ENTRE_ETIQUETAS = 4

const TAMANOS = datosDeSectores.tamanos
const TAMANOS_DE_LOTES: Record<string, number> = TAMANOS.lotes
const tamanoDelLote = (id: string) => TAMANOS_DE_LOTES[id] ?? TAMANOS.loteAnadido

const animalesQueSeVen = (lote: Lote) => seguidoresDelLote(lote.id).filter((_, i) => i % UNO_DE_CADA === 0)

const puntosDeLasZonas = (zonas: ZonasDelLote | undefined): Coordenadas[] =>
  zonas ? [...(zonas.potrero?.puntos ?? []), ...zonas.bloqueos.flatMap((b) => b.puntos)] : []

/** Debajo del centro de sus animales: ahí va la Etiqueta de lote. */
function sitioDeLaEtiqueta(animales: Coordenadas[]): Coordenadas {
  const lngs = animales.map((p) => p[0])
  return [(Math.min(...lngs) + Math.max(...lngs)) / 2, Math.min(...animales.map((p) => p[1]))]
}

/** Lo elegido, para saber si ya está descargado: los lotes y, si lo hay, el sitio del recuadro (unos 100 m). */
const claveDeSeleccion = (lotes: string[], otraZona: Coordenadas | null) =>
  [...[...lotes].sort(), ...(otraZona ? [`otra-zona ${otraZona.map((n) => n.toFixed(3)).join(' ')}`] : [])].join(' + ')

/**
 * Si dos etiquetas se pisan (en móviles estrechos, con el mapa más alejado), la de más abajo baja lo
 * justo. Devuelve cuánto baja cada una, en px.
 */
function separarEtiquetas(etiquetas: { id: string; x: number; y: number; ancho: number }[]) {
  const alto = ALTO_DE_ETIQUETA + ENTRE_ETIQUETAS
  const puestas: { x: number; y: number; ancho: number }[] = []
  const bajan: Record<string, number> = {}
  for (const e of [...etiquetas].sort((a, b) => a.y - b.y)) {
    let y = e.y
    let pisa = true
    while (pisa) {
      const otra = puestas.find((p) => Math.abs(p.x - e.x) < (p.ancho + e.ancho) / 2 + ENTRE_ETIQUETAS && Math.abs(p.y - y) < alto - 0.5)
      // Medio píxel de holgura: al bajarla justo debajo, el redondeo no debe volver a contarla encima.
      if (otra) y = otra.y + alto
      pisa = !!otra
    }
    puestas.push({ x: e.x, y, ancho: e.ancho })
    bajan[e.id] = y - e.y
  }
  return bajan
}

const dentro = ([x, y]: Punto, caja: DOMRect | undefined) =>
  !!caja && x >= caja.left && x <= caja.right && y >= caja.top && y <= caja.bottom

export default function DescargarSector() {
  const navegar = useNavigate()
  const lotes = useSura((s) => s.lotes)
  const zonasPorLote = useSura((s) => s.zonasPorLote)
  const sectores = useSura((s) => s.sectores)
  const descargarSector = useSura((s) => s.descargarSector)
  const [elegidos, setElegidos] = useState<string[]>([])
  const [otraZona, setOtraZona] = useState<Coordenadas | null>(null)
  const [nombre, setNombre] = useState('')
  const [progreso, setProgreso] = useState<number | null>(null)
  const nombreFinal = nombre.trim()
  const pantalla = useRef<HTMLDivElement>(null)
  const zonaDelMapa = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const etiquetas = useRef(new Map<string, HTMLButtonElement>())
  const recuadro = useRef<HTMLDivElement>(null)
  // El mapa mide todo el marco del móvil, también lo que tapan el panel y la Barra de pestañas.
  const { alto: altoDelMapa, aPixel } = useProyeccion()

  const tamanoMB = elegidos.reduce((suma, id) => suma + tamanoDelLote(id), 0) + (otraZona ? TAMANOS.otraZona : 0)
  const hayAlgoElegido = elegidos.length > 0 || otraZona !== null
  const seleccion = claveDeSeleccion(elegidos, otraZona)
  const descargando = progreso !== null
  // Se mira mientras se elige: al terminar la descarga, lo elegido pasa a estar descargado.
  const yaDescargado = hayAlgoElegido && !descargando ? sectores.find((s) => s.seleccion === seleccion) : undefined

  // Al entrar, el mapa encuadra todos los lotes (sus animales, sus zonas y sus etiquetas) encima del
  // panel; al salir, vuelve a la vista que tenía.
  useEffect(() => {
    const anterior = vistaActual()
    const caja = pantalla.current?.getBoundingClientRect()
    const arriba = zonaDelMapa.current ? parseFloat(getComputedStyle(zonaDelMapa.current).paddingTop) || 0 : 0
    const panelArriba = panel.current?.getBoundingClientRect().top ?? 0
    const medioAncho = Math.max(0, ...[...etiquetas.current.values()].map((e) => e.offsetWidth / 2))
    const lotesDeAhora = useSura.getState().lotes
    const zonasDeAhora = useSura.getState().zonasPorLote
    const puntos = lotesDeAhora.flatMap((l) => [...animalesQueSeVen(l), ...puntosDeLasZonas(zonasDeAhora[l.id])])
    if (caja) {
      encuadrar(
        puntos,
        {
          arriba: arriba + MARGEN,
          abajo: altoDelMapa - (panelArriba - caja.top) + ALTO_DE_ETIQUETA + MARGEN,
          izquierda: medioAncho + MARGEN,
          derecha: medioAncho + MARGEN,
        },
        DURACION_AL_SECTOR_MS,
      )
    }
    return () => volverA(anterior, DURACION_AL_SECTOR_MS)
  }, [])

  useEffect(() => {
    if (progreso === null) return
    const siguiente =
      progreso < 100
        ? () => setProgreso(progreso + 50)
        : () => {
            descargarSector({ nombre: nombreFinal, tamanoMB, seleccion })
            navegar('/offline', { replace: true })
          }
    const temporizador = setTimeout(siguiente, progreso < 100 ? TRAMO_DE_DESCARGA_MS : ESPERA_AL_TERMINAR_MS)
    return () => clearTimeout(temporizador)
  }, [progreso, descargarSector, navegar, nombreFinal, tamanoMB, seleccion])

  const sitios = lotes.map((lote) => ({ lote, sitio: sitioDeLaEtiqueta(animalesQueSeVen(lote)) }))
  const bajan = separarEtiquetas(
    sitios.map(({ lote, sitio }) => {
      const [x, y] = aPixel(sitio)
      return { id: lote.id, x, y, ancho: etiquetas.current.get(lote.id)?.offsetWidth ?? 0 }
    }),
  )

  const cambiarLote = (id: string) => setElegidos((antes) => (antes.includes(id) ? antes.filter((x) => x !== id) : [...antes, id]))

  // Un toque sin arrastre: en una etiqueta, elige o quita su lote; en el recuadro, lo quita; en
  // cualquier otro sitio, pone ahí el recuadro "Otra zona".
  const tocar = (punto: Punto) => {
    if (descargando) return
    const caja = pantalla.current?.getBoundingClientRect()
    if (!caja) return
    const enPantalla: Punto = [caja.left + punto[0], caja.top + punto[1]]
    for (const [id, etiqueta] of etiquetas.current) {
      if (dentro(enPantalla, etiqueta.getBoundingClientRect())) {
        cambiarLote(id)
        return
      }
    }
    if (otraZona && dentro(enPantalla, recuadro.current?.getBoundingClientRect())) {
      setOtraZona(null)
      return
    }
    setOtraZona(aCoordenadas(punto))
  }

  return (
    <div ref={pantalla} className={estilos.sobreElMapa}>
      <CapaDelMapa>
        {lotes.map((lote) => {
          const zonas = zonasPorLote[lote.id]
          return (
            <div key={lote.id}>
              {zonas?.potrero && <ZonaDePasto puntos={zonas.potrero.puntos} estado={zonas.estado} etiqueta={zonas.potrero.nombre} sinEtiqueta />}
              {zonas?.bloqueos.map((b, i) => (
                <ZonaBloqueada
                  key={i}
                  puntos={b.puntos}
                  forma={b.forma}
                  estado={zonas.estado === 'Activa' ? 'Activa' : 'Borrador'}
                  etiqueta={b.nombre}
                  sinEtiqueta
                />
              ))}
              {animalesQueSeVen(lote).map((centro) => (
                <EnElMapa key={centro.join()} en={centro}>
                  <MarcadorDeSeguidor />
                </EnElMapa>
              ))}
            </div>
          )
        })}
        {otraZona && (
          <EnElMapa en={otraZona}>
            <div ref={recuadro}>
              <RecuadroDeSeleccion etiqueta="Otra zona" />
            </div>
          </EnElMapa>
        )}
        {sitios.map(({ lote, sitio }) => (
          <EnElMapa key={lote.id} en={sitio} ancla="arriba">
            <div className={estilos.etiquetaDeLote} style={{ marginTop: bajan[lote.id] }}>
              <EtiquetaDeLote
                ref={(e) => {
                  if (e) etiquetas.current.set(lote.id, e)
                  else etiquetas.current.delete(lote.id)
                }}
                lote={lote.nombre}
                elegido={elegidos.includes(lote.id)}
                onClick={() => !descargando && cambiarLote(lote.id)}
              />
            </div>
          </EnElMapa>
        ))}
      </CapaDelMapa>
      <SuperficieDelMapa onToque={tocar} />

      <div ref={zonaDelMapa} className={estilos.zonaDelMapa}>
        <div className={estilos.atribucion}>
          <AtribucionDelMapa />
        </div>
      </div>

      <section ref={panel} className={estilos.panel} aria-label="Descargar sector">
        <h1 className={estilos.tituloDelPanel}>Descargar sector</h1>
        {yaDescargado ? (
          <>
            <AvisoEnLinea
              tipo="Éxito"
              titulo={`${yaDescargado.nombre} ya está descargado`}
              detalle={`Disponible sin cobertura, ${yaDescargado.tamanoMB} MB`}
            />
            <Boton anchoCompleto tipo="Secundario" texto="Volver a sectores guardados" onClick={() => navegar('/offline')} />
          </>
        ) : descargando ? (
          <TarjetaDeSector estado="Descargando" nombre={nombreFinal} detalle={`${tamanoMB} MB`} progreso={progreso} />
        ) : (
          <>
            {hayAlgoElegido ? (
              <AvisoEnLinea
                titulo={`Tamaño estimado: ${tamanoMB} MB`}
                detalle="Con sus potreros, zonas bloqueadas y rutas, para verlos sin cobertura."
              />
            ) : (
              <AvisoEnLinea
                titulo="Toca los lotes que quieres llevarte"
                detalle="Se guardan con sus zonas. También puedes tocar otra parte del mapa."
              />
            )}
            <CampoDeTexto
              etiqueta="Nombre del sector"
              pista="Ej.: Sector Alta Montaña"
              valor={nombre}
              onCambiar={setNombre}
              autoComplete="off"
            />
            <div className={estilos.botones}>
              <Boton
                anchoCompleto
                texto="Descargar"
                icono={<Download size={24} strokeWidth={2} />}
                estado={hayAlgoElegido && nombreFinal ? 'Por defecto' : 'Desactivado'}
                onClick={() => setProgreso(0)}
              />
              <Boton anchoCompleto tipo="Texto" texto="Cancelar" onClick={() => navegar('/offline')} />
            </div>
          </>
        )}
      </section>
    </div>
  )
}
