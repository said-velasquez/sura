// 0.7 Cuenta - SCRUM-167 (corrección SCRUM-219)
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.7 Cuenta - Tus datos y cerrar sesión (549:7667)
// Se abre con el botón Cuenta del mapa (el de la persona, debajo de "?"). Sin Barra de pestañas.
// Enseña el nombre y el correo con los que se creó la cuenta (0.2) o se entró (0.1), y la finca del
// alta (0.3). "Avisos de fuga" solo informa. "Volver a verlo" abre el recorrido y "Volver al mapa"
// vuelve a 1.0. "Cerrar sesión" lleva a 0.1 Entrar y el botón atrás del navegador ya no vuelve
// dentro: se descarta lo que se estaba dibujando, pero se conservan lotes, zonas y sectores.
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import FilaDeDatos from '../../../componentes/FilaDeDatos'
import { useSura } from '../../../estado/useSura'
import estilos from './0-7-Cuenta.module.css'

export default function Cuenta() {
  const navegar = useNavigate()
  const cuenta = useSura((s) => s.cuenta)
  const finca = useSura((s) => s.nombreDeFinca)
  const cerrarSesion = useSura((s) => s.cerrarSesion)

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <div className={estilos.detalle}>
          <div className={estilos.cabecera}>
            <h1 className={estilos.titulo}>Tu cuenta</h1>
            <p className={estilos.texto}>Tus datos, tu finca y los avisos de Sura.</p>
          </div>
          <section className={estilos.grupo} aria-labelledby="cuenta-perfil">
            <h2 id="cuenta-perfil" className={estilos.sobrelinea}>
              Perfil
            </h2>
            <div className={estilos.tarjeta}>
              <FilaDeDatos etiqueta="Nombre" valor={cuenta.nombre} />
              <FilaDeDatos etiqueta="Correo" valor={cuenta.correo} />
            </div>
          </section>
          <section className={estilos.grupo} aria-labelledby="cuenta-finca">
            <h2 id="cuenta-finca" className={estilos.sobrelinea}>
              Finca
            </h2>
            <div className={estilos.tarjeta}>
              <FilaDeDatos etiqueta="Nombre de la finca" valor={finca} />
            </div>
          </section>
          <section className={estilos.grupo} aria-labelledby="cuenta-ajustes">
            <h2 id="cuenta-ajustes" className={estilos.sobrelinea}>
              Ajustes
            </h2>
            <div className={estilos.tarjeta}>
              <FilaDeDatos etiqueta="Avisos de fuga" valor="Con sonido y vibración" />
              <FilaDeDatos etiqueta="Recorrido por la app" valor="Volver a verlo" onClick={() => navegar('/recorrido/1')} />
            </div>
          </section>
        </div>
        <div className={estilos.botones}>
          <Boton anchoCompleto texto="Volver al mapa" onClick={() => navegar('/mapa', { replace: true })} />
          <Boton
            anchoCompleto
            tipo="Secundario"
            texto="Cerrar sesión"
            onClick={() => {
              cerrarSesion()
              navegar('/entrar', { replace: true })
            }}
          />
        </div>
      </div>
    </div>
  )
}
