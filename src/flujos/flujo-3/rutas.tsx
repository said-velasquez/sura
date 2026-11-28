// Rutas del Flujo 3 (SCRUM-166): pestaña Offline, descargar y eliminar sectores.
import type { RouteObject } from 'react-router'

import SectoresGuardados from './descargar-sector/4-0-SectoresGuardados'
import DescargarSector from './descargar-sector/4-1-DescargarSector'
import ConfirmarEliminacion from './eliminar-sector/4-0-1-ConfirmarEliminacion'

/** Pantallas con Barra de pestañas. */
export const rutasFlujo3ConPestanas: RouteObject[] = [
  { path: 'offline', element: <SectoresGuardados /> },
  { path: 'offline/descargar', element: <DescargarSector /> },
  { path: 'offline/eliminar/:sectorId', element: <ConfirmarEliminacion /> },
]
