// 1.4.1 Modal: Sincronizando - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.1 Modal: Sincronizando (101:1008)
// Modal de carga con barra fina (sin spinner) que se llena en 2 s, como en Figma. Al terminar, si
// el móvil tiene conexión pasa a 1.4.2 Sincronización completada y, si no, a 1.4.3 Sin conexión.
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import Modal from '../../../componentes/Modal'
import { useLoteActivo } from '../../../estado/useSura'

const DURACION_MS = 2000

export default function Sincronizando() {
  const navegar = useNavigate()
  const lote = useLoteActivo()
  const [progreso, setProgreso] = useState(0)

  useEffect(() => {
    const inicio = performance.now()
    let cuadro = 0
    const avanzar = (ahora: number) => {
      const t = Math.min((ahora - inicio) / DURACION_MS, 1)
      setProgreso(t)
      if (t < 1) cuadro = requestAnimationFrame(avanzar)
      else navegar(navigator.onLine ? '/editar/sincronizacion-completada' : '/editar/sin-conexion', { replace: true })
    }
    cuadro = requestAnimationFrame(avanzar)
    return () => cancelAnimationFrame(cuadro)
  }, [navegar])

  return (
    <Modal
      tipo="Carga"
      titulo="Enviando la ruta"
      texto={`Enviando a ${lote.lideres} collares líderes del ${lote.nombre} y guardando el mapa.`}
      progreso={progreso}
    />
  )
}
