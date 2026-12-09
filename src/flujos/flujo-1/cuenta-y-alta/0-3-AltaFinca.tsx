// 0.3 Alta 1 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.3 Alta 1 de 3 - Sin marcar (484:4863)
//   0.3 Alta 1 de 3 - Dónde está tu finca (420:4114), con la finca marcada
//   0.3b Alta 1 de 3 - Buscar la ubicación (484:4889), con buscando (ver 0-3b-BuscarUbicacion.tsx)
// "Usar mi ubicación" marca la finca (la ubicación del móvil se simula: es la de Finca Los Altos) y
// el Campo de búsqueda abre 0.3b. "Siguiente" solo funciona con la finca marcada.
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { LocateFixed } from 'lucide-react'
import Boton from '../../../componentes/Boton'
import CampoDeBusqueda from '../../../componentes/CampoDeBusqueda'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import PantallaDeFormulario, { FilaDeBotones, Paso } from '../../../componentes/PantallaDeFormulario'
import ResultadoDeBusqueda, { ListaDeResultados } from '../../../componentes/ResultadoDeBusqueda'
import lugares from '../../../datos/lugares.json'
import vistas from '../../../datos/mapa.json'
import { useSura } from '../../../estado/useSura'
import type { Coordenadas } from '../../../estado/useSura'
import MapaDeLaFinca from './MapaDeLaFinca'
import estilos from './0-3-AltaFinca.module.css'

/** Ubicación simulada del móvil y destino de los resultados de búsqueda: Finca Los Altos. */
const UBICACION_DE_LA_FINCA = vistas.finca.centro as Coordenadas

/** Búsqueda simulada: los lugares de src/datos/lugares.json que contienen lo escrito. */
function buscar(texto: string) {
  const buscado = texto.trim().toLocaleLowerCase('es')
  if (buscado.length < 2) return []
  return lugares.resultados.filter((r) => r.lugar.toLocaleLowerCase('es').includes(buscado))
}

export default function AltaFinca({ buscando = false }: { buscando?: boolean }) {
  const navegar = useNavigate()
  const { state } = useLocation() as { state: { volarA?: Coordenadas } | null }
  const nombreDeFinca = useSura((s) => s.nombreDeFinca)
  const setNombreDeFinca = useSura((s) => s.setNombreDeFinca)
  const fincaMarcada = useSura((s) => s.fincaMarcada)
  const setFincaMarcada = useSura((s) => s.setFincaMarcada)
  const [busqueda, setBusqueda] = useState(lugares.busqueda)
  const resultados = buscando ? buscar(busqueda) : []

  // Un resultado lleva a 0.3: el mapa vuela hasta el sitio y después queda marcada la finca.
  const elegirResultado = () => navegar('/alta/finca', { replace: true, state: { volarA: UBICACION_DE_LA_FINCA } })

  let leyenda = 'Usa tu ubicación o busca tu pueblo. Después toca el mapa para marcar la entrada de tu finca.'
  if (fincaMarcada) leyenda = 'Toca el mapa para mover el punto a la entrada de tu finca.'
  if (buscando) leyenda = 'Elige un resultado y el mapa irá a ese sitio.'

  return (
    <PantallaDeFormulario
      cabecera={<Paso paso={1} />}
      titulo="¿Dónde está tu finca?"
      texto="Así el mapa se abre siempre sobre tu terreno."
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/crear-cuenta')} />
          <Boton
            texto="Siguiente"
            estado={fincaMarcada && !buscando && nombreDeFinca.trim() ? 'Por defecto' : 'Desactivado'}
            onClick={() => navegar('/alta/lote')}
          />
        </FilaDeBotones>
      }
    >
      <CampoDeTexto etiqueta="Nombre de la finca" valor={nombreDeFinca} onCambiar={setNombreDeFinca} />
      <div className={estilos.marcar}>
        <p className={estilos.etiqueta}>Márcala en el mapa</p>
        <Boton
          anchoCompleto
          tipo="Secundario"
          texto="Usar mi ubicación"
          icono={<LocateFixed />}
          onClick={() => {
            setFincaMarcada(UBICACION_DE_LA_FINCA)
            if (buscando) navegar('/alta/finca', { replace: true })
          }}
        />
        <MapaDeLaFinca
          punto={buscando ? null : fincaMarcada}
          volarA={buscando ? null : state?.volarA}
          nombreDeFinca={nombreDeFinca}
          onMarcar={setFincaMarcada}
        >
          <div className={estilos.buscador}>
            {buscando ? (
              <CampoDeBusqueda estado="Escribiendo" texto={busqueda} onCambiar={setBusqueda} />
            ) : (
              <CampoDeBusqueda onClick={() => navegar('/alta/finca/buscar')} />
            )}
          </div>
          {resultados.length > 0 && (
            <div className={estilos.resultados}>
              <ListaDeResultados>
                {resultados.map((r) => (
                  <ResultadoDeBusqueda key={r.lugar} lugar={r.lugar} detalle={r.detalle} onClick={elegirResultado} />
                ))}
              </ListaDeResultados>
            </div>
          )}
        </MapaDeLaFinca>
        <p className={`${estilos.leyenda} ${buscando ? estilos.oculta : ''}`}>{leyenda}</p>
      </div>
    </PantallaDeFormulario>
  )
}
