// 2.1 Alertas: sin alertas activas - SCRUM-89
// Figma (página App, fila "Flujo 2 - Alerta de fuga"), un solo frame que cambia según el estado:
//   2.1 Alertas: sin alertas activas (101:2431)
//   2.1 Alertas: sin alertas activas, con el arete #405 encontrado (101:2211)
// La pestaña Alertas muestra esta pantalla cuando no hay ninguna alerta abierta: "Todo en orden" y
// las resueltas (el Arete #405 la primera, si se ha encontrado).
import TarjetaDeAlerta from '../../../componentes/TarjetaDeAlerta'
import { useSura } from '../../../estado/useSura'
import estilos from '../aviso-de-fuga/Alertas.module.css'

export default function SinAlertasActivas() {
  const alertaResuelta = useSura((s) => s.alertaResuelta)
  const [fuga, anterior] = useSura((s) => s.alertas)

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <h1 className={estilos.titulo}>Alertas</h1>
        <div className={estilos.sinAlertas}>
          <img className={estilos.ilustracion} src="/ilustraciones/sin-alertas.svg" width={360} height={240} alt="" />
          <p className={estilos.mensaje}>Todo en orden: sin fugas ni desconexiones activas</p>
        </div>
        <section className={estilos.grupo}>
          <h2 className={estilos.tituloDeGrupo}>Resueltas</h2>
          {alertaResuelta && (
            <TarjetaDeAlerta
              estado="Resuelta"
              titulo={fuga.tituloResuelta ?? fuga.titulo}
              detalle={`${fuga.animal}, encontrado hoy a las ${fuga.horaResuelta}`}
            />
          )}
          <TarjetaDeAlerta estado="Resuelta" titulo={anterior.titulo} detalle={`${anterior.animal}, resuelta ${anterior.resuelta}`} />
        </section>
      </div>
    </div>
  )
}
