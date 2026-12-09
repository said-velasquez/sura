// 3.3 Añadir lote 2 de 2 - Buscando collares - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3 Añadir lote 2 de 2 - Buscando collares (487:4988)
// En Figma pasa sola a 3.3b cuando aparece el segundo collar.
// TODO(SCRUM-203): al programar la pantalla con su diseño, cambiar el botón "3.3b ..." por el
// temporizador de Figma (pasa sola a 3.3b a los 1,8 s), igual que 0.5 en el alta.
import PantallaVacia from '../../../app/PantallaVacia'

export default function BuscandoCollares() {
  return (
    <PantallaVacia
      numero="3.3"
      nombre="Añadir lote 2 de 2 - Buscando collares"
      botones={[
        { texto: 'Buscando…', estado: 'Desactivado' },
        { texto: '3.3b Añadir lote 2 de 2 - Collares encontrados', a: '/rebano/nuevo-lote/collares-encontrados' },
        { texto: '¿Falta alguno? Escribe su número de serie', tipo: 'Texto', a: '/rebano/nuevo-lote/numero-de-serie' },
        { texto: 'Atrás', tipo: 'Texto', a: '/rebano/nuevo-lote' },
      ]}
    />
  )
}
