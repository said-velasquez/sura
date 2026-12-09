// 3.3b Añadir lote 2 de 2 - Collares encontrados - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3b Añadir lote 2 de 2 - Collares encontrados (487:5025)
// Con el tercer collar añadido en 3.3c (Lote/collarExtra en Figma) sale L-03 Collar 6F30 y el botón
// pasa a "Vincular 3 collares". "Vincular" crea el lote y vuelve a Rebaño.
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import { FilaDeBotones } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'
import PantallaDeCollares from '../cuenta-y-alta/PantallaDeCollares'

/** Collares del lote nuevo: los encontrados por Bluetooth y, si se ha añadido, el del número de serie. */
export function useCollaresDelLote() {
  const { collares, collarPorNumeroDeSerie } = useSura((s) => s.loteNuevo)
  const extra = useSura((s) => s.loteCollarExtra)
  return extra ? [...collares, collarPorNumeroDeSerie] : collares
}

export default function CollaresEncontradosLote() {
  const navegar = useNavigate()
  const collares = useCollaresDelLote()
  const crearLote = useSura((s) => s.crearLote)

  return (
    <PantallaDeCollares
      paso={{ paso: 2, total: 2 }}
      numeroDeSerie="/rebano/nuevo-lote/numero-de-serie"
      estado={`${collares.length} COLLARES ENCONTRADOS`}
      collares={collares}
      buscando={false}
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/rebano/nuevo-lote')} />
          <Boton
            texto={`Vincular ${collares.length} collares`}
            onClick={() => {
              crearLote()
              navegar('/rebano')
            }}
          />
        </FilaDeBotones>
      }
    />
  )
}
