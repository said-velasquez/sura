// 0.5 Alta 3 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5 Alta 3 de 3 - Buscando collares (420:4220)
// En Figma pasa sola a 0.5b cuando aparece el tercer collar.
// TODO(SCRUM-184): al programar la pantalla con su diseño, cambiar el botón "0.5b ..." por el
// temporizador de Figma (pasa sola a 0.5b a los 1,8 s).
import PantallaVacia from '../../../app/PantallaVacia'

export default function AltaBuscandoCollares() {
  return (
    <PantallaVacia
      numero="0.5"
      nombre="Alta 3 de 3 - Buscando collares"
      botones={[
        { texto: 'Buscando…', estado: 'Desactivado' },
        { texto: '0.5b Alta 3 de 3 - Collares encontrados', a: '/alta/collares-encontrados' },
        { texto: '¿Falta alguno? Escribe su número de serie', tipo: 'Texto', a: '/alta/numero-de-serie' },
        { texto: 'Atrás', tipo: 'Texto', a: '/alta/lote' },
      ]}
    />
  )
}
