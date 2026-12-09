// Indicador Zero Shock - Figma: página Components, nodo 34:180.
// Los dos estímulos del collar, vibración y sonido, sin descargas eléctricas.
import { Vibrate, Volume1 } from 'lucide-react'
import estilos from './Indicadores.module.css'

export default function IndicadorZeroShock({ activo = true }: { activo?: boolean }) {
  return (
    <span className={`${estilos.indicador} ${activo ? estilos.correcto : estilos.neutro}`}>
      <Vibrate aria-hidden="true" />
      <Volume1 aria-hidden="true" />
      {activo ? 'Zero Shock activo' : 'Zero Shock inactivo'}
    </span>
  )
}
