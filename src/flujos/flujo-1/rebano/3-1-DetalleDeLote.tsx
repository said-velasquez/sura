// 3.1 Detalle de lote y collares - SCRUM-122
// Figma (página App, fila "Flujo 1 - Consultar mis lotes y los collares de sus líderes"):
//   3.1 Detalle de lote y collares (102:2258)
// Los líderes del lote con sus aretes vinculados, batería, señal y Zero Shock. "Ver en mapa" elige
// este lote en el mapa y lo abre con Solo líderes encendido; "Volver" vuelve a la lista.
// Cada lote tiene sus líderes (SCRUM-220), identificados por lote y nombre. Los aretes se reparten
// entre ellos según los animales del lote; el collar recién añadido sale "Vinculando sus aretes".
// En los lotes añadidos el resumen no cuenta aretes, como en Figma (549:7379).
// "Ver en mapa" centra el mapa en el rebaño (SCRUM-213).
import { Navigate, useNavigate, useParams } from 'react-router'
import Boton from '../../../componentes/Boton'
import { rebanoCompleto } from '../../../componentes/RebanoEnElMapa'
import TarjetaDeLider from '../../../componentes/TarjetaDeLider'
import type { NivelDeSenal } from '../../../componentes/IndicadorDeSenal'
import { centroDe, irA } from '../../../estado/mapa'
import { lideresDelLote, useSura } from '../../../estado/useSura'
import estilos from './Rebano.module.css'

export default function DetalleDeLote() {
  const navegar = useNavigate()
  const { loteId } = useParams()
  const lote = useSura((s) => s.lotes.find((l) => l.id === loteId))
  const todos = useSura((s) => s.lideres)
  const setLoteActivo = useSura((s) => s.setLoteActivo)
  if (!lote) return <Navigate to="/rebano" replace />

  const lideres = lideresDelLote(lote, todos)
  const aretes = lideres.reduce((total, l) => total + l.aretes, 0)

  return (
    <div className={estilos.pantalla}>
      <div className={`${estilos.contenido} ${estilos.repartido}`}>
        <div className={estilos.detalle}>
          <div className={estilos.cabecera}>
            <h1 className={estilos.titulo}>{lote.nombre}</h1>
            <p className={estilos.resumen}>
              {lote.animales} animales, {lote.lideres} líderes con collar
              {lideres.length > 0 && !lote.anadido && ` y ${aretes} aretes vinculados`}
            </p>
          </div>
          {lideres.length > 0 && (
            <section className={estilos.lista}>
              <h2 className={estilos.tituloDeGrupo}>Líderes con collar</h2>
              {lideres.map((l) => (
                <TarjetaDeLider
                  key={`${l.lote}-${l.id}`}
                  nombre={l.id}
                  aretes={l.aretes}
                  bateria={l.bateria}
                  senal={l.senal as NivelDeSenal}
                  zeroShock={l.zeroShock}
                  vinculando={l.vinculando}
                />
              ))}
            </section>
          )}
        </div>
        <div className={estilos.botones}>
          <Boton
            texto="Ver en mapa"
            anchoCompleto
            onClick={() => {
              setLoteActivo(lote.id)
              irA(centroDe(rebanoCompleto(lote.lideres)))
              navegar('/mapa/solo-lideres')
            }}
          />
          <Boton tipo="Secundario" texto="Volver" anchoCompleto onClick={() => navegar('/rebano')} />
        </div>
      </div>
    </div>
  )
}
