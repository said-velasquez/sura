// 0.5b Alta 3 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5b Alta 3 de 3 - Collares encontrados (420:4292)
// Los tres collares encontrados y, si se ha añadido por número de serie en 0.5c, el cuarto (L-04,
// variable Alta/collarExtra). "Vincular n collares" pasa a 0.6 Todo listo.
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import { FilaDeBotones } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'
import PantallaDeCollares from './PantallaDeCollares'

/** Collares del alta: los encontrados por Bluetooth y, si se ha añadido, el del número de serie. */
export function useCollaresDelAlta() {
  const { collares, collarPorNumeroDeSerie } = useSura((s) => s.collaresAlta)
  const extra = useSura((s) => s.altaCollarExtra)
  return extra ? [...collares, collarPorNumeroDeSerie] : collares
}

export default function CollaresEncontrados() {
  const navegar = useNavigate()
  const collares = useCollaresDelAlta()

  return (
    <PantallaDeCollares
      estado={`${collares.length} COLLARES ENCONTRADOS`}
      collares={collares}
      buscando={false}
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/alta/lote')} />
          <Boton texto={`Vincular ${collares.length} collares`} onClick={() => navegar('/todo-listo')} />
        </FilaDeBotones>
      }
    />
  )
}
