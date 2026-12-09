// Store global de Sura (Zustand).
// Lee los datos simulados de src/datos/ y guarda solo lo necesario para navegar entre pantallas.
// Los nombres alertaAbierta, alertaResuelta y loteCollarExtra salen de las variables de la colección
// "Prototipo" del archivo de Figma (loteCollarExtra es Lote/collarExtra; crearLote hace lo que en
// Figma hace Lote/creado). La lógica de cada flujo se programa en su historia (Sprint 3).
import { create } from 'zustand'
import usuario from '../datos/usuario.json'
import lotes from '../datos/lotes.json'
import lideres from '../datos/lideres.json'
import alertas from '../datos/alertas.json'
import datosDeSectores from '../datos/sectores.json'
import zonas from '../datos/zonas.json'
import collaresAlta from '../datos/collares-alta.json'
import loteNuevo from '../datos/lote-nuevo.json'

export type Usuario = typeof usuario
export type Lote = (typeof lotes)[number]
export type Lider = (typeof lideres)[number]
export type Alerta = (typeof alertas)[number]
export type Sector = (typeof datosDeSectores.sectores)[number]
export type Zona = (typeof zonas)[number]
export type CollaresAlta = typeof collaresAlta
export type LoteNuevo = typeof loteNuevo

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
  /** Lote que se crea en Añadir lote (Novillas) y sus collares. */
  loteNuevo: LoteNuevo

  // Estado de navegación
  loteActivoId: string
  /** Hay una alerta de fuga abierta: la pestaña Alertas muestra el contador y 2.2. */
  alertaAbierta: boolean
  /** La alerta se ha cerrado con "Ya lo encontré": Alertas muestra 2.1 con el arete encontrado. */
  alertaResuelta: boolean
  setAlertaAbierta: (abierta: boolean) => void
  setAlertaResuelta: (resuelta: boolean) => void
  /** En Añadir lote se ha añadido el tercer collar por su número de serie (3.3c). */
  loteCollarExtra: boolean
  setLoteCollarExtra: (extra: boolean) => void
  /** "Vincular" en 3.3b: añade Novillas a la lista de lotes (una sola vez) con 2 o 3 líderes. */
  crearLote: () => void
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
  loteNuevo,

  loteActivoId: usuario.loteActivoPorDefecto,
  alertaAbierta: false,
  alertaResuelta: false,
  setAlertaAbierta: (alertaAbierta) => set({ alertaAbierta }),
  setAlertaResuelta: (alertaResuelta) => set({ alertaResuelta }),
  loteCollarExtra: false,
  setLoteCollarExtra: (loteCollarExtra) => set({ loteCollarExtra }),
  crearLote: () =>
    set((s) => {
      if (s.lotes.some((l) => l.id === loteNuevo.lote.id)) return { loteCollarExtra: false }
      const lideres = loteNuevo.collares.length + (s.loteCollarExtra ? 1 : 0)
      return { lotes: [...s.lotes, { ...loteNuevo.lote, lideres }], loteCollarExtra: false }
    }),
}))

/** Lote que se está viendo en el mapa (por defecto, Lote Producción). */
export const useLoteActivo = () => useSura((s) => s.lotes.find((l) => l.id === s.loteActivoId) ?? s.lotes[0])
