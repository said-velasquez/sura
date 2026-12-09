// 0.5 Alta 3 de 3 - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.5 Alta 3 de 3 - Buscando collares (420:4220)
// La búsqueda por Bluetooth se simula: salen L-01 y L-02 y, a los 1,8 s (como el "After delay" del
// prototipo), aparece el tercer collar y se pasa a 0.5b.
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import { FilaDeBotones } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'
import PantallaDeCollares from './PantallaDeCollares'

export default function AltaBuscandoCollares() {
  const navegar = useNavigate()
  const { collares } = useSura((s) => s.collaresAlta)
  const yaEncontrados = collares.filter((c) => c.apareceTrasMs === 0)
  const espera = Math.max(...collares.map((c) => c.apareceTrasMs))

  useEffect(() => {
    const temporizador = setTimeout(() => navegar('/alta/collares-encontrados', { replace: true }), espera)
    return () => clearTimeout(temporizador)
  }, [navegar, espera])

  return (
    <PantallaDeCollares
      estado={`BUSCANDO COLLARES - ${yaEncontrados.length} ENCONTRADOS`}
      collares={yaEncontrados}
      buscando
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/alta/lote')} />
          <Boton texto="Buscando…" estado="Desactivado" />
        </FilaDeBotones>
      }
    />
  )
}
