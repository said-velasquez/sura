// 1.2 Polígono - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.2 Polígono - vacío (100:270)
//   1.2 Polígono - trazado (100:350)
//   1.2 Polígono - trazado, con la carretera bloqueada (117:3209)
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'

const estados = ['vacio', 'trazado', 'trazado-con-la-carretera-bloqueada'] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  vacio: 'Polígono - vacío',
  trazado: 'Polígono - trazado',
  'trazado-con-la-carretera-bloqueada': 'Polígono - trazado, con la carretera bloqueada',
}

const cancelar: BotonDeNavegacion = { texto: 'Cancelar', tipo: 'Texto', a: '/editar/descartar' }

const botonesDelEstado: Record<Estado, BotonDeNavegacion[]> = {
  vacio: [
    { texto: '1.2 Polígono - trazado', a: '/editar/poligono?estado=trazado' },
    { texto: '1.2.1 Modal: Trazo no válido', tipo: 'Secundario', a: '/editar/trazo-no-valido' },
    cancelar,
  ],
  trazado: [
    { texto: 'Siguiente: zonas peligrosas', a: '/editar/bloquear-zona' },
    { texto: '1.4 Ruta por puntos - sin puntos', tipo: 'Secundario', a: '/editar/ruta' },
    cancelar,
  ],
  'trazado-con-la-carretera-bloqueada': [
    { texto: 'Siguiente: zonas peligrosas', a: '/editar/bloquear-zona?estado=carretera-bloqueada' },
    { texto: '1.4 Ruta por puntos - sin puntos', tipo: 'Secundario', a: '/editar/ruta' },
    cancelar,
  ],
}

export default function Poligono() {
  const estado = useEstadoDePantalla(estados)
  return (
    <PantallaVacia
      numero="1.2"
      nombre="Polígono"
      estado={nombreDelEstado[estado]}
      sobreElMapa
      botones={botonesDelEstado[estado]}
    />
  )
}
