// 5.1 Opciones de una zona - SCRUM-168
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona:
//   5.1 Opciones - Potrero (424:4276)
//   5.1 Opciones - Zona bloqueada (424:4473)
//   5.1 Opciones - Ruta (424:4667)
import { Navigate } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'
import { useZonaDeLaRuta, VOLVER_A_ZONAS } from './usarZona'

export default function OpcionesDeZona() {
  const zona = useZonaDeLaRuta()
  if (!zona) return <Navigate to={VOLVER_A_ZONAS} replace />

  return (
    <PantallaVacia
      numero="5.1"
      nombre={`Opciones - ${zona.tipo}`}
      estado={zona.nombre}
      botones={[
        { texto: 'Ver en el mapa', tipo: 'Secundario', a: '/mapa?estado=zonas-activas' },
        { texto: 'Cambiar nombre', tipo: 'Secundario', a: `/zonas/${zona.id}/nombre` },
        { texto: 'Editar forma', tipo: 'Secundario', a: '/editar/poligono?estado=trazado' },
        { texto: 'Eliminar', tipo: 'Secundario', a: `/zonas/${zona.id}/eliminar` },
        { texto: 'Cancelar', tipo: 'Texto', a: VOLVER_A_ZONAS },
      ]}
    />
  )
}
