// 0.6 Todo listo - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.6 Todo listo - Listo para mover tu lote (102:2110)
// Resumen del alta. "Empezar el recorrido" abre el paso 1 del recorrido y "Ahora no" va al mapa.
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import Logo from '../../../componentes/Logo'
import PantallaDeFormulario from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'
import { useCollaresDelAlta } from './0-5b-CollaresEncontrados'
import estilos from './0-6-TodoListo.module.css'

export default function TodoListo() {
  const navegar = useNavigate()
  const nombreDeFinca = useSura((s) => s.nombreDeFinca)
  const primerLote = useSura((s) => s.primerLote)
  const lideres = useCollaresDelAlta().length

  const filas = [
    { etiqueta: 'Finca', valor: nombreDeFinca },
    { etiqueta: 'Lote', valor: `${primerLote.nombre} - ${primerLote.animales} animales` },
    { etiqueta: 'Líderes con collar', valor: String(lideres) },
  ]

  return (
    <PantallaDeFormulario
      cabecera={<Logo />}
      titulo="Todo listo para mover tu lote"
      texto={'Tú decides cuándo mover cada lote. Te enseñamos en el mapa los botones para hacerlo; puedes volver a verlo con el botón "?".'}
      repartido
      acciones={
        <>
          <Boton anchoCompleto texto="Empezar el recorrido" onClick={() => navegar('/recorrido/1')} />
          <Boton anchoCompleto tipo="Texto" texto="Ahora no" onClick={() => navegar('/mapa')} />
        </>
      }
    >
      <dl className={estilos.resumen}>
        {filas.map((f) => (
          <div key={f.etiqueta} className={estilos.fila}>
            <dt className={estilos.etiqueta}>{f.etiqueta}</dt>
            <dd className={estilos.valor}>{f.valor}</dd>
          </div>
        ))}
      </dl>
    </PantallaDeFormulario>
  )
}
