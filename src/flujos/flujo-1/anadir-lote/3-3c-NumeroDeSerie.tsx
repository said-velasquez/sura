// 3.3c Añadir lote 2 de 2 - Escribir número de serie (hoja) - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3c Añadir lote 2 de 2 - Escribir número de serie (487:5073)
// Hoja encima de 3.3b. "Añadir" (con SURA-6F30) vuelve a 3.3b con el tercer collar.
// "Cancelar" y tocar fuera de la hoja vuelven a 3.3b sin cambiar nada.
import { useState } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import HojaInferior from '../../../componentes/HojaInferior'
import { useSura } from '../../../estado/useSura'
import CollaresEncontradosLote from './3-3b-CollaresEncontrados'

export default function NumeroDeSerieLote() {
  const navegar = useNavigate()
  const { porNumeroDeSerie } = useSura((s) => s.loteNuevo)
  const setLoteCollarExtra = useSura((s) => s.setLoteCollarExtra)
  const [numero, setNumero] = useState(porNumeroDeSerie)
  const volver = () => navegar('/rebano/nuevo-lote/collares-encontrados', { replace: true })

  return (
    <>
      <CollaresEncontradosLote />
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
                setLoteCollarExtra(true)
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
