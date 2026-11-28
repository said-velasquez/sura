// 2.1 Alertas: sin alertas activas - SCRUM-89
// Figma (página App, fila "Flujo 2 - Alerta de fuga"), un solo frame que cambia según el estado:
//   2.1 Alertas: sin alertas activas (101:2431)
//   2.1 Alertas: sin alertas activas, con el arete #405 encontrado (101:2211)
// La pestaña Alertas muestra esta pantalla cuando no hay ninguna alerta abierta.
import PantallaVacia from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function SinAlertasActivas() {
  const alertaResuelta = useSura((s) => s.alertaResuelta)

  const botones: BotonDeNavegacion[] = alertaResuelta
    ? [{ texto: '1.0 Mapa con la alerta resuelta', tipo: 'Secundario', a: '/mapa?estado=alerta-resuelta' }]
    : []

  return (
    <PantallaVacia
      numero="2.1"
      nombre="Alertas: sin alertas activas"
      estado={alertaResuelta ? 'Con el arete #405 encontrado' : 'Sin alertas activas'}
      botones={botones}
    />
  )
}
