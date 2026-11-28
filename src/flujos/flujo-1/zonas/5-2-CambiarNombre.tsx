// 5.2 Cambiar nombre - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.2 Cambiar nombre - Potrero (424:4350)
//   5.2 Cambiar nombre - Zona bloqueada (424:4546)
//   5.2 Cambiar nombre - Ruta (424:4740)
import { Navigate } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useZonaDeLaRuta, VOLVER_A_ZONAS } from './usarZona'

export default function CambiarNombre() {
  const zona = useZonaDeLaRuta()
  if (!zona) return <Navigate to={VOLVER_A_ZONAS} replace />

  return (
    <PantallaVacia
      numero="5.2"
      nombre={`Cambiar nombre - ${zona.tipo}`}
      estado={zona.nombre}
      botones={[
        { texto: 'Guardar', a: VOLVER_A_ZONAS },
        { texto: 'Cancelar', tipo: 'Texto', a: VOLVER_A_ZONAS },
      ]}
    />
  )
}
