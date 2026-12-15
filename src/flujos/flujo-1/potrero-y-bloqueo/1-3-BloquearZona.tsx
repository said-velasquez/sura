// 1.3 Bloquear zona - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.3 Bloquear zona - vacío (100:531)
//   1.3 Bloquear zona - carretera bloqueada (100:607)
// Paso opcional: se pinta con el dedo la zona peligrosa (por ejemplo la carretera) y queda bloqueada
// con rayado rojo, en borrador. Se pueden pintar varias. Sin potrero no se puede llegar aquí.
// La franja se mide en px al soltarla y se guarda en coordenadas del terreno (SCRUM-213).
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import SuperficieDeDibujo from '../../../componentes/SuperficieDeDibujo'
import { aCoordenadas, type Punto } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import ModoEdicion from './ModoEdicion'
import { longitud } from './trazo'

/** Largo mínimo de la franja pintada, en px de la pantalla (se mide al soltar). */
const LARGO_MINIMO = 32

export default function BloquearZona() {
  const navegar = useNavigate()
  const hayPotrero = useSura((s) => s.borrador.potrero !== null)
  const hayBloqueos = useSura((s) => s.borrador.bloqueos.length > 0)
  const cambiarBorrador = useSura((s) => s.cambiarBorrador)

  // Solo se comprueba al entrar: al descartar, el borrador se vacía mientras se vuelve a 1.0.
  const [sinPotreroAlEntrar] = useState(!hayPotrero)
  if (sinPotreroAlEntrar) return <Navigate to="/editar/poligono" replace />

  const terminarFranja = ([desde, hasta]: Punto[]) => {
    if (longitud([desde, hasta]) < LARGO_MINIMO) return
    cambiarBorrador((b) => ({ ...b, bloqueos: [...b.bloqueos, { desde: aCoordenadas(desde), hasta: aCoordenadas(hasta) }] }))
  }
  const aLaRuta = () => navegar('/editar/ruta', { replace: true })

  return (
    <ModoEdicion
      paso={2}
      herramienta="bloquear"
      etiquetaDeBloqueo="Zona bloqueada: borrador"
      superficie={<SuperficieDeDibujo modo="franja" onTerminar={terminarFranja} />}
      botonDelPaso={
        hayBloqueos
          ? { texto: 'Siguiente: marcar el camino', onClick: aLaRuta }
          : { texto: 'Saltar este paso', tipo: 'Secundario', onClick: aLaRuta }
      }
    />
  )
}
