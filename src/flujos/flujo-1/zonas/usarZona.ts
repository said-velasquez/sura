// Zona de la ruta (/zonas/:zonaId/...). Su tipo (Potrero, Zona bloqueada o Ruta) decide
// qué versión de Figma se muestra en 5.1, 5.2 y 5.3.
import { useParams } from 'react-router'
import { useSura } from '../../../estado/useSura'

export function useZonaDeLaRuta() {
  const { zonaId } = useParams()
  return useSura((s) => s.zonas.find((z) => z.id === zonaId))
}

/** Vuelta a 5.0 con las zonas guardadas. */
export const VOLVER_A_ZONAS = '/zonas?estado=con-zonas'
