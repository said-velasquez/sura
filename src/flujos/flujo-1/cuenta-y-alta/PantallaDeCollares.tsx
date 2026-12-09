// Cuerpo común de 0.5 y 0.5b (Alta 3 de 3 - Enciende los collares) y de 3.3 y 3.3b (Añadir lote
// 2 de 2): Paso, textos, lista de collares, "¿Falta alguno? Escribe su número de serie" (abre 0.5c
// o 3.3c) y el aviso "Un collar por líder".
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
  /** Paso 3 de 3 en el alta (por defecto) o 2 de 2 en Añadir lote. */
  paso?: { paso: 2 | 3; total: 2 | 3 }
  /** Ruta de la hoja del número de serie (por defecto, la del alta). */
  numeroDeSerie?: string
}

export default function PantallaDeCollares({
  estado,
  collares,
  buscando,
  acciones,
  paso = { paso: 3, total: 3 },
  numeroDeSerie = '/alta/numero-de-serie',
}: Props) {
  const navegar = useNavigate()
  return (
    <PantallaDeFormulario
      cabecera={<Paso paso={paso.paso} total={paso.total} />}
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
          onClick={() => navegar(numeroDeSerie)}
        />
      </ListaDeCollares>
      <AvisoEnLinea
        titulo="Un collar por líder"
        detalle="Pon cada collar a una vaca de las que más arrastran al lote. El resto lleva arete y se vincula solo con su líder."
      />
    </PantallaDeFormulario>
  )
}
