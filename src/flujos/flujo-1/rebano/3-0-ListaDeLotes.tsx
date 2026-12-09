// 3.0 Rebaño - Lista de lotes - SCRUM-122
// Figma (página App, fila "Flujo 1 - Consultar mis lotes y los collares de sus líderes"):
//   3.0 Rebaño - Lista de lotes (102:2169)
// Cada Tarjeta de lote abre su detalle (3.1). La marcada es la del lote que se ve en el mapa.
// SCRUM-202: botón "Añadir lote" debajo de las tarjetas, que abre 3.2. Al vincular los collares,
// Novillas aparece en la lista y el resumen pasa a "4 lotes, 233 animales" (Lote/resumen en Figma).
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import TarjetaDeLote from '../../../componentes/TarjetaDeLote'
import { useSura } from '../../../estado/useSura'
import estilos from './Rebano.module.css'

export default function ListaDeLotes() {
  const navegar = useNavigate()
  const lotes = useSura((s) => s.lotes)
  const loteActivoId = useSura((s) => s.loteActivoId)
  const setLoteCollarExtra = useSura((s) => s.setLoteCollarExtra)
  const animales = lotes.reduce((total, lote) => total + lote.animales, 0)

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <div className={estilos.cabecera}>
          <h1 className={estilos.titulo}>Rebaño</h1>
          <p className={estilos.resumen}>
            {lotes.length} lotes, {animales} animales
          </p>
        </div>
        <div className={estilos.lista}>
          {lotes.map((lote) => (
            <TarjetaDeLote
              key={lote.id}
              nombre={lote.nombre}
              animales={lote.animales}
              lideres={lote.lideres}
              seleccionado={lote.id === loteActivoId}
              onClick={() => navegar(`/rebano/${lote.id}`)}
            />
          ))}
          <Boton
            tipo="Secundario"
            texto="Añadir lote"
            icono={<Plus />}
            anchoCompleto
            onClick={() => {
              setLoteCollarExtra(false)
              navegar('/rebano/nuevo-lote')
            }}
          />
          <p className={estilos.nota}>El lote marcado es el que ves ahora en el mapa.</p>
        </div>
      </div>
    </div>
  )
}
