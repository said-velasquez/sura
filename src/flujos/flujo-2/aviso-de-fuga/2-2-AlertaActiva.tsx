// 2.2 Alertas: alerta activa - SCRUM-88
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   2.2 Alertas: alerta activa (101:1989)
// La pestaña Alertas muestra esta pantalla mientras hay una alerta abierta.
import PantallaVacia from '../../../app/PantallaVacia'

export default function AlertaActiva() {
  return (
    <PantallaVacia
      numero="2.2"
      nombre="Alertas: alerta activa"
      botones={[{ texto: 'Ver dónde buscarlo', a: '/mapa/pin' }]}
    />
  )
}
