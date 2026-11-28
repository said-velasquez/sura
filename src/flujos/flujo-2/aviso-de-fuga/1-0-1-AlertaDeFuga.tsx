// 1.0.1 Modal: Alerta de fuga - SCRUM-88
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   1.0.1 Modal: Alerta de fuga (101:1715)
// En Figma aparece sola sobre cualquier pantalla. Al abrirse queda una alerta abierta:
// la pestaña Alertas muestra el contador. 1.0 con la alerta abierta está en 1-0-MapaInicio.tsx.
import { useEffect } from 'react'
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function AlertaDeFuga() {
  const setAlertaAbierta = useSura((s) => s.setAlertaAbierta)
  const setAlertaResuelta = useSura((s) => s.setAlertaResuelta)

  useEffect(() => {
    setAlertaAbierta(true)
    setAlertaResuelta(false)
  }, [setAlertaAbierta, setAlertaResuelta])

  return (
    <PantallaVacia
      numero="1.0.1"
      nombre="Modal: Alerta de fuga"
      sobreElMapa
      botones={[
        { texto: 'Ver dónde buscarlo', a: '/mapa/pin' },
        { texto: 'Cerrar', tipo: 'Texto', a: '/mapa?estado=alerta-abierta' },
      ]}
    />
  )
}
