// Rutas de la app. Las pantallas de cada flujo se añaden desde su carpeta en src/flujos/.
import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import LayoutMovil from './LayoutMovil'
import ConPestanas from './ConPestanas'
import PantallaVacia from './PantallaVacia'

export const rutas: RouteObject[] = [
  {
    element: <LayoutMovil />,
    children: [
      { index: true, element: <Navigate to="/mapa" replace /> },
      {
        element: <ConPestanas />,
        children: [
          { path: 'mapa', element: <PantallaVacia nombre="Mapa" botones={[]} /> },
          { path: 'alertas', element: <PantallaVacia nombre="Alertas" botones={[]} /> },
          { path: 'rebano', element: <PantallaVacia nombre="Rebaño" botones={[]} /> },
          { path: 'zonas', element: <PantallaVacia nombre="Zonas" botones={[]} /> },
          { path: 'offline', element: <PantallaVacia nombre="Offline" botones={[]} /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
