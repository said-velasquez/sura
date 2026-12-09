// 3.2 Añadir lote 1 de 2 - Nombre y animales - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.2 Añadir lote 1 de 2 - Nombre y animales (487:4963)
// Repite el paso 2 del alta (0.4) para un lote más. "Siguiente" pasa a 3.3 y "Cancelar" vuelve a
// Rebaño sin crear nada.
import { useState } from 'react'
import { useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import Contador from '../../../componentes/Contador'
import PantallaDeFormulario, { FilaDeBotones, Paso } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'

export default function NuevoLote() {
  const navegar = useNavigate()
  const loteEnCreacion = useSura((s) => s.loteEnCreacion)
  const setLoteEnCreacion = useSura((s) => s.setLoteEnCreacion)
  const [nombre, setNombre] = useState(loteEnCreacion.nombre)
  const [animales, setAnimales] = useState(loteEnCreacion.animales)

  return (
    <PantallaDeFormulario
      cabecera={<Paso paso={1} total={2} />}
      titulo="Nuevo lote"
      texto="Ponle un nombre y di cuántos animales tiene. Después vinculas los collares de sus líderes."
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Cancelar" onClick={() => navegar('/rebano')} />
          <Boton
            texto="Siguiente"
            estado={nombre.trim() ? 'Por defecto' : 'Desactivado'}
            onClick={() => {
              setLoteEnCreacion({ nombre: nombre.trim(), animales })
              navegar('/rebano/nuevo-lote/collares')
            }}
          />
        </FilaDeBotones>
      }
    >
      <CampoDeTexto etiqueta="Nombre del lote" valor={nombre} onCambiar={setNombre} />
      <Contador etiqueta="Número de animales" valor={animales} onCambiar={setAnimales} />
      <AvisoEnLinea titulo="Solo ganado vacuno" detalle="Sura está pensado para vacas. No guía ovejas ni cabras." />
    </PantallaDeFormulario>
  )
}
