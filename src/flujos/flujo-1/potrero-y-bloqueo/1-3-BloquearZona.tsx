// 1.3 Bloquear zona - SCRUM-86, SCRUM-217
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.3 Bloquear zona - vacío (100:531)
//   1.3 Bloquear zona - marcando puntos (549:6697)
//   1.3 Bloquear zona - carretera bloqueada (100:607)
// Paso opcional: la zona peligrosa (por ejemplo la carretera) se marca punto a punto, con la forma
// que tenga (SCRUM-217). Cada toque pone un punto; la zona se cierra tocando el primero, el más
// grande (zona táctil de 48 px), cuando ya hay tres o más. Cerrada, queda en borrador con el rayado
// rojo y se puede marcar otra. Deshacer quita el último punto o vuelve a abrir la última zona cerrada.
// Mientras se marca, el aviso explica cómo cerrarla y "Siguiente: marcar el camino" está desactivado.
// Si los bordes se cruzan o la zona es demasiado pequeña, sale 1.2.1 Trazo no válido y "Reintentar"
// vuelve aquí con sus puntos. Los toques se miden en px y se guardan en coordenadas del terreno.
// Sin potrero no se puede llegar aquí.
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import SuperficieDeDibujo from '../../../componentes/SuperficieDeDibujo'
import { aCoordenadas, aPixel, type Punto } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import ModoEdicion from './ModoEdicion'
import TrazoNoValido from './1-2-1-TrazoNoValido'
import { area, bordesCruzados } from './trazo'

/** Radio de la zona táctil del primer punto: 48 px de diámetro. */
const RADIO_DE_CIERRE = 24
/** Área mínima de la zona bloqueada, en px² de la pantalla al cerrarla (unos 32 × 32 px). */
const AREA_MINIMA = 1024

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

  // Solo se comprueba al entrar: al descartar, el borrador se vacía mientras se vuelve a 1.0.
  const [sinPotreroAlEntrar] = useState(!hayPotrero)
  if (sinPotreroAlEntrar) return <Navigate to="/editar/poligono" replace />

  const marcando = enCurso.length > 0

  const tocar = ([toque]: Punto[]) => {
    const puntos = enCurso.map((c) => aPixel(c))
    const tocaElPrimero = puntos.length > 0 && Math.hypot(toque[0] - puntos[0][0], toque[1] - puntos[0][1]) <= RADIO_DE_CIERRE
    if (!tocaElPrimero) {
      cambiarBorrador((b) => ({ ...b, bloqueoEnCurso: [...b.bloqueoEnCurso, aCoordenadas(toque)] }))
      return
    }
    // Con menos de tres puntos todavía no hay zona que cerrar.
    if (puntos.length < 3) return
    if (bordesCruzados(puntos) || area(puntos) < AREA_MINIMA) {
      navegar('/editar/bloquear-zona/no-valida', { replace: true })
      return
    }
    cambiarBorrador((b) => ({ ...b, bloqueos: [...b.bloqueos, b.bloqueoEnCurso], bloqueoEnCurso: [] }))
  }
  const aLaRuta = () => navegar('/editar/ruta', { replace: true })

  return (
    <ModoEdicion
      paso={2}
      herramienta="bloquear"
      etiquetaDeBloqueo="Zona bloqueada: borrador"
      superficie={!trazoNoValido && <SuperficieDeDibujo modo="punto" onTerminar={tocar} />}
      aviso={
        marcando ? (
          <AvisoEnLinea titulo="Sigue el borde, punto a punto" detalle="Para cerrar la zona, toca el primer punto, el más grande." />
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
          ? { texto: 'Siguiente: marcar el camino', desactivado: marcando, onClick: aLaRuta }
          : { texto: 'Saltar este paso', tipo: 'Secundario', onClick: aLaRuta }
      }
    >
      {trazoNoValido && <TrazoNoValido onReintentar={() => navegar('/editar/bloquear-zona', { replace: true })} />}
    </ModoEdicion>
  )
}
