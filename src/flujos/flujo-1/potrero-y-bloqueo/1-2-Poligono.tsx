// 1.2 Polígono - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.2 Polígono - vacío (100:270)
//   1.2 Polígono - trazado (100:350)
//   1.2 Polígono - trazado, con la carretera bloqueada (117:3209)
// Se traza con el dedo el contorno del potrero; al soltar, la app cierra el trazo y lo muestra como
// borrador (verde con borde discontinuo) y se activan Bloquear zona y Ruta. Si los bordes se cruzan
// o la zona es demasiado pequeña, se abre 1.2.1 Trazo no válido. Un trazo nuevo sustituye al anterior.
// El trazo se comprueba al soltarlo (el tamaño mínimo, en metros del terreno: SCRUM-217) y, si vale,
// se guarda en coordenadas del terreno (SCRUM-213). Con dos dedos (o el botón derecho del ratón) se mueve el mapa.
import { useNavigate } from 'react-router'
import SuperficieDeDibujo from '../../../componentes/SuperficieDeDibujo'
import { aCoordenadas, type Punto } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import ModoEdicion from './ModoEdicion'
import TrazoNoValido from './1-2-1-TrazoNoValido'
import { cerrarTrazo, longitud, LONGITUD_DE_TOQUE } from './trazo'

type Props = {
  /** 1.2.1: el modal de trazo no válido, abierto. */
  trazoNoValido?: boolean
  /** Modal "¿Descartar los cambios?" abierto al entrar. */
  descartando?: boolean
}

export default function Poligono({ trazoNoValido = false, descartando = false }: Props) {
  const navegar = useNavigate()
  const hayPotrero = useSura((s) => s.borrador.potrero !== null)
  const cambiarBorrador = useSura((s) => s.cambiarBorrador)

  const terminarTrazo = (trazo: Punto[]) => {
    if (longitud(trazo) < LONGITUD_DE_TOQUE) return
    const potrero = cerrarTrazo(trazo)
    if (!potrero) {
      navegar('/editar/trazo-no-valido', { replace: true })
      return
    }
    cambiarBorrador((b) => ({ ...b, potrero: potrero.map(aCoordenadas) }))
  }

  return (
    <ModoEdicion
      paso={1}
      herramienta="poligono"
      descartando={descartando}
      superficie={!trazoNoValido && <SuperficieDeDibujo modo="contorno" onTerminar={terminarTrazo} />}
      botonDelPaso={
        hayPotrero ? { texto: 'Siguiente: zonas peligrosas', onClick: () => navegar('/editar/bloquear-zona', { replace: true }) } : undefined
      }
    >
      {trazoNoValido && <TrazoNoValido onReintentar={() => navegar('/editar/poligono', { replace: true })} />}
    </ModoEdicion>
  )
}
