// Selector de lote desplegado - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   Selector de lote desplegado (100:140)
// Se abre al tocar el chip del lote (Cabecera del mapa) y se cierra al elegir un lote.
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function SelectorDeLote() {
  const lotes = useSura((s) => s.lotes)
  return (
    <PantallaVacia
      nombre="Selector de lote desplegado"
      sobreElMapa
      botones={lotes.map((lote) => ({ texto: lote.nombre, tipo: 'Secundario' as const, a: '/mapa' }))}
    />
  )
}
