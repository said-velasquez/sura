// 0.3 Alta 1 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.3 Alta 1 de 3 - Sin marcar (484:4863)          -> ?estado=sin-marcar (por defecto)
//   0.3 Alta 1 de 3 - Dónde está tu finca (420:4114) -> ?estado=finca-marcada
// "Usar mi ubicación" marca la finca (la ubicación del móvil se simula) y el Campo de búsqueda
// abre 0.3b. "Siguiente" solo funciona con la finca marcada.
import { useNavigate } from 'react-router'
import { LocateFixed } from 'lucide-react'
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import CampoDeBusqueda from '../../../componentes/CampoDeBusqueda'

const estados = ['sin-marcar', 'finca-marcada'] as const
const nombres: Record<(typeof estados)[number], string> = {
  'sin-marcar': 'Alta 1 de 3 - Sin marcar',
  'finca-marcada': 'Alta 1 de 3 - Dónde está tu finca',
}

export default function AltaFinca() {
  const navegar = useNavigate()
  const estado = useEstadoDePantalla(estados)
  const marcada = estado === 'finca-marcada'

  return (
    <PantallaVacia
      numero="0.3"
      nombre={nombres[estado]}
      estado={marcada ? 'finca marcada' : 'sin marcar'}
      botones={[
        {
          texto: 'Usar mi ubicación',
          tipo: 'Secundario',
          icono: <LocateFixed />,
          a: '/alta/finca?estado=finca-marcada',
        },
        { texto: 'Siguiente', estado: marcada ? 'Por defecto' : 'Desactivado', a: '/alta/lote' },
        { texto: 'Atrás', tipo: 'Texto', a: '/crear-cuenta' },
      ]}
    >
      <CampoDeBusqueda onClick={() => navegar('/alta/finca/buscar')} />
    </PantallaVacia>
  )
}
