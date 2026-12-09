// Selector de lote desplegado - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   Selector de lote desplegado (100:140)
// Se abre al tocar el chip del lote, justo debajo. Elegir un lote lo pone en el mapa (y en Rebaño);
// tocar fuera lo cierra sin cambios.
import { useNavigate } from 'react-router'
import SelectorDeLoteDesplegado from '../../../componentes/SelectorDeLote'
import { useSura } from '../../../estado/useSura'
import MapaInicio from './1-0-MapaInicio'
import estilos from './SelectorDeLote.module.css'

export default function SelectorDeLote({ soloLideres = false }: { soloLideres?: boolean }) {
  const navegar = useNavigate()
  const lotes = useSura((s) => s.lotes)
  const loteActivoId = useSura((s) => s.loteActivoId)
  const setLoteActivo = useSura((s) => s.setLoteActivo)
  const cerrar = () => navegar(soloLideres ? '/mapa/solo-lideres' : '/mapa', { replace: true })

  return (
    <MapaInicio soloLideres={soloLideres}>
      <button type="button" className={estilos.fuera} aria-label="Cerrar el selector" onClick={cerrar} />
      <div className={estilos.posicion}>
        <SelectorDeLoteDesplegado
          lotes={lotes}
          loteActivoId={loteActivoId}
          onElegir={(id) => {
            setLoteActivo(id)
            cerrar()
          }}
        />
      </div>
    </MapaInicio>
  )
}
