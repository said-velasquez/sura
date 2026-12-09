// 3.3c Añadir lote 2 de 2 - Escribir número de serie (hoja) - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3c Añadir lote 2 de 2 - Escribir número de serie (487:5073)
// Hoja encima de 3.3b. "Añadir" (con SURA-6F30) vuelve a 3.3b con el tercer collar.
// "Cancelar" y tocar fuera de la hoja vuelven a 3.3b sin cambiar nada.
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function NumeroDeSerieLote() {
  const setLoteCollarExtra = useSura((s) => s.setLoteCollarExtra)

  return (
    <PantallaVacia
      numero="3.3c"
      nombre="Añadir lote 2 de 2 - Escribir número de serie"
      botones={[
        {
          texto: 'Añadir',
          a: '/rebano/nuevo-lote/collares-encontrados',
          alPulsar: () => setLoteCollarExtra(true),
        },
        { texto: 'Cancelar', tipo: 'Texto', a: '/rebano/nuevo-lote/collares-encontrados' },
      ]}
    />
  )
}
