// Indicador de batería - Figma: página Components, nodo 34:134.
// Batería del collar. Alta en verde, Media en texto principal y Baja (menos del 20 %) en tierra,
// para avisar sin alarmar.
import { BatteryLow, BatteryMedium } from 'lucide-react'
import estilos from './Indicadores.module.css'

export type NivelDeBateria = 'Alta' | 'Media' | 'Baja'

/** Alta desde el 70 % (L-01 86 % y L-02 72 % en Figma), Baja por debajo del 20 %. */
export const nivelDeBateria = (porcentaje: number): NivelDeBateria =>
  porcentaje >= 70 ? 'Alta' : porcentaje >= 20 ? 'Media' : 'Baja'

const clase: Record<NivelDeBateria, string> = { Alta: estilos.correcto, Media: estilos.normal, Baja: estilos.aviso }

export default function IndicadorDeBateria({ porcentaje }: { porcentaje: number }) {
  const nivel = nivelDeBateria(porcentaje)
  const Icono = nivel === 'Baja' ? BatteryLow : BatteryMedium
  return (
    <span className={`${estilos.indicador} ${clase[nivel]}`} aria-label={`Batería ${porcentaje} %`}>
      <Icono aria-hidden="true" />
      {porcentaje} %
    </span>
  )
}
