// Hoja del líder - Figma (página App): Hoja: Líder L-01 (560:7902), L-02 (560:7990) y L-03 (560:8076).
// SCRUM-223: al tocar una vaca líder en 1.0, 1.1 o 1.5 sube esta hoja con "Líder del Lote Producción",
// la Tarjeta de líder con los datos reales de ese líder (los mismos que 3.1, en cualquier lote) y los
// botones "Ver lote" (abre 3.1 de ese lote) y "Cerrar". También se cierra tocando fuera o con Escape.
import { useNavigate } from 'react-router'
import SobreLaPantalla from '../app/SobreLaPantalla'
import { lideresDelLote, useSura } from '../estado/useSura'
import { delLote } from '../flujos/flujo-1/zonas/usarZona'
import Boton from './Boton'
import HojaInferior from './HojaInferior'
import type { NivelDeSenal } from './IndicadorDeSenal'
import TarjetaDeLider from './TarjetaDeLider'
import estilos from './HojaDeLider.module.css'

type Props = {
  loteId: string
  /** Nombre del líder tocado ("L-02"). */
  nombre: string
  onCerrar: () => void
}

export default function HojaDeLider({ loteId, nombre, onCerrar }: Props) {
  const navegar = useNavigate()
  const lote = useSura((s) => s.lotes.find((l) => l.id === loteId))
  const todos = useSura((s) => s.lideres)
  const lider = lote && lideresDelLote(lote, todos).find((l) => l.id === nombre)
  if (!lote || !lider) return null

  return (
    <SobreLaPantalla>
      <HojaInferior titulo={`Líder ${delLote(lote.nombre)}`} subtitulo="El resto del rebaño le sigue con su arete." compacta onCerrar={onCerrar}>
        <TarjetaDeLider
          nombre={lider.id}
          aretes={lider.aretes}
          bateria={lider.bateria}
          senal={lider.senal as NivelDeSenal}
          zeroShock={lider.zeroShock}
          vinculando={lider.vinculando}
        />
        <div className={estilos.botones}>
          <Boton texto="Ver lote" anchoCompleto onClick={() => navegar(`/rebano/${lote.id}`)} />
          <Boton tipo="Texto" texto="Cerrar" anchoCompleto onClick={onCerrar} />
        </div>
      </HojaInferior>
    </SobreLaPantalla>
  )
}
