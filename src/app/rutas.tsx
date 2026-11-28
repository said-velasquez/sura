// Rutas de la app. Las pantallas de cada flujo se añaden desde su carpeta en src/flujos/.
import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import LayoutMovil from './LayoutMovil'
import ConPestanas from './ConPestanas'
import PantallaVacia from './PantallaVacia'
import { rutasFlujo1ConPestanas, rutasFlujo1SinPestanas } from '../flujos/flujo-1/rutas'

export const rutas: RouteObject[] = [
  {
    element: <LayoutMovil />,
    children: [
      ...rutasFlujo1SinPestanas,
      {
        element: <ConPestanas />,
        children: [
          ...rutasFlujo1ConPestanas,
          { path: 'alertas', element: <PantallaVacia nombre="Alertas" botones={[]} /> },
          { path: 'offline', element: <PantallaVacia nombre="Offline" botones={[]} /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
