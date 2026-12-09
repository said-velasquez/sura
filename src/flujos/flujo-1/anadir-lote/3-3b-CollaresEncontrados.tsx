// 3.3b Añadir lote 2 de 2 - Collares encontrados - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3b Añadir lote 2 de 2 - Collares encontrados (487:5025)
// Con el tercer collar añadido en 3.3c (Lote/collarExtra en Figma) sale L-03 Collar 6F30 y el botón
// pasa a "Vincular 3 collares". "Vincular" crea el lote y vuelve a Rebaño.
import { useNavigate } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function CollaresEncontradosLote() {
  const navegar = useNavigate()
  const loteNuevo = useSura((s) => s.loteNuevo)
  const collarExtra = useSura((s) => s.loteCollarExtra)
  const crearLote = useSura((s) => s.crearLote)
  const collares = loteNuevo.collares.length + (collarExtra ? 1 : 0)

  return (
    <PantallaVacia
      numero="3.3b"
      nombre="Añadir lote 2 de 2 - Collares encontrados"
      estado={
        collarExtra
          ? `${collares} collares encontrados, con ${loteNuevo.collarPorNumeroDeSerie.lider} ${loteNuevo.collarPorNumeroDeSerie.collar}`
          : `${collares} collares encontrados`
      }
      botones={[
        {
          texto: `Vincular ${collares} collares`,
          alPulsar: () => {
            crearLote()
            navegar('/rebano')
          },
        },
        { texto: '¿Falta alguno? Escribe su número de serie', tipo: 'Texto', a: '/rebano/nuevo-lote/numero-de-serie' },
        { texto: 'Atrás', tipo: 'Texto', a: '/rebano/nuevo-lote' },
      ]}
    />
  )
}
