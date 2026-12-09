// 0.4 Alta 2 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.4 Alta 2 de 3 - Tu primer lote (420:4166)
// Nombre del lote y número de animales. "Atrás" vuelve a 0.3 (con la finca marcada) y
// "Siguiente" pasa a 0.5.
import { useState } from 'react'
import { useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import Contador from '../../../componentes/Contador'
import PantallaDeFormulario, { FilaDeBotones, Paso } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'

export default function AltaPrimerLote() {
  const navegar = useNavigate()
  const primerLote = useSura((s) => s.primerLote)
  const setPrimerLote = useSura((s) => s.setPrimerLote)
  const [nombre, setNombre] = useState(primerLote.nombre)
  const [animales, setAnimales] = useState(primerLote.animales)

  return (
    <PantallaDeFormulario
      cabecera={<Paso paso={2} />}
      titulo="Tu primer lote"
      texto="Un lote es el grupo de animales que mueves junto. Los demás lotes los añades después desde Rebaño."
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/alta/finca')} />
          <Boton
            texto="Siguiente"
            estado={nombre.trim() ? 'Por defecto' : 'Desactivado'}
            onClick={() => {
              setPrimerLote({ nombre: nombre.trim(), animales })
              navegar('/alta/collares')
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
