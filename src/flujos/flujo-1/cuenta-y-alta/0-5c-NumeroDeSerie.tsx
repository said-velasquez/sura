// 0.5c Alta 3 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5c Alta 3 de 3 - Escribir número de serie (430:4889)
// Hoja sobre 0.5b. "Añadir" suma el collar del número de serie (L-04, Collar 5D12: variables
// Alta/collarExtra, Alta/textoVincular y Alta/lideres) y vuelve a 0.5b. "Cancelar" o tocar fuera
// vuelven sin cambios.
import { useState } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import HojaInferior from '../../../componentes/HojaInferior'
import { useSura } from '../../../estado/useSura'
import CollaresEncontrados from './0-5b-CollaresEncontrados'

export default function NumeroDeSerie() {
  const navegar = useNavigate()
  const { porNumeroDeSerie } = useSura((s) => s.collaresAlta)
  const setAltaCollarExtra = useSura((s) => s.setAltaCollarExtra)
  const [numero, setNumero] = useState(porNumeroDeSerie)
  const volver = () => navegar('/alta/collares-encontrados', { replace: true })

  return (
    <>
      <CollaresEncontrados />
      <HojaInferior
        titulo="Escribe el número de serie"
        onCerrar={volver}
        acciones={
          <>
            <Boton tipo="Secundario" texto="Cancelar" onClick={volver} />
            <Boton
              texto="Añadir"
              estado={numero.trim() ? 'Por defecto' : 'Desactivado'}
              onClick={() => {
                setAltaCollarExtra(true)
                volver()
              }}
            />
          </>
        }
      >
        <CampoDeTexto
          etiqueta="Número de serie"
          valor={numero}
          onCambiar={setNumero}
          autoFocus
          ayuda="Está en la etiqueta del collar. Úsalo si el collar no aparece en la lista."
        />
      </HojaInferior>
    </>
  )
}
