// Indicador de señal - Figma: página Components, nodo 34:158.
// Señal del collar con el móvil: Buena (verde), Media (tierra) o Sin señal (neutro).
import { CloudOff, Signal } from 'lucide-react'
import estilos from './Indicadores.module.css'

export type NivelDeSenal = 'Buena' | 'Media' | 'Sin señal'

const texto: Record<NivelDeSenal, string> = { Buena: 'Señal buena', Media: 'Señal media', 'Sin señal': 'Sin señal' }
const clase: Record<NivelDeSenal, string> = { Buena: estilos.correcto, Media: estilos.aviso, 'Sin señal': estilos.neutro }

export default function IndicadorDeSenal({ nivel }: { nivel: NivelDeSenal }) {
  const Icono = nivel === 'Sin señal' ? CloudOff : Signal
  return (
    <span className={`${estilos.indicador} ${clase[nivel]}`}>
      <Icono aria-hidden="true" />
      {texto[nivel]}
    </span>
  )
}
