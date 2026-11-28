// 1.3 Bloquear zona - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.3 Bloquear zona - vacío (100:531)
//   1.3 Bloquear zona - carretera bloqueada (100:607)
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'

const estados = ['vacio', 'carretera-bloqueada'] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  vacio: 'Bloquear zona - vacío',
  'carretera-bloqueada': 'Bloquear zona - carretera bloqueada',
}

const cancelar: BotonDeNavegacion = { texto: 'Cancelar', tipo: 'Texto', a: '/editar/descartar' }

const botonesDelEstado: Record<Estado, BotonDeNavegacion[]> = {
  vacio: [
    { texto: '1.3 Bloquear zona - carretera bloqueada', a: '/editar/bloquear-zona?estado=carretera-bloqueada' },
    { texto: 'Saltar este paso', tipo: 'Secundario', a: '/editar/ruta' },
    cancelar,
  ],
  'carretera-bloqueada': [
    { texto: 'Siguiente: marcar el camino', a: '/editar/ruta' },
    {
      texto: '1.2 Polígono - trazado, con la carretera bloqueada',
      tipo: 'Secundario',
      a: '/editar/poligono?estado=trazado-con-la-carretera-bloqueada',
    },
    cancelar,
  ],
}

export default function BloquearZona() {
  const estado = useEstadoDePantalla(estados)
  return (
    <PantallaVacia
      numero="1.3"
      nombre="Bloquear zona"
      estado={nombreDelEstado[estado]}
      sobreElMapa
      botones={botonesDelEstado[estado]}
    />
  )
}
