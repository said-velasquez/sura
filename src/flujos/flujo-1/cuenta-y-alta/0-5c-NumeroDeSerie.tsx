// 0.5c Escribir número de serie (hoja) - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5c Alta 3 de 3 - Escribir número de serie (430:4889)
import PantallaVacia from '../../../app/PantallaVacia'

export default function NumeroDeSerie() {
  return (
    <PantallaVacia
      numero="0.5c"
      nombre="Alta 3 de 3 - Escribir número de serie"
      botones={[
        { texto: 'Añadir', a: '/alta/collares-encontrados' },
        { texto: 'Cancelar', tipo: 'Texto', a: '/alta/collares-encontrados' },
      ]}
    />
  )
}
