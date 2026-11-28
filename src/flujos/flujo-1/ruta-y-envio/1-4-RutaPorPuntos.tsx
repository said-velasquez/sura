// 1.4 Ruta por puntos - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4 Ruta por puntos - sin puntos (101:558)
//   1.4 Ruta por puntos - 1 punto (101:656)
//   1.4 Ruta por puntos - 2 puntos (101:770)
//   1.4 Ruta por puntos - ruta completa (101:886)
// En Figma los puntos se marcan tocando el mapa; el botón de envío sale con la ruta completa.
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'

const estados = ['sin-puntos', '1-punto', '2-puntos', 'ruta-completa'] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  'sin-puntos': 'Ruta por puntos - sin puntos',
  '1-punto': 'Ruta por puntos - 1 punto',
  '2-puntos': 'Ruta por puntos - 2 puntos',
  'ruta-completa': 'Ruta por puntos - ruta completa',
}

const siguienteEstado: Record<Exclude<Estado, 'ruta-completa'>, Estado> = {
  'sin-puntos': '1-punto',
  '1-punto': '2-puntos',
  '2-puntos': 'ruta-completa',
}

const cancelar: BotonDeNavegacion = { texto: 'Cancelar', tipo: 'Texto', a: '/editar/descartar' }

export default function RutaPorPuntos() {
  const estado = useEstadoDePantalla(estados)

  const botones: BotonDeNavegacion[] =
    estado === 'ruta-completa'
      ? [{ texto: 'Enviar ruta a los 3 collares líderes', a: '/editar/sincronizando' }, cancelar]
      : [
          {
            texto: `1.4 ${nombreDelEstado[siguienteEstado[estado]]}`,
            tipo: 'Secundario',
            a: `/editar/ruta?estado=${siguienteEstado[estado]}`,
          },
          cancelar,
        ]

  return (
    <PantallaVacia
      numero="1.4"
      nombre="Ruta por puntos"
      estado={nombreDelEstado[estado]}
      sobreElMapa
      botones={botones}
    />
  )
}
