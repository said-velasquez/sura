// 2.2 Alertas: alerta activa - SCRUM-88
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   2.2 Alertas: alerta activa (101:1989)
// La pestaña Alertas muestra esta pantalla mientras hay una alerta abierta: la activa con
// "Ver dónde buscarlo" (abre 1.5) y debajo las resueltas.
import { useNavigate } from 'react-router'
import TarjetaDeAlerta from '../../../componentes/TarjetaDeAlerta'
import { useSura } from '../../../estado/useSura'
import { useAlertaDeFuga } from './1-0-1-AlertaDeFuga'
import estilos from './Alertas.module.css'

export default function AlertaActiva() {
  const navegar = useNavigate()
  const { alerta, lote } = useAlertaDeFuga()
  const anterior = useSura((s) => s.alertas[1])

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <h1 className={estilos.titulo}>Alertas</h1>
        <section className={estilos.grupo}>
          <h2 className={estilos.tituloDeGrupo}>Activas</h2>
          <TarjetaDeAlerta
            estado="Activa"
            titulo={alerta.titulo}
            detalle={`${alerta.animal}, ${lote}, hoy a las ${alerta.horaPerdida}`}
            onVerDondeBuscarlo={() => navegar('/mapa/pin', { state: { desde: '/alertas' } })}
          />
        </section>
        <section className={estilos.grupo}>
          <h2 className={estilos.tituloDeGrupo}>Resueltas</h2>
          <TarjetaDeAlerta estado="Resuelta" titulo={anterior.titulo} detalle={`${anterior.animal}, resuelta ${anterior.resuelta}`} />
        </section>
      </div>
    </div>
  )
}
