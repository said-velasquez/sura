// 1.3 Bloquear zona - SCRUM-86, SCRUM-217
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.3 Bloquear zona - vacío (100:531)
//   1.3 Bloquear zona - marcando puntos (549:6697)
//   1.3 Bloquear zona - carretera bloqueada (100:607)
// Paso opcional: la zona peligrosa se marca punto a punto, con la forma que tenga (SCRUM-217). Puede
// ser un área o una línea (una carretera, un camino). Cada toque pone un punto. Tocar el primero
// cierra el área (con tres puntos o más); tocar el último la termina como línea (con dos o más; con
// solo dos, tocar el primero también). Los dos se ven más grandes y tienen zona táctil de 48 px.
// Terminada, queda en borrador con el rayado rojo y se puede marcar otra. Deshacer quita el último
// punto o vuelve a abrir la última zona terminada con sus puntos.
// "Siguiente: marcar el camino" deja lo marcado como línea y pasa a la ruta; con un solo punto va
// desactivado. Polígono y Ruta hacen lo mismo (ModoEdicion).
// Al área no se le admiten bordes cruzados: sale 1.2.1 Trazo no válido y "Reintentar" vuelve aquí con
// sus puntos. Un área casi recta o demasiado pequeña (en metros del terreno, con cualquier zoom), sin
// cruces, se guarda como línea. A una línea no
// se le comprueba nada. Los toques se miden en px y se guardan en coordenadas del terreno.
// Sin potrero no se puede llegar aquí.
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import SuperficieDeDibujo from '../../../componentes/SuperficieDeDibujo'
import { aCoordenadas, aPixel, type Punto } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import ModoEdicion from './ModoEdicion'
import TrazoNoValido from './1-2-1-TrazoNoValido'
import { bordesCruzados, pareceUnaLinea } from './trazo'

/** Radio de la zona táctil del primer y del último punto: 48 px de diámetro. */
const RADIO_DE_CIERRE = 24

type Props = {
  /** 1.2.1: la zona no es válida y el modal está abierto. */
  trazoNoValido?: boolean
}

export default function BloquearZona({ trazoNoValido = false }: Props) {
  const navegar = useNavigate()
  const hayPotrero = useSura((s) => s.borrador.potrero !== null)
  const hayBloqueos = useSura((s) => s.borrador.bloqueos.length > 0)
  const enCurso = useSura((s) => s.borrador.bloqueoEnCurso)
  const cambiarBorrador = useSura((s) => s.cambiarBorrador)
  const terminarBloqueoEnCurso = useSura((s) => s.terminarBloqueoEnCurso)

  // Solo se comprueba al entrar: al descartar, el borrador se vacía mientras se vuelve a 1.0.
  const [sinPotreroAlEntrar] = useState(!hayPotrero)
  if (sinPotreroAlEntrar) return <Navigate to="/editar/poligono" replace />

  const marcando = enCurso.length > 0

  const tocar = ([toque]: Punto[]) => {
    const puntos = enCurso.map((c) => aPixel(c))
    const n = puntos.length
    const distanciaA = (p: Punto) => Math.hypot(toque[0] - p[0], toque[1] - p[1])
    const alPrimero = n > 0 ? distanciaA(puntos[0]) : Infinity
    const alUltimo = n > 1 ? distanciaA(puntos[n - 1]) : Infinity
    if (alPrimero > RADIO_DE_CIERRE && alUltimo > RADIO_DE_CIERRE) {
      cambiarBorrador((b) => ({ ...b, bloqueoEnCurso: [...b.bloqueoEnCurso, aCoordenadas(toque)] }))
      return
    }
    // Un solo punto: todavía no hay zona que terminar.
    if (n < 2) return
    // Si los dos están cerca del dedo, manda el más cercano.
    const cerrarArea = n >= 3 && alPrimero <= RADIO_DE_CIERRE && alPrimero <= alUltimo
    const terminar = (forma: 'Área' | 'Línea') =>
      cambiarBorrador((b) => ({ ...b, bloqueos: [...b.bloqueos, { puntos: b.bloqueoEnCurso, forma }], bloqueoEnCurso: [] }))
    if (!cerrarArea) return terminar('Línea')
    if (bordesCruzados(puntos)) {
      navegar('/editar/bloquear-zona/no-valida', { replace: true })
      return
    }
    terminar(pareceUnaLinea(puntos) ? 'Línea' : 'Área')
  }
  const aLaRuta = () => {
    terminarBloqueoEnCurso()
    navegar('/editar/ruta', { replace: true })
  }

  return (
    <ModoEdicion
      paso={2}
      herramienta="bloquear"
      etiquetaDeBloqueo="Zona bloqueada: borrador"
      superficie={!trazoNoValido && <SuperficieDeDibujo modo="punto" onTerminar={tocar} />}
      aviso={
        marcando ? (
          <AvisoEnLinea
            titulo="Sigue el borde, punto a punto"
            detalle="Toca el primer punto para cerrar la zona. Si es una línea, como una carretera, toca el último."
          />
        ) : (
          !hayBloqueos && (
            <AvisoEnLinea
              titulo="Toca las esquinas de la zona peligrosa"
              detalle="Una carretera, un barranco o un cultivo. Cada toque pone un punto."
            />
          )
        )
      }
      botonDelPaso={
        hayBloqueos || marcando
          ? { texto: 'Siguiente: marcar el camino', desactivado: enCurso.length === 1, onClick: aLaRuta }
          : { texto: 'Saltar este paso', tipo: 'Secundario', onClick: aLaRuta }
      }
    >
      {trazoNoValido && <TrazoNoValido onReintentar={() => navegar('/editar/bloquear-zona', { replace: true })} />}
    </ModoEdicion>
  )
}
