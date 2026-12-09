// 3.3 Añadir lote 2 de 2 - Buscando collares - SCRUM-202
// Figma (página App, fila "Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes"):
//   3.3 Añadir lote 2 de 2 - Buscando collares (487:4988)
// La búsqueda por Bluetooth se simula, como en 0.5: sale L-01 y, a los 1,8 s (el "After delay" del
// prototipo), aparece el segundo collar y se pasa a 3.3b.
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import { FilaDeBotones } from '../../../componentes/PantallaDeFormulario'
import { useSura } from '../../../estado/useSura'
import PantallaDeCollares from '../cuenta-y-alta/PantallaDeCollares'

export default function BuscandoCollares() {
  const navegar = useNavigate()
  const { collares } = useSura((s) => s.loteNuevo)
  const yaEncontrados = collares.filter((c) => c.apareceTrasMs === 0)
  const espera = Math.max(...collares.map((c) => c.apareceTrasMs))

  useEffect(() => {
    const temporizador = setTimeout(() => navegar('/rebano/nuevo-lote/collares-encontrados', { replace: true }), espera)
    return () => clearTimeout(temporizador)
  }, [navegar, espera])

  return (
    <PantallaDeCollares
      paso={{ paso: 2, total: 2 }}
      numeroDeSerie="/rebano/nuevo-lote/numero-de-serie"
      estado={`BUSCANDO COLLARES - ${yaEncontrados.length} ${yaEncontrados.length === 1 ? 'ENCONTRADO' : 'ENCONTRADOS'}`}
      collares={yaEncontrados}
      buscando
      acciones={
        <FilaDeBotones>
          <Boton tipo="Secundario" texto="Atrás" onClick={() => navegar('/rebano/nuevo-lote')} />
          <Boton texto="Buscando…" estado="Desactivado" />
        </FilaDeBotones>
      }
    />
  )
}
