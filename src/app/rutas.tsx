// Rutas de la app. Las pantallas de cada flujo se añaden desde su carpeta en src/flujos/.
// El arranque, la cuenta y el alta se ven siempre; el resto, solo con la sesión abierta (SCRUM-219).
import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import LayoutMovil from './LayoutMovil'
import ConPestanas from './ConPestanas'
import ConSesion from './ConSesion'
import { rutasFlujo1ConPestanas, rutasFlujo1DeArranque, rutasFlujo1SinPestanas } from '../flujos/flujo-1/rutas'
import { rutasFlujo2ConPestanas } from '../flujos/flujo-2/rutas'
import { rutasFlujo3ConPestanas } from '../flujos/flujo-3/rutas'

export const rutas: RouteObject[] = [
  {
    element: <LayoutMovil />,
    children: [
      ...rutasFlujo1DeArranque,
      {
        element: <ConSesion />,
        children: [
          ...rutasFlujo1SinPestanas,
          {
            element: <ConPestanas />,
            children: [...rutasFlujo1ConPestanas, ...rutasFlujo2ConPestanas, ...rutasFlujo3ConPestanas],
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
