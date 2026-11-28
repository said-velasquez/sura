// 5.3 Confirmar eliminación - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.3 Confirmar eliminación - Potrero (424:4409)
//   5.3 Confirmar eliminación - Zona bloqueada (424:4603)
//   5.3 Confirmar eliminación - Ruta (424:4797)
// Al eliminar el potrero activo, el lote queda sin potrero (5.0, estado Sin potrero activo).
import { Navigate } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useZonaDeLaRuta, VOLVER_A_ZONAS } from './usarZona'

export default function ConfirmarEliminacion() {
  const zona = useZonaDeLaRuta()
  if (!zona) return <Navigate to={VOLVER_A_ZONAS} replace />

  const despues = zona.tipo === 'Potrero' ? '/zonas?estado=sin-potrero-activo' : VOLVER_A_ZONAS
  return (
    <PantallaVacia
      numero="5.3"
      nombre={`Confirmar eliminación - ${zona.tipo}`}
      estado={zona.nombre}
      botones={[
        { texto: 'Eliminar', tipo: 'Peligro', a: despues },
        { texto: 'Cancelar', tipo: 'Texto', a: VOLVER_A_ZONAS },
      ]}
    />
  )
}
