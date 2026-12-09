// 3.2 Añadir lote 1 de 2 - Nombre y animales - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.2 Añadir lote 1 de 2 - Nombre y animales (487:4963)
// "Cancelar" vuelve a Rebaño sin crear nada.
import PantallaVacia from '../../../app/PantallaVacia'

export default function NuevoLote() {
  return (
    <PantallaVacia
      numero="3.2"
      nombre="Añadir lote 1 de 2 - Nombre y animales"
      botones={[
        { texto: 'Siguiente', a: '/rebano/nuevo-lote/collares' },
        { texto: 'Cancelar', tipo: 'Texto', a: '/rebano' },
      ]}
    />
  )
}
