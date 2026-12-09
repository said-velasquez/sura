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
import collaresAlta from '../datos/collares-alta.json'
import loteNuevo from '../datos/lote-nuevo.json'
import type { VistaDelMapa } from '../componentes/MapaDeFondo'
import { horaActual, nombrarZonas, type ClaveDeZona, type EstadoDeEnvio, type ZonasDelLote } from './zonas'

export type { EstadoDeEnvio, ZonasDelLote } from './zonas'

export type Usuario = typeof usuario
export type Lote = (typeof lotes)[number]
export type Lider = (typeof lideres)[number]
export type Alerta = (typeof alertas)[number]
/** Sector de la finca para ver sin cobertura (4.0 y 4.1). */
export type Sector = {
  id: string
  nombre: string
  tamanoMB: number
  /** Detalle de la Tarjeta de sector tras el tamaño ("guardado el 19 oct" o "descargado hoy"). */
  guardado: string | null
  estado: 'Descargado' | 'Sin descargar'
}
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


const BORRADOR_VACIO: Borrador = { potrero: null, bloqueos: [], ruta: [] }

type EstadoDeSura = {
  // Datos simulados
  usuario: Usuario
  lotes: Lote[]
  lideres: Lider[]
  alertas: Alerta[]
  sectores: Sector[]
  ultimaSincronizacion: string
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
  /** Cuánto se mueve el mapa, en px de la pantalla (1.5 lo centra en el pin). */
  desplazamientoDelMapa: Punto
  setDesplazamientoDelMapa: (desplazamiento: Punto) => void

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
  /** Zonas enviadas de cada lote, por id del lote (vacío hasta el primer envío). Se ven en 1.0 y en Zonas. */
  zonasPorLote: Record<string, ZonasDelLote>
  /** Termina el envío: el borrador pasa a ser las zonas del lote activo, con sus nombres. */
  enviarBorrador: (estado: EstadoDeEnvio) => void
  /** Al recuperar la cobertura, las zonas pendientes se envían. */
  confirmarEnvioPendiente: () => void
  /** Zonas (5.1): "Editar forma" o "Dibujar" abre el modo edición del lote con lo que se conserva. */
  editarZonas: (loteId: string, borrador: Borrador) => void
  /** Zonas (5.2): cambia el nombre de una zona. */
  cambiarNombreDeZona: (loteId: string, clave: ClaveDeZona, nombre: string) => void
  /** Zonas (5.3): elimina una zona. Sin potrero, el lote también pierde su ruta. */
  eliminarZona: (loteId: string, clave: ClaveDeZona) => void

  // Alertas
  /** Hay una alerta de fuga abierta: la pestaña Alertas muestra el contador y 2.2. */
  alertaAbierta: boolean
  /** La alerta se ha cerrado con "Ya lo encontré": Alertas muestra 2.1 con el arete encontrado. */
  alertaResuelta: boolean
  /** El aviso 1.0.1 está abierto encima de la pantalla en la que se esté. */
  avisoDeFugaVisible: boolean
  /** La fuga simulada ya ha ocurrido (solo ocurre una vez). */
  alertaDisparada: boolean
  /** 1.0 muestra "Aviso cerrado" tras "Ya lo encontré", hasta que se sale del mapa. */
  avisoCerradoVisible: boolean
  /** El Arete #405 pierde la conexión: se abre la alerta y su aviso. */
  abrirAlertaDeFuga: () => void
  /** "Cerrar" o "Ver dónde buscarlo" en 1.0.1: el aviso se cierra y la alerta sigue abierta. */
  cerrarAvisoDeFuga: () => void
  /** "Ya lo encontré" en 1.5: la alerta queda resuelta. */
  resolverAlerta: () => void
  ocultarAvisoCerrado: () => void

  // Offline (4.0 y 4.1)
  /** Sector que se descarga en 4.1 (Sector Alta Montaña, 85 MB). */
  sectorParaDescargar: string
  /** Sector recién descargado: 4.0 muestra su aviso de Éxito hasta que se sale de Offline. */
  sectorDescargado: string | null
  /** Al llegar al 100 % en 4.1: el sector queda descargado con el nombre que se le ha puesto. */
  descargarSector: (id: string, nombre: string) => void
  /** "Eliminar" en 4.0.1: el sector sale de la lista y se puede volver a descargar. */
  eliminarSector: (id: string) => void
  ocultarAvisoDeDescarga: () => void

  // Añadir lote
  /** Nombre y animales del lote que se está creando (3.2); por defecto, Novillas con 30. */
  loteEnCreacion: { nombre: string; animales: number }
  setLoteEnCreacion: (lote: { nombre: string; animales: number }) => void
  /** "Añadir lote" en 3.0: empieza un lote nuevo con los valores por defecto. */
  empezarLoteNuevo: () => void
  /** En Añadir lote se ha añadido el tercer collar por su número de serie (3.3c). */
  loteCollarExtra: boolean
  setLoteCollarExtra: (extra: boolean) => void
  /** "Vincular" en 3.3b: añade el lote nuevo a la lista de lotes con 2 o 3 líderes. */
  crearLote: () => void
}

export const useSura = create<EstadoDeSura>()((set) => ({
  usuario,
  lotes,
  lideres,
  alertas,
  sectores: datosDeSectores.sectores as Sector[],
  ultimaSincronizacion: datosDeSectores.ultimaSincronizacion,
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
  desplazamientoDelMapa: [0, 0],
  setDesplazamientoDelMapa: (desplazamientoDelMapa) => set({ desplazamientoDelMapa }),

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
  zonasPorLote: {},
  enviarBorrador: (estado) =>
    set((s) => {
      const { borrador } = s
      const nombres = nombrarZonas(s.zonasPorLote[s.loteActivoId], borrador)
      const zonas: ZonasDelLote = {
        potrero: borrador.potrero && { nombre: nombres.potrero, puntos: borrador.potrero },
        bloqueos: borrador.bloqueos.map((franja, i) => ({ nombre: nombres.bloqueos[i], franja })),
        ruta: borrador.ruta.length ? { nombre: nombres.ruta, puntos: borrador.ruta } : null,
        estado,
        hora: horaActual(),
      }
      return { zonasPorLote: { ...s.zonasPorLote, [s.loteActivoId]: zonas }, borrador: BORRADOR_VACIO, historialDelBorrador: [] }
    }),
  confirmarEnvioPendiente: () =>
    set((s) => ({
      zonasPorLote: Object.fromEntries(
        Object.entries(s.zonasPorLote).map(([id, z]) => [id, z.estado === 'Pendiente de envío' ? { ...z, estado: 'Activa' } : z]),
      ),
    })),
  editarZonas: (loteActivoId, borrador) => set({ loteActivoId, borrador, historialDelBorrador: [] }),
  cambiarNombreDeZona: (loteId, clave, nombre) =>
    set((s) => {
      const z = s.zonasPorLote[loteId]
      if (!z) return {}
      const cambiadas: ZonasDelLote =
        clave === 'potrero'
          ? { ...z, potrero: z.potrero && { ...z.potrero, nombre } }
          : clave === 'ruta'
            ? { ...z, ruta: z.ruta && { ...z.ruta, nombre } }
            : { ...z, bloqueos: z.bloqueos.map((b, i) => (`bloqueo-${i}` === clave ? { ...b, nombre } : b)) }
      return { zonasPorLote: { ...s.zonasPorLote, [loteId]: cambiadas } }
    }),
  eliminarZona: (loteId, clave) =>
    set((s) => {
      const z = s.zonasPorLote[loteId]
      if (!z) return {}
      const sinLaZona: ZonasDelLote =
        clave === 'potrero'
          ? { ...z, potrero: null, ruta: null }
          : clave === 'ruta'
            ? { ...z, ruta: null }
            : { ...z, bloqueos: z.bloqueos.filter((_, i) => `bloqueo-${i}` !== clave) }
      return { zonasPorLote: { ...s.zonasPorLote, [loteId]: sinLaZona } }
    }),

  alertaAbierta: false,
  alertaResuelta: false,
  avisoDeFugaVisible: false,
  alertaDisparada: false,
  avisoCerradoVisible: false,
  abrirAlertaDeFuga: () =>
    set({ alertaAbierta: true, alertaResuelta: false, avisoDeFugaVisible: true, alertaDisparada: true, avisoCerradoVisible: false }),
  cerrarAvisoDeFuga: () => set({ avisoDeFugaVisible: false }),
  resolverAlerta: () => set({ alertaAbierta: false, alertaResuelta: true, avisoDeFugaVisible: false, avisoCerradoVisible: true }),
  ocultarAvisoCerrado: () => set({ avisoCerradoVisible: false }),

  sectorParaDescargar: datosDeSectores.sectorParaDescargar,
  sectorDescargado: null,
  descargarSector: (id, nombre) =>
    set((s) => ({
      sectores: s.sectores.map((x) =>
        x.id === id ? { ...x, nombre, estado: 'Descargado' as const, guardado: 'descargado hoy' } : x,
      ),
      sectorDescargado: id,
    })),
  eliminarSector: (id) =>
    set((s) => ({
      sectores: s.sectores.map((x) => {
        if (x.id !== id) return x
        const original = datosDeSectores.sectores.find((o) => o.id === id)
        return { ...x, nombre: original?.nombre ?? x.nombre, estado: 'Sin descargar' as const, guardado: null }
      }),
      sectorDescargado: null,
    })),
  ocultarAvisoDeDescarga: () => set({ sectorDescargado: null }),

  loteEnCreacion: { nombre: loteNuevo.lote.nombre, animales: loteNuevo.lote.animales },
  setLoteEnCreacion: (loteEnCreacion) => set({ loteEnCreacion }),
  empezarLoteNuevo: () =>
    set({ loteEnCreacion: { nombre: loteNuevo.lote.nombre, animales: loteNuevo.lote.animales }, loteCollarExtra: false }),
  loteCollarExtra: false,
  setLoteCollarExtra: (loteCollarExtra) => set({ loteCollarExtra }),
  crearLote: () =>
    set((s) => {
      // El id sale del nombre ("Novillas" -> "novillas"); si ya existe, se numera.
      const base =
        s.loteEnCreacion.nombre
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'lote'
      let id = base
      for (let n = 2; s.lotes.some((l) => l.id === id); n++) id = `${base}-${n}`
      const lideres = loteNuevo.collares.length + (s.loteCollarExtra ? 1 : 0)
      return { lotes: [...s.lotes, { id, ...s.loteEnCreacion, lideres }], loteCollarExtra: false }
    }),
}))

/** Lote que se está viendo en el mapa (por defecto, Lote Producción). */
export const useLoteActivo = () => useSura((s) => s.lotes.find((l) => l.id === s.loteActivoId) ?? s.lotes[0])
