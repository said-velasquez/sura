// Store global de Sura (Zustand).
// Lee los datos simulados de src/datos/ y guarda el estado de la app mientras está abierta.
// Los nombres alertaAbierta, alertaResuelta, loteCollarExtra y altaCollarExtra salen de las variables
// de la colección "Prototipo" del archivo de Figma (Lote/collarExtra y Alta/collarExtra; crearLote
// hace lo que en Figma hace Lote/creado).
import { create } from 'zustand'
import usuario from '../datos/usuario.json'
import datosDeCuenta from '../datos/cuenta.json'
import lotes from '../datos/lotes.json'
import lideres from '../datos/lideres.json'
import alertas from '../datos/alertas.json'
import datosDeSectores from '../datos/sectores.json'
import collaresAlta from '../datos/collares-alta.json'
import loteNuevo from '../datos/lote-nuevo.json'
import type { Coordenadas } from './mapa'
import { horaActual, nombrarZonas, type ClaveDeZona, type EstadoDeEnvio, type FormaDeBloqueo, type ZonasDelLote } from './zonas'

export type { EstadoDeEnvio, FormaDeBloqueo, ZonasDelLote } from './zonas'
export type { Coordenadas, Punto } from './mapa'

export type Usuario = typeof usuario
export type Lote = (typeof lotes)[number]
/**
 * Líder con collar. Se identifica por su lote y su nombre (SCRUM-220): L-01 existe en cada lote.
 * vinculando: collar recién añadido por número de serie, que aún no tiene aretes.
 */
export type Lider = Omit<(typeof lideres)[number], 'senal'> & { senal: string; vinculando?: boolean }
export type Alerta = (typeof alertas)[number]
/** Sector de la finca para ver sin cobertura (4.0 y 4.1). */
export type Sector = {
  id: string
  nombre: string
  tamanoMB: number
  /** Detalle de la Tarjeta de sector tras el tamaño ("guardado el 19 oct" o "descargado hoy"). */
  guardado: string | null
  estado: 'Descargado' | 'Sin descargar'
  /** Lotes y recuadro libre que se eligieron en 4.1 (SCRUM-218), para saber si ya está descargado. */
  seleccion?: string
}
export type CollaresAlta = typeof collaresAlta
export type LoteNuevo = typeof loteNuevo

/**
 * Lo que se dibuja en el modo edición (1.2 a 1.4) y todavía no se ha enviado a los collares, en
 * coordenadas del terreno (SCRUM-213): se queda en su sitio aunque se mueva el mapa.
 * Cada zona bloqueada es un polígono marcado punto a punto (SCRUM-217); la que se está marcando y
 * aún no se ha cerrado va aparte, en bloqueoEnCurso. Cada zona terminada guarda si es un área o una
 * línea.
 */
export type Bloqueo = { puntos: Coordenadas[]; forma: FormaDeBloqueo }

export type Borrador = {
  potrero: Coordenadas[] | null
  bloqueos: Bloqueo[]
  bloqueoEnCurso: Coordenadas[]
  ruta: Coordenadas[]
}


/**
 * Líderes de un lote con sus aretes repartidos (SCRUM-220): los aretes son los animales menos los
 * líderes, repartidos entre los collares que no se están vinculando. Si el reparto de los datos
 * simulados ya suma eso, se deja tal cual (40, 39 y 38 en Lote Producción); si no, se reparte a
 * partes iguales y lo que sobra va a los primeros.
 */
export function lideresDelLote(lote: Lote, todos: Lider[]): Lider[] {
  const delLote = todos.filter((l) => l.lote === lote.id)
  const conAretes = delLote.filter((l) => !l.vinculando)
  if (conAretes.length === 0) return delLote
  const total = Math.max(0, lote.animales - lote.lideres)
  if (conAretes.reduce((suma, l) => suma + l.aretes, 0) === total) return delLote
  const base = Math.floor(total / conAretes.length)
  const resto = total % conAretes.length
  let i = 0
  return delLote.map((l) => (l.vinculando ? l : { ...l, aretes: base + (i++ < resto ? 1 : 0) }))
}

const BORRADOR_VACIO: Borrador = { potrero: null, bloqueos: [], bloqueoEnCurso: [], ruta: [] }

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

  // Cuenta y sesión (0.1, 0.2 y 0.7, SCRUM-219)
  /** Nombre y correo de la cuenta: los de 0.2 al crearla, o el correo con el que se entra en 0.1. */
  cuenta: { nombre: string; correo: string }
  setCuenta: (cuenta: { nombre: string; correo: string }) => void
  /**
   * Hay sesión. Empieza abierta (los datos simulados ya existen); "Cerrar sesión" en 0.7 la cierra y
   * entonces las pantallas de dentro llevan a 0.1, y el aviso de fuga no sale.
   */
  sesionAbierta: boolean
  /** Entrar (0.1) o crear la cuenta (0.2). */
  abrirSesion: () => void
  /** "Cerrar sesión" (0.7): descarta lo que se estaba dibujando; lotes, zonas y sectores se quedan. */
  cerrarSesion: () => void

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

  // Modo edición (1.2 a 1.4)
  borrador: Borrador
  /** Estados anteriores del borrador, para Deshacer. */
  historialDelBorrador: Borrador[]
  /** Cambia el borrador y guarda el estado anterior para poder deshacerlo. */
  cambiarBorrador: (cambio: (borrador: Borrador) => Borrador) => void
  /** Deshacer: quita el último trazo o punto. */
  deshacer: () => void
  /** Deshacer en 1.4: quita solo el último punto de la ruta (nunca una zona bloqueada ni el potrero). */
  quitarPuntoDeRuta: () => void
  /** Descarta la zona bloqueada que se está marcando, sin dejar sus puntos en el historial. */
  descartarBloqueoEnCurso: () => void
  /**
   * Al salir de 1.3 (Siguiente, Polígono o Ruta) con una zona bloqueada a medias: con dos puntos o más
   * se queda como línea; con uno, se descarta.
   */
  terminarBloqueoEnCurso: () => void
  /** Descartar los cambios: borra la zona, los bloqueos y la ruta sin enviar. */
  descartarBorrador: () => void
  /** El borrador viene de "Nuevo potrero": al enviarlo, el potrero y su ruta llevan un nombre nuevo. */
  nuevoPotrero: boolean
  /** "Nuevo potrero" en 1.0: empieza un borrador vacío para un potrero nuevo. */
  empezarNuevoPotrero: () => void
  /** Zonas enviadas de cada lote, por id del lote (vacío hasta el primer envío). Se ven en 1.0 y en Zonas. */
  zonasPorLote: Record<string, ZonasDelLote>
  /** Termina el envío: el borrador pasa a ser las zonas del lote activo, con sus nombres. */
  enviarBorrador: (estado: EstadoDeEnvio) => void
  /** Al recuperar la cobertura, las zonas pendientes se envían. */
  confirmarEnvioPendiente: () => void
  /** Zonas (5.0): "Dibujar", en un lote sin potrero, abre el modo edición del lote con lo que se conserva. */
  editarZonas: (loteId: string, borrador: Partial<Borrador>) => void
  /**
   * Zonas (5.4 y 5.5): guarda la forma nueva de una zona, con su nombre, y la hora del envío. Si al
   * cambiar el potrero el final de la ruta queda fuera, la pantalla pasa la ruta con el final movido.
   */
  guardarZona: (loteId: string, clave: ClaveDeZona, puntos: Coordenadas[], estado: EstadoDeEnvio, ruta?: Coordenadas[]) => void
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
  /** Sector recién descargado: 4.0 muestra su aviso de Éxito hasta que se sale de Offline. */
  sectorDescargado: string | null
  /**
   * Al llegar al 100 % en 4.1: se guarda un sector nuevo con el nombre que se le ha puesto, lo que
   * suman los lotes elegidos y el recuadro libre, y la selección (SCRUM-218).
   */
  descargarSector: (sector: { nombre: string; tamanoMB: number; seleccion: string }) => void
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
  lideres: lideres as Lider[],
  alertas,
  sectores: datosDeSectores.sectores as Sector[],
  ultimaSincronizacion: datosDeSectores.ultimaSincronizacion,
  collaresAlta,
  loteNuevo,

  cuenta: { nombre: usuario.nombre, correo: datosDeCuenta.correo },
  setCuenta: (cuenta) => set({ cuenta }),
  sesionAbierta: true,
  abrirSesion: () => set({ sesionAbierta: true }),
  cerrarSesion: () =>
    set({ sesionAbierta: false, borrador: BORRADOR_VACIO, historialDelBorrador: [], nuevoPotrero: false, avisoDeFugaVisible: false }),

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
  // El collar extra del alta (SCRUM-220) es un cuarto líder de Lote Producción: cuenta en el lote,
  // en el mapa, en 3.1 y en el envío.
  setAltaCollarExtra: (altaCollarExtra) =>
    set((s) => {
      const id = s.lotes[0].id
      const extra = collaresAlta.liderPorNumeroDeSerie
      const sinExtra = s.lideres.filter((l) => !(l.lote === id && l.id === extra.id))
      return {
        altaCollarExtra,
        lotes: s.lotes.map((l, i) => (i === 0 ? { ...l, lideres: collaresAlta.collares.length + (altaCollarExtra ? 1 : 0) } : l)),
        lideres: altaCollarExtra ? [...sinExtra, { ...extra, lote: id }] : sinExtra,
      }
    }),

  loteActivoId: usuario.loteActivoPorDefecto,
  setLoteActivo: (loteActivoId) => set({ loteActivoId }),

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
  quitarPuntoDeRuta: () =>
    set((s) => {
      const { borrador: antes, historialDelBorrador: historial } = s
      if (!antes.ruta.length) return {}
      const borrador = { ...antes, ruta: antes.ruta.slice(0, -1) }
      // Si el último estado guardado es justo el de antes de ese punto, sale del historial; si no (se
      // tocó otra zona después), el historial se queda como está.
      const ultimo = historial.at(-1)
      const eraElAnterior =
        ultimo &&
        ultimo.potrero === antes.potrero &&
        ultimo.bloqueos === antes.bloqueos &&
        ultimo.bloqueoEnCurso.length === 0 &&
        ultimo.ruta.length === borrador.ruta.length
      return { borrador, historialDelBorrador: eraElAnterior ? historial.slice(0, -1) : historial }
    }),
  descartarBloqueoEnCurso: () =>
    set((s) => {
      if (!s.borrador.bloqueoEnCurso.length) return {}
      const borrador = { ...s.borrador, bloqueoEnCurso: [] }
      // Del historial salen los puntos de esa zona (los últimos estados) y el de justo antes de
      // empezarla, que es igual al que queda: Deshacer vuelve a lo que había antes de empezarla.
      const historialDelBorrador = [...s.historialDelBorrador]
      while (historialDelBorrador.at(-1)?.bloqueoEnCurso.length) historialDelBorrador.pop()
      const ultimo = historialDelBorrador.at(-1)
      if (ultimo && ultimo.potrero === borrador.potrero && ultimo.bloqueos === borrador.bloqueos && ultimo.ruta === borrador.ruta)
        historialDelBorrador.pop()
      return { borrador, historialDelBorrador }
    }),
  terminarBloqueoEnCurso: () => {
    const { borrador, cambiarBorrador, descartarBloqueoEnCurso } = useSura.getState()
    if (borrador.bloqueoEnCurso.length < 2) {
      descartarBloqueoEnCurso()
      return
    }
    cambiarBorrador((b) => ({ ...b, bloqueos: [...b.bloqueos, { puntos: b.bloqueoEnCurso, forma: 'Línea' }], bloqueoEnCurso: [] }))
  },
  descartarBorrador: () => set({ borrador: BORRADOR_VACIO, historialDelBorrador: [], nuevoPotrero: false }),
  nuevoPotrero: false,
  empezarNuevoPotrero: () => set({ borrador: BORRADOR_VACIO, historialDelBorrador: [], nuevoPotrero: true }),
  zonasPorLote: {},
  enviarBorrador: (estado) =>
    set((s) => {
      const { borrador } = s
      const nombres = nombrarZonas(s.zonasPorLote[s.loteActivoId], borrador, s.nuevoPotrero)
      const zonas: ZonasDelLote = {
        potrero: borrador.potrero && { nombre: nombres.potrero, puntos: borrador.potrero },
        bloqueos: borrador.bloqueos.map(({ puntos, forma }, i) => ({ nombre: nombres.bloqueos[i], puntos, forma })),
        ruta: borrador.ruta.length ? { nombre: nombres.ruta, puntos: borrador.ruta } : null,
        estado,
        hora: horaActual(),
        potrerosCreados: nombres.potrerosCreados,
      }
      return {
        zonasPorLote: { ...s.zonasPorLote, [s.loteActivoId]: zonas },
        borrador: BORRADOR_VACIO,
        historialDelBorrador: [],
        nuevoPotrero: false,
      }
    }),
  confirmarEnvioPendiente: () =>
    set((s) => ({
      zonasPorLote: Object.fromEntries(
        Object.entries(s.zonasPorLote).map(([id, z]) => [id, z.estado === 'Pendiente de envío' ? { ...z, estado: 'Activa' } : z]),
      ),
    })),
  editarZonas: (loteActivoId, borrador) =>
    set({ loteActivoId, borrador: { ...BORRADOR_VACIO, ...borrador }, historialDelBorrador: [], nuevoPotrero: false }),
  guardarZona: (loteId, clave, puntos, estado, ruta) =>
    set((s) => {
      const z = s.zonasPorLote[loteId]
      if (!z) return {}
      const cambiadas: ZonasDelLote = {
        ...z,
        potrero: clave === 'potrero' && z.potrero ? { ...z.potrero, puntos } : z.potrero,
        bloqueos: z.bloqueos.map((b, i) => (`bloqueo-${i}` === clave ? { ...b, puntos } : b)),
        ruta: z.ruta && (clave === 'ruta' ? { ...z.ruta, puntos } : ruta ? { ...z.ruta, puntos: ruta } : z.ruta),
        estado,
        hora: horaActual(),
      }
      return { zonasPorLote: { ...s.zonasPorLote, [loteId]: cambiadas } }
    }),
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

  sectorDescargado: null,
  descargarSector: ({ nombre, tamanoMB, seleccion }) =>
    set((s) => {
      // El id sale del nombre ("Sector Alta Montaña" -> "sector-alta-montana"); si ya existe, se numera.
      const base =
        nombre
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'sector'
      let id = base
      for (let n = 2; s.sectores.some((x) => x.id === id); n++) id = `${base}-${n}`
      const nuevo: Sector = { id, nombre, tamanoMB, guardado: 'descargado hoy', estado: 'Descargado', seleccion }
      return { sectores: [...s.sectores, nuevo], sectorDescargado: id }
    }),
  eliminarSector: (id) =>
    set((s) => ({
      sectores: s.sectores.filter((x) => x.id !== id),
      sectorDescargado: s.sectorDescargado === id ? null : s.sectorDescargado,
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
      // Sus líderes (SCRUM-220): L-01 y L-02, y L-03 si se añadió el tercer collar por número de serie.
      const nuevos: Lider[] = [...loteNuevo.lideres, ...(s.loteCollarExtra ? [loteNuevo.liderPorNumeroDeSerie] : [])].map(
        (l) => ({ ...l, lote: id }),
      )
      return {
        lotes: [...s.lotes, { id, ...s.loteEnCreacion, lideres: nuevos.length }],
        lideres: [...s.lideres, ...nuevos],
        loteCollarExtra: false,
      }
    }),
}))

/** Lote que se está viendo en el mapa (por defecto, Lote Producción). */
export const useLoteActivo = () => useSura((s) => s.lotes.find((l) => l.id === s.loteActivoId) ?? s.lotes[0])
