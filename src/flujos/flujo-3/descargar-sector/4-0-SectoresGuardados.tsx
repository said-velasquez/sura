// 4.0 Offline - Sectores guardados - SCRUM-124
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), un solo frame que cambia según el estado:
//   4.0 Offline - Sectores guardados (102:2501)
//   4.0 Offline con el sector descargado (102:3164) - SCRUM-124
//   4.0 Offline sin el sector eliminado (102:3288) - SCRUM-125
//   4.0 Offline - solo Sector Alta Montaña (102:3372) - SCRUM-125
// La papelera de cada Tarjeta de sector abre 4.0.1 encima de esta pantalla.
// SCRUM-218: cada descarga de 4.1 añade un sector con su nombre y lo que suman sus lotes y su recuadro.
import type { ReactNode } from 'react'
import { Download } from 'lucide-react'
import { useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import TarjetaDeSector from '../../../componentes/TarjetaDeSector'
import { useSura, type Sector } from '../../../estado/useSura'
import estilos from './Offline.module.css'

export const detalleDelSector = (sector: Sector) =>
  sector.guardado ? `${sector.tamanoMB} MB, ${sector.guardado}` : `${sector.tamanoMB} MB`

export default function SectoresGuardados({ children }: { children?: ReactNode }) {
  const navegar = useNavigate()
  const sectores = useSura((s) => s.sectores)
  const ultimaSincronizacion = useSura((s) => s.ultimaSincronizacion)
  const sectorDescargado = useSura((s) => s.sectores.find((x) => x.id === s.sectorDescargado))
  const guardados = sectores.filter((s) => s.estado === 'Descargado')

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <div className={estilos.sectores}>
          <h1 className={estilos.titulo}>Offline</h1>
          {sectorDescargado && (
            <AvisoEnLinea
              tipo="Éxito"
              titulo={`${sectorDescargado.nombre} descargado`}
              detalle={`Disponible sin cobertura, ${sectorDescargado.tamanoMB} MB`}
            />
          )}
          <AvisoEnLinea
            titulo={`Última sincronización ${ultimaSincronizacion}`}
            detalle="Los collares tienen las zonas al día"
          />
          {guardados.length > 0 ? (
            <section className={estilos.grupo}>
              <h2 className={estilos.tituloDeGrupo}>Sectores guardados</h2>
              {guardados.map((sector) => (
                <TarjetaDeSector
                  key={sector.id}
                  estado="Descargado"
                  nombre={sector.nombre}
                  detalle={detalleDelSector(sector)}
                  onEliminar={() => navegar(`/offline/eliminar/${sector.id}`)}
                />
              ))}
            </section>
          ) : (
            <div className={estilos.sinSectores}>
              <img className={estilos.ilustracion} src="/ilustraciones/sin-sectores.svg" width={360} height={240} alt="" />
              <p className={estilos.mensaje}>Todavía no tienes sectores guardados</p>
              <p className={estilos.ayuda}>
                Descarga un sector antes de salir y verás tu finca aunque te quedes sin señal.
              </p>
            </div>
          )}
        </div>
        <Boton
          anchoCompleto
          texto="Descargar sector"
          icono={<Download size={24} strokeWidth={2} />}
          onClick={() => navegar('/offline/descargar')}
        />
      </div>
      {children}
    </div>
  )
}
