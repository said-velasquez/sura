// 0.3b Alta 1 de 3 - Buscar la ubicación - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.3b Alta 1 de 3 - Buscar la ubicación (484:4889)
// La búsqueda se simula: con "Los Altos" escrito salen los tres resultados de src/datos/lugares.json.
// Cualquier resultado, o "Usar mi ubicación", lleva a 0.3 con la finca marcada.
import { useNavigate } from 'react-router'
import { LocateFixed } from 'lucide-react'
import PantallaVacia from '../../../app/PantallaVacia'
import CampoDeBusqueda from '../../../componentes/CampoDeBusqueda'
import ResultadoDeBusqueda, { ListaDeResultados } from '../../../componentes/ResultadoDeBusqueda'
import lugares from '../../../datos/lugares.json'

const FINCA_MARCADA = '/alta/finca?estado=finca-marcada'

export default function BuscarUbicacion() {
  const navegar = useNavigate()

  return (
    <PantallaVacia
      numero="0.3b"
      nombre="Alta 1 de 3 - Buscar la ubicación"
      botones={[
        { texto: 'Usar mi ubicación', tipo: 'Secundario', icono: <LocateFixed />, a: FINCA_MARCADA },
        { texto: 'Siguiente', estado: 'Desactivado' },
        { texto: 'Atrás', tipo: 'Texto', a: '/crear-cuenta' },
      ]}
    >
      <CampoDeBusqueda estado="Escribiendo" texto={lugares.busqueda} />
      <ListaDeResultados>
        {lugares.resultados.map((r) => (
          <ResultadoDeBusqueda
            key={r.lugar}
            lugar={r.lugar}
            detalle={r.detalle}
            onClick={() => navegar(FINCA_MARCADA)}
          />
        ))}
      </ListaDeResultados>
    </PantallaVacia>
  )
}
