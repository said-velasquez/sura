// Zona de la ruta (/zonas/:loteId/:clave/...). Su tipo (Potrero, Zona bloqueada o Ruta) decide
// qué versión de Figma se muestra en 5.1, 5.2 y 5.3.
import { useParams } from 'react-router'
import { useSura } from '../../../estado/useSura'
import { zonaDeLaClave } from '../../../estado/zonas'

export function useZonaDeLaRuta() {
  const { loteId = '', clave = '' } = useParams()
  const lote = useSura((s) => s.lotes.find((l) => l.id === loteId))
  const zonas = useSura((s) => s.zonasPorLote[loteId])
  const zona = zonaDeLaClave(zonas, clave)
  return { lote, zonas, clave, zona, volver: `/zonas?lote=${loteId}` }
}

/** "del Lote Producción" o "del lote Vacas Secas". */
export function delLote(nombre: string) {
  return nombre.startsWith('Lote ') ? `del ${nombre}` : `del lote ${nombre}`
}

/** "El Lote Producción" o "El lote Vacas Secas". */
export function elLote(nombre: string) {
  return nombre.startsWith('Lote ') ? `El ${nombre}` : `El lote ${nombre}`
}
