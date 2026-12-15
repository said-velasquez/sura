// 1.4 Ruta por puntos - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4 Ruta por puntos - sin puntos (101:558), 1 punto (101:656), 2 puntos (101:770) y
//   ruta completa (101:886)
// Cada toque en el mapa añade un punto numerado, unido con una línea desde el líder más cercano.
// Mientras el último punto no está dentro del potrero, un aviso lo recuerda; cuando lo está, la
// ruta queda completa y sale "Enviar ruta a los 3 collares líderes", que abre 1.4.1 Sincronizando.
// Los modales del envío (1.4.1, 1.4.2 y 1.4.3) se abren encima de esta pantalla.
// Los puntos se guardan en coordenadas del terreno (SCRUM-213); el punto se pone al levantar el dedo,
// para que dos dedos muevan el mapa sin poner ninguno.
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import { centrosDeLideres } from '../../../componentes/RebanoEnElMapa'
import RutaEnElMapa from '../../../componentes/RutaEnElMapa'
import SuperficieDeDibujo from '../../../componentes/SuperficieDeDibujo'
import { aCoordenadas, aPixel, type Coordenadas, type Punto } from '../../../estado/mapa'
import { useLoteActivo, useSura } from '../../../estado/useSura'
import ModoEdicion from '../potrero-y-bloqueo/ModoEdicion'
import Sincronizando from './1-4-1-Sincronizando'
import SincronizacionCompletada from './1-4-2-SincronizacionCompletada'
import SinConexion from './1-4-3-SinConexion'
import { dentroDe } from './geometria'

export type ModalDelEnvio = 'sincronizando' | 'completada' | 'sin-conexion'

export default function RutaPorPuntos({ modal }: { modal?: ModalDelEnvio }) {
  const navegar = useNavigate()
  const lote = useLoteActivo()
  const potrero = useSura((s) => s.borrador.potrero)
  const ruta = useSura((s) => s.borrador.ruta)
  const cambiarBorrador = useSura((s) => s.cambiarBorrador)
  const completa = potrero !== null && ruta.length > 0 && dentroDe(ruta[ruta.length - 1], potrero)
  // Solo se comprueba al entrar: al enviar o descartar, el borrador se vacía mientras se sale.
  const [sinPotreroAlEntrar] = useState(potrero === null)
  const [envioSinRutaAlEntrar] = useState(Boolean(modal) && !completa)
  if (sinPotreroAlEntrar) return <Navigate to="/editar/poligono" replace />
  if (envioSinRutaAlEntrar) return <Navigate to="/editar/ruta" replace />

  const lideres = centrosDeLideres(lote.id, lote.lideres)
  const inicio = ruta.length
    ? lideres.reduce((a, b) => (distancia(b, ruta[0]) < distancia(a, ruta[0]) ? b : a))
    : lideres[0]

  const anadirPunto = ([punto]: Punto[]) => {
    if (completa) return
    cambiarBorrador((b) => ({ ...b, ruta: [...b.ruta, aCoordenadas(punto)] }))
  }

  return (
    <ModoEdicion
      paso={3}
      herramienta="ruta"
      superficie={!modal && <SuperficieDeDibujo modo="punto" onTerminar={anadirPunto} />}
      encima={<RutaEnElMapa inicio={inicio} puntos={ruta} />}
      aviso={
        ruta.length > 0 &&
        !completa && (
          <AvisoEnLinea tipo="Aviso" titulo="El último punto tiene que ir dentro de la zona" detalle="Toca dentro del pasto para terminar la ruta" />
        )
      }
      botonDelPaso={
        completa
          ? {
              texto: `Enviar ruta a los ${lote.lideres} collares líderes`,
              onClick: () => navegar('/editar/sincronizando', { replace: true }),
            }
          : undefined
      }
    >
      {modal === 'sincronizando' && <Sincronizando />}
      {modal === 'completada' && <SincronizacionCompletada />}
      {modal === 'sin-conexion' && <SinConexion />}
    </ModoEdicion>
  )
}

/** Distancia en la pantalla entre dos puntos del terreno (para elegir el líder más cercano). */
function distancia(a: Coordenadas, b: Coordenadas) {
  const [pa, pb]: Punto[] = [aPixel(a), aPixel(b)]
  return Math.hypot(pa[0] - pb[0], pa[1] - pb[1])
}
