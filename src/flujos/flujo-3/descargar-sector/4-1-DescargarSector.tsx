// 4.1 Descargar sector - SCRUM-124
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), un solo frame que cambia según el estado:
//   4.1 Descargar sector - elegir zona (102:2599)
//   4.1 Descargar sector - zona elegida (102:2680)
//   4.1 Descargar sector - escribiendo el nombre (102:2767)
//   4.1 Descargar sector - listo para descargar (102:2855)
//   4.1 Descargar sector - progreso 0 % (102:2942)
//   4.1 Descargar sector - progreso 50 % (102:3021)
//   4.1 Descargar sector - progreso 100 % (102:3090)
//   4.1 Descargar sector - sector ya descargado (102:3473)
// Tocar (o arrastrar sobre) el mapa elige la zona y volver a tocarlo la quita. Descargar se activa con
// la zona elegida y un nombre. El progreso pasa de 0 a 50 % y a 100 % como en Figma (0,8 s cada
// tramo) y, 1 s después, vuelve a 4.0 con el sector descargado.
// SCRUM-213: al entrar, el mapa se aleja hasta la vista del sector y, al salir, vuelve a la vista que
// tenía. El Recuadro de selección está en coordenadas del terreno.
import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { useNavigate } from 'react-router'
import AtribucionDelMapa from '../../../componentes/AtribucionDelMapa'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import CapaDelMapa, { EnElMapa } from '../../../componentes/CapaDelMapa'
import RecuadroDeSeleccion from '../../../componentes/RecuadroDeSeleccion'
import TarjetaDeSector from '../../../componentes/TarjetaDeSector'
import posiciones from '../../../datos/posiciones.json'
import { irA, vistaActual, volverA, VISTA_DEL_SECTOR, type Coordenadas } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import estilos from './Offline.module.css'

/** Tiempos del prototipo: 0 % → 50 % → 100 % y vuelta a 4.0. */
const TRAMO_DE_DESCARGA_MS = 800
const ESPERA_AL_TERMINAR_MS = 1000
/** Al alejarse hasta el sector, el mapa tarda lo mismo que antes (600 ms). */
const DURACION_AL_SECTOR_MS = 600
const RECUADRO = posiciones.sector.recuadro as Coordenadas

export default function DescargarSector() {
  const navegar = useNavigate()
  const sector = useSura((s) => s.sectores.find((x) => x.id === s.sectorParaDescargar)!)
  const descargarSector = useSura((s) => s.descargarSector)
  // Se mira al entrar: al terminar la descarga el sector ya está descargado y no debe cambiar la pantalla.
  const [yaDescargado] = useState(sector.estado === 'Descargado')
  const [zonaElegida, setZonaElegida] = useState(false)
  const [nombre, setNombre] = useState('')
  const [progreso, setProgreso] = useState<number | null>(null)
  const nombreFinal = nombre.trim()

  // El mapa se aleja para ver la zona alta mientras se está en 4.1 y luego vuelve donde estaba.
  useEffect(() => {
    const anterior = vistaActual()
    irA(VISTA_DEL_SECTOR.centro, { zoom: VISTA_DEL_SECTOR.zoom, duracion: DURACION_AL_SECTOR_MS })
    return () => volverA(anterior, DURACION_AL_SECTOR_MS)
  }, [])

  useEffect(() => {
    if (progreso === null) return
    const siguiente =
      progreso < 100
        ? () => setProgreso(progreso + 50)
        : () => {
            descargarSector(sector.id, nombreFinal)
            navegar('/offline', { replace: true })
          }
    const temporizador = setTimeout(siguiente, progreso < 100 ? TRAMO_DE_DESCARGA_MS : ESPERA_AL_TERMINAR_MS)
    return () => clearTimeout(temporizador)
  }, [progreso, descargarSector, navegar, sector.id, nombreFinal])

  const etiqueta = yaDescargado
    ? `${sector.nombre}, descargado`
    : `${progreso !== null || nombreFinal ? nombreFinal : 'Zona elegida'}, ${sector.tamanoMB} MB`
  const descargando = progreso !== null

  return (
    <div className={estilos.sobreElMapa}>
      <CapaDelMapa>
        {(zonaElegida || yaDescargado) && (
          <EnElMapa en={RECUADRO}>
            <RecuadroDeSeleccion etiqueta={etiqueta} />
          </EnElMapa>
        )}
      </CapaDelMapa>

      <div className={estilos.zonaDelMapa}>
        {yaDescargado || descargando ? (
          <div className={estilos.areaDelMapa} />
        ) : (
          <button
            type="button"
            className={estilos.areaDelMapa}
            aria-label={zonaElegida ? 'Quitar la zona elegida' : 'Elegir la zona en el mapa'}
            onClick={() => setZonaElegida(!zonaElegida)}
            onPointerMove={(e) => {
              if (e.buttons === 1 && !zonaElegida) setZonaElegida(true)
            }}
          />
        )}
        <div className={estilos.atribucion}>
          <AtribucionDelMapa />
        </div>
      </div>

      <section className={estilos.panel} aria-label="Descargar sector">
        <h1 className={estilos.tituloDelPanel}>Descargar sector</h1>
        {yaDescargado ? (
          <>
            <AvisoEnLinea
              tipo="Éxito"
              titulo={`${sector.nombre} ya está descargado`}
              detalle={`Disponible sin cobertura, ${sector.tamanoMB} MB`}
            />
            <Boton anchoCompleto tipo="Secundario" texto="Volver a sectores guardados" onClick={() => navegar('/offline')} />
          </>
        ) : descargando ? (
          <TarjetaDeSector estado="Descargando" nombre={nombreFinal} detalle={`${sector.tamanoMB} MB`} progreso={progreso} />
        ) : (
          <>
            {zonaElegida ? (
              <AvisoEnLinea
                titulo={`Tamaño estimado: ${sector.tamanoMB} MB`}
                detalle="Al pulsar Descargar verás el progreso y un aviso cuando termine."
              />
            ) : (
              <AvisoEnLinea
                titulo="Toca el mapa para elegir la zona"
                detalle="Marca la parte de la finca que quieres ver sin cobertura."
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
                estado={zonaElegida && nombreFinal ? 'Por defecto' : 'Desactivado'}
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
