// Store global de Sura (Zustand).
// Lee los datos simulados de src/datos/ y guarda solo lo necesario para navegar entre pantallas.
// Los nombres alertaAbierta y alertaResuelta son los de las variables de la colección
// "Prototipo" del archivo de Figma. La lógica de cada flujo se programa en su historia (Sprint 3).
import { create } from 'zustand'
import usuario from '../datos/usuario.json'
import lotes from '../datos/lotes.json'
import lideres from '../datos/lideres.json'
import alertas from '../datos/alertas.json'
import datosDeSectores from '../datos/sectores.json'
import zonas from '../datos/zonas.json'
import collaresAlta from '../datos/collares-alta.json'

export type Usuario = typeof usuario
export type Lote = (typeof lotes)[number]
export type Lider = (typeof lideres)[number]
export type Alerta = (typeof alertas)[number]
export type Sector = (typeof datosDeSectores.sectores)[number]
export type Zona = (typeof zonas)[number]
export type CollaresAlta = typeof collaresAlta

type EstadoDeSura = {
  // Datos simulados (solo lectura)
  usuario: Usuario
  lotes: Lote[]
  lideres: Lider[]
  alertas: Alerta[]
  sectores: Sector[]
  ultimaSincronizacion: string
  zonas: Zona[]
  collaresAlta: CollaresAlta

  // Estado de navegación
  loteActivoId: string
  /** Hay una alerta de fuga abierta: la pestaña Alertas muestra el contador y 2.2. */
  alertaAbierta: boolean
  /** La alerta se ha cerrado con "Ya lo encontré": Alertas muestra 2.1 con el arete encontrado. */
  alertaResuelta: boolean
  setAlertaAbierta: (abierta: boolean) => void
  setAlertaResuelta: (resuelta: boolean) => void
}

export const useSura = create<EstadoDeSura>()((set) => ({
  usuario,
  lotes,
  lideres,
  alertas,
  sectores: datosDeSectores.sectores,
  ultimaSincronizacion: datosDeSectores.ultimaSincronizacion,
  zonas,
  collaresAlta,

  loteActivoId: usuario.loteActivoPorDefecto,
  alertaAbierta: false,
  alertaResuelta: false,
  setAlertaAbierta: (alertaAbierta) => set({ alertaAbierta }),
  setAlertaResuelta: (alertaResuelta) => set({ alertaResuelta }),
}))

/** Lote que se está viendo en el mapa (por defecto, Lote Producción). */
export const useLoteActivo = () => useSura((s) => s.lotes.find((l) => l.id === s.loteActivoId) ?? s.lotes[0])
