// Cuerpo común de 0.5 y 0.5b (Alta 3 de 3 - Enciende los collares): Paso 3, textos, lista de
// collares, "¿Falta alguno? Escribe su número de serie" (abre 0.5c) y el aviso "Un collar por líder".
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import ListaDeCollares from '../../../componentes/ListaDeCollares'
import type { Collar } from '../../../componentes/ListaDeCollares'
import PantallaDeFormulario, { Paso } from '../../../componentes/PantallaDeFormulario'

type Props = {
  estado: string
  collares: Collar[]
  buscando: boolean
  acciones: ReactNode
}

export default function PantallaDeCollares({ estado, collares, buscando, acciones }: Props) {
  const navegar = useNavigate()
  return (
    <PantallaDeFormulario
      cabecera={<Paso paso={3} />}
      titulo="Enciende los collares"
      texto="Ponles la batería y déjalos cerca del móvil. Sura encuentra por Bluetooth los collares de tu pedido."
      separacion={20}
      acciones={acciones}
    >
      <ListaDeCollares estado={estado} collares={collares} buscando={buscando}>
        <Boton
          anchoCompleto
          tipo="Texto"
          texto="¿Falta alguno? Escribe su número de serie"
          onClick={() => navegar('/alta/numero-de-serie')}
        />
      </ListaDeCollares>
      <AvisoEnLinea
        titulo="Un collar por líder"
        detalle="Pon cada collar a una vaca de las que más arrastran al lote. El resto lleva arete y se vincula solo con su líder."
      />
    </PantallaDeFormulario>
  )
}
