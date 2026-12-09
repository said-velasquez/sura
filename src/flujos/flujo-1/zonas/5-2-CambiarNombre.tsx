// 5.2 Cambiar nombre - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.2 Cambiar nombre - Potrero (424:4350)
//   5.2 Cambiar nombre - Zona bloqueada (424:4546)
//   5.2 Cambiar nombre - Ruta (424:4740)
// "Guardar" cambia el nombre, que se ve en Zonas y en el mapa, y vuelve a 5.0.
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import SobreLaPantalla from '../../../app/SobreLaPantalla'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import HojaInferior from '../../../componentes/HojaInferior'
import { useSura } from '../../../estado/useSura'
import Zonas from './5-0-Zonas'
import { useZonaDeLaRuta } from './usarZona'

const etiqueta = {
  Potrero: 'Nombre del potrero',
  'Zona bloqueada': 'Nombre de la zona bloqueada',
  Ruta: 'Nombre de la ruta',
}

export default function CambiarNombre() {
  const navegar = useNavigate()
  const cambiarNombreDeZona = useSura((s) => s.cambiarNombreDeZona)
  const { lote, clave, zona, volver } = useZonaDeLaRuta()
  const [nombre, setNombre] = useState(zona?.nombre ?? '')
  if (!lote || !zona) return <Navigate to={volver} replace />

  const cerrar = () => navegar(volver, { replace: true })
  const guardar = () => {
    cambiarNombreDeZona(lote.id, clave, nombre.trim())
    cerrar()
  }

  return (
    <Zonas loteId={lote.id}>
      <SobreLaPantalla>
        <HojaInferior
          titulo="Cambiar nombre"
          onCerrar={cerrar}
          acciones={
            <>
              <Boton tipo="Secundario" texto="Cancelar" onClick={cerrar} />
              <Boton texto="Guardar" estado={nombre.trim() ? 'Por defecto' : 'Desactivado'} onClick={guardar} />
            </>
          }
        >
          <CampoDeTexto
            etiqueta={etiqueta[zona.tipo]}
            valor={nombre}
            onCambiar={setNombre}
            ayuda="Así aparecerá en el mapa y en Zonas."
            autoFocus
            autoComplete="off"
          />
        </HojaInferior>
      </SobreLaPantalla>
    </Zonas>
  )
}
