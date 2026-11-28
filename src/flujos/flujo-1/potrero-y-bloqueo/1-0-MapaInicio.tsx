// 1.0 Mapa - Inicio - SCRUM-86
// Figma (página App), un solo frame que cambia según el estado:
//   1.0 Mapa - Inicio (100:3) - fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"
//   1.0 Mapa con las zonas activas (101:1412) - fila "Flujo 1 - Enviar la ruta a los collares de los líderes" (SCRUM-87)
//   1.0 Mapa con las zonas pendientes de envío (101:1563) - misma fila (SCRUM-87)
//   1.0 Mapa con la alerta abierta (101:1865) - fila "Flujo 2 - Alerta de fuga" (SCRUM-88)
//   1.0 Mapa con la alerta resuelta (101:2299) - fila "Flujo 2 - Alerta de fuga" (SCRUM-89)
// En Figma, la alerta de fuga (1.0.1) aparece sola sobre cualquier pantalla.
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'

const estados = ['inicio', 'zonas-activas', 'zonas-pendientes', 'alerta-abierta', 'alerta-resuelta'] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  inicio: 'Mapa - Inicio',
  'zonas-activas': 'Mapa con las zonas activas',
  'zonas-pendientes': 'Mapa con las zonas pendientes de envío',
  'alerta-abierta': 'Mapa con la alerta abierta',
  'alerta-resuelta': 'Mapa con la alerta resuelta',
}

export default function MapaInicio() {
  const estado = useEstadoDePantalla(estados)
  return (
    <PantallaVacia
      numero="1.0"
      nombre="Mapa - Inicio"
      estado={nombreDelEstado[estado]}
      sobreElMapa
      botones={[
        { texto: 'Selector de lote desplegado', tipo: 'Secundario', a: '/mapa/selector-de-lote' },
        { texto: '1.1 Ver solo líderes', tipo: 'Secundario', a: '/mapa/solo-lideres' },
        { texto: '1.2 Polígono - vacío', a: '/editar/poligono' },
        { texto: 'Recorrido 1 - Elige el lote', tipo: 'Texto', a: '/recorrido/1' },
        { texto: '1.0.1 Modal: Alerta de fuga', tipo: 'Texto', a: '/mapa/alerta-de-fuga' },
      ]}
    />
  )
}
