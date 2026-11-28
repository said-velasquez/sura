// 5.0 Zonas - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// un solo frame que cambia según el estado:
//   5.0b Zonas - Lote sin zonas (423:4356) - estado inicial, antes de enviar la primera ruta
//   5.0 Zonas - Zonas guardadas del lote (423:4171)
//   Sin potrero activo: el mismo frame 423:4171 con la Tarjeta de zona, variante Sin potrero
// En Figma se abren las opciones tocando una Tarjeta de zona.
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

const estados = ['lote-sin-zonas', 'con-zonas', 'sin-potrero-activo'] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  'lote-sin-zonas': 'Zonas - Lote sin zonas (5.0b)',
  'con-zonas': 'Zonas - Zonas guardadas del lote',
  'sin-potrero-activo': 'Zonas - Sin potrero activo',
}

export default function Zonas() {
  const estado = useEstadoDePantalla(estados)
  const zonas = useSura((s) => s.zonas)

  // Sin potrero activo: al eliminar el potrero se quita también su ruta.
  const visibles =
    estado === 'con-zonas' ? zonas : estado === 'sin-potrero-activo' ? zonas.filter((z) => z.tipo === 'Zona bloqueada') : []

  const botones: BotonDeNavegacion[] = [
    ...visibles.map((zona) => ({
      texto: `5.1 Opciones - ${zona.tipo}: ${zona.nombre}`,
      tipo: 'Secundario' as const,
      a: `/zonas/${zona.id}/opciones`,
    })),
    { texto: 'Ir al mapa', tipo: 'Texto', a: '/mapa' },
  ]

  return <PantallaVacia numero="5.0" nombre="Zonas" estado={nombreDelEstado[estado]} botones={botones} />
}
