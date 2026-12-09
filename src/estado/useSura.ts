// Store global de Sura (Zustand).
// Lee los datos simulados de src/datos/ y guarda el estado de la app mientras está abierta.
// Los nombres alertaAbierta, alertaResuelta, loteCollarExtra y altaCollarExtra salen de las variables
// de la colección "Prototipo" del archivo de Figma (Lote/collarExtra y Alta/collarExtra; crearLote
// hace lo que en Figma hace Lote/creado).
import { create } from 'zustand'
import usuario from '../datos/usuario.json'
import lotes from '../datos/lotes.json'
import lideres from '../datos/lideres.json'
import alertas from '../datos/alertas.json'
import datosDeSectores from '../datos/sectores.json'
import zonas from '../datos/zonas.json'
import collaresAlta from '../datos/collares-alta.json'
import loteNuevo from '../datos/lote-nuevo.json'
import type { VistaDelMapa } from '../componentes/MapaDeFondo'

export type Usuario = typeof usuario
export type Lote = (typeof lotes)[number]
export type Lider = (typeof lideres)[number]
export type Alerta = (typeof alertas)[number]
export type Sector = (typeof datosDeSectores.sectores)[number]
export type Zona = (typeof zonas)[number]
export type CollaresAlta = typeof collaresAlta
export type LoteNuevo = typeof loteNuevo

/** Punto de la finca en el mapa del alta: longitud y latitud. */
export type Coordenadas = [number, number]

/** Punto sobre el mapa con las coordenadas de la pantalla de diseño (393 × 852), como en Figma. */
export type Punto = [number, number]
/** Zona bloqueada: franja pintada con el dedo de un punto a otro. */
export type Franja = { desde: Punto; hasta: Punto }
/** Lo que se dibuja en el modo edición (1.2 a 1.4) y todavía no se ha enviado a los collares. */
export type Borrador = { potrero: Punto[] | null; bloqueos: Franja[]; ruta: Punto[] }

/** Activa: los collares tienen la ruta. Pendiente de envío: guardada en el móvil sin cobertura. */
export type EstadoDeEnvio = 'Activa' | 'Pendiente de envío'
/** Zonas que ya se han enviado (o que esperan cobertura para enviarse). */
export type ZonasEnviadas = Borrador & { estado: EstadoDeEnvio }

const BORRADOR_VACIO: Borrador = { potrero: null, bloqueos: [], ruta: [] }

type EstadoDeSura = {
  // Datos simulados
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

  // Alta (0.3 a 0.6)
  /** Nombre de la finca (0.3). */
  nombreDeFinca: string
  setNombreDeFinca: (nombre: string) => void
  /** Punto de la finca en el mapa del alta; null mientras no está marcada. */
  fincaMarcada: Coordenadas | null
  setFincaMarcada: (punto: Coordenadas | null) => void
  /** Nombre del primer lote y número de animales (0.4). */
  primerLote: { nombre: string; animales: number }
  setPrimerLote: (lote: { nombre: string; animales: number }) => void
  /** En el alta se ha añadido un collar por su número de serie (0.5c). */
  altaCollarExtra: boolean
  setAltaCollarExtra: (extra: boolean) => void

  // Mapa
  /** Lote que se ve en el mapa y en Rebaño (por defecto, Lote Producción). */
  loteActivoId: string
  setLoteActivo: (id: string) => void
  /** Vista del mapa de fondo: la finca (por defecto) o el sector que se descarga en Offline. */
  vistaDelMapa: VistaDelMapa
  setVistaDelMapa: (vista: VistaDelMapa) => void

  // Modo edición (1.2 a 1.4)
  borrador: Borrador
  /** Estados anteriores del borrador, para Deshacer. */
  historialDelBorrador: Borrador[]
  /** Cambia el borrador y guarda el estado anterior para poder deshacerlo. */
  cambiarBorrador: (cambio: (borrador: Borrador) => Borrador) => void
  /** Deshacer: quita el último trazo o punto. */
  deshacer: () => void
  /** Descartar los cambios: borra la zona, los bloqueos y la ruta sin enviar. */
  descartarBorrador: () => void
  /** Zonas enviadas que se ven en 1.0 (null hasta el primer envío). */
  zonasEnviadas: ZonasEnviadas | null
  /** Termina el envío: el borrador pasa a zonas activas o pendientes de envío. */
  enviarBorrador: (estado: EstadoDeEnvio) => void
  /** Al recuperar la cobertura, las zonas pendientes se envían. */
  confirmarEnvioPendiente: () => void

  // Alertas
  /** Hay una alerta de fuga abierta: la pestaña Alertas muestra el contador y 2.2. */
  alertaAbierta: boolean
  /** La alerta se ha cerrado con "Ya lo encontré": Alertas muestra 2.1 con el arete encontrado. */
  alertaResuelta: boolean
  setAlertaAbierta: (abierta: boolean) => void
  setAlertaResuelta: (resuelta: boolean) => void

  // Añadir lote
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

  nombreDeFinca: usuario.finca,
  setNombreDeFinca: (nombreDeFinca) => set({ nombreDeFinca }),
  fincaMarcada: null,
  setFincaMarcada: (fincaMarcada) => set({ fincaMarcada }),
  primerLote: { nombre: lotes[0].nombre, animales: lotes[0].animales },
  // El primer lote del alta es Lote Producción: si se cambia el nombre o los animales, se ve en toda la app.
  setPrimerLote: (primerLote) =>
    set((s) => ({
      primerLote,
      lotes: s.lotes.map((l, i) => (i === 0 ? { ...l, nombre: primerLote.nombre, animales: primerLote.animales } : l)),
    })),
  altaCollarExtra: false,
  setAltaCollarExtra: (altaCollarExtra) => set({ altaCollarExtra }),

  loteActivoId: usuario.loteActivoPorDefecto,
  setLoteActivo: (loteActivoId) => set({ loteActivoId }),
  vistaDelMapa: 'finca',
  setVistaDelMapa: (vistaDelMapa) => set({ vistaDelMapa }),

  borrador: BORRADOR_VACIO,
  historialDelBorrador: [],
  cambiarBorrador: (cambio) =>
    set((s) => ({ borrador: cambio(s.borrador), historialDelBorrador: [...s.historialDelBorrador, s.borrador] })),
  deshacer: () =>
    set((s) =>
      s.historialDelBorrador.length
        ? { borrador: s.historialDelBorrador[s.historialDelBorrador.length - 1], historialDelBorrador: s.historialDelBorrador.slice(0, -1) }
        : {},
    ),
  descartarBorrador: () => set({ borrador: BORRADOR_VACIO, historialDelBorrador: [] }),
  zonasEnviadas: null,
  enviarBorrador: (estado) =>
    set((s) => ({ zonasEnviadas: { ...s.borrador, estado }, borrador: BORRADOR_VACIO, historialDelBorrador: [] })),
  confirmarEnvioPendiente: () =>
    set((s) => (s.zonasEnviadas?.estado === 'Pendiente de envío' ? { zonasEnviadas: { ...s.zonasEnviadas, estado: 'Activa' } } : {})),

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
