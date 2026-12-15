// Tarjeta de líder - Figma: página Components, nodo 34:202.
// Fila de 3.1: cada líder con collar, sus aretes vinculados, batería, señal y Zero Shock.
// Un collar recién añadido por número de serie dice "Vinculando sus aretes" (SCRUM-220).
import IndicadorDeBateria from './IndicadorDeBateria'
import IndicadorDeSenal, { type NivelDeSenal } from './IndicadorDeSenal'
import IndicadorZeroShock from './IndicadorZeroShock'
import MarcadorDeLider from './MarcadorDeLider'
import estilos from './TarjetaDeLider.module.css'

type Props = {
  nombre: string
  aretes: number
  bateria: number
  senal: NivelDeSenal
  zeroShock: boolean
  vinculando?: boolean
}

export default function TarjetaDeLider({ nombre, aretes, bateria, senal, zeroShock, vinculando = false }: Props) {
  return (
    <article className={estilos.tarjeta} aria-label={`Líder ${nombre}`}>
      <div className={estilos.cabecera}>
        <MarcadorDeLider nombre={nombre} conNombre={false} />
        <div className={estilos.textos}>
          <h3 className={estilos.nombre}>{nombre}</h3>
          <p className={estilos.aretes}>{vinculando ? 'Vinculando sus aretes' : `${aretes} aretes vinculados`}</p>
        </div>
      </div>
      <div className={estilos.indicadores}>
        <IndicadorDeBateria porcentaje={bateria} />
        <IndicadorDeSenal nivel={senal} />
        <IndicadorZeroShock activo={zeroShock} />
      </div>
    </article>
  )
}
