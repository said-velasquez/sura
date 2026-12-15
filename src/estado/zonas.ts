// Zonas guardadas de cada lote (pestaña Zonas, SCRUM-168) y sus nombres automáticos.
// Al enviar una ruta, el potrero, cada zona bloqueada y la ruta se guardan con un nombre
// (Potrero 1, Carretera 1, Ruta a Potrero 1) que luego se puede cambiar en Zonas. Sus puntos son
// coordenadas del terreno (SCRUM-213). Cada potrero que se crea con "Nuevo potrero" toma el número
// siguiente (Potrero 2, Potrero 3...) y su ruta también ("Ruta a Potrero 2"); al editar uno desde
// Zonas conserva su nombre (SCRUM-216).
import type { Borrador, Coordenadas } from './useSura'

/**
 * Forma de una zona bloqueada (SCRUM-217): un área cerrada o una línea (una carretera, un camino),
 * que se pinta como una franja de unos 23 m a lo largo de sus puntos.
 */
export type FormaDeBloqueo = 'Área' | 'Línea'

/** Activa: los collares tienen la ruta. Pendiente de envío: guardada en el móvil sin cobertura. */
export type EstadoDeEnvio = 'Activa' | 'Pendiente de envío'

export type ZonasDelLote = {
  potrero: { nombre: string; puntos: Coordenadas[] } | null
  /** Zonas bloqueadas marcadas punto a punto (SCRUM-217). Sin forma guardada, es un área. */
  bloqueos: { nombre: string; puntos: Coordenadas[]; forma?: FormaDeBloqueo }[]
  ruta: { nombre: string; puntos: Coordenadas[] } | null
  estado: EstadoDeEnvio
  /** Hora del envío (por ejemplo "10:15"). */
  hora: string
  /** Potreros que ha tenido el lote, para numerar el siguiente (Potrero 2, Potrero 3...). */
  potrerosCreados: number
}

/** Qué zona del lote se abre en 5.1, 5.2 y 5.3: "potrero", "ruta" o "bloqueo-0", "bloqueo-1"... */
export type ClaveDeZona = string

export type TipoDeZona = 'Potrero' | 'Zona bloqueada' | 'Ruta'

/**
 * Nombres con los que se guarda el borrador. Si se está editando desde Zonas, conservan su nombre
 * el potrero, la ruta y cada zona bloqueada que no se ha vuelto a dibujar. Un potrero nuevo (con
 * "Nuevo potrero", o si el lote no tenía potrero) toma el número siguiente y su ruta se llama
 * "Ruta a" su nombre. Las zonas bloqueadas nuevas toman el primer "Carretera N" libre.
 */
export function nombrarZonas(previas: ZonasDelLote | undefined, borrador: Borrador, nuevoPotrero = false) {
  const creados = previas?.potrerosCreados ?? 0
  const conservado = nuevoPotrero ? undefined : previas?.potrero?.nombre
  const potrero = conservado ?? `Potrero ${creados + 1}`
  const usados = new Set<string>()
  // Una zona bloqueada conserva su nombre si es la misma lista de puntos que se guardó (no se ha tocado).
  const conservados = borrador.bloqueos.map(({ puntos }) => {
    const nombre = previas?.bloqueos.find((b) => b.puntos === puntos)?.nombre
    if (nombre) usados.add(nombre)
    return nombre
  })
  let siguiente = 1
  const bloqueos = conservados.map((nombre) => {
    if (nombre) return nombre
    while (usados.has(`Carretera ${siguiente}`)) siguiente++
    usados.add(`Carretera ${siguiente}`)
    return `Carretera ${siguiente}`
  })
  const ruta = (nuevoPotrero ? undefined : previas?.ruta?.nombre) ?? `Ruta a ${potrero}`
  const potrerosCreados = borrador.potrero && !conservado ? creados + 1 : creados
  return { potrero, bloqueos, ruta, potrerosCreados }
}

/** "Potrero 1, Carretera 1 y Ruta a Potrero 1" (para el modal 1.4.2). */
export function enumerar(nombres: string[]) {
  if (nombres.length < 2) return nombres.join('')
  return `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}`
}

/** Hora actual con el formato de la app ("10:15"). */
export function horaActual() {
  return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

/** El lote tiene algo guardado (potrero, alguna zona bloqueada o ruta). */
export function tieneZonas(zonas: ZonasDelLote | undefined) {
  return !!zonas && (!!zonas.potrero || zonas.bloqueos.length > 0 || !!zonas.ruta)
}

/** La zona de una clave, con su tipo y su nombre; undefined si ya no existe. */
export function zonaDeLaClave(zonas: ZonasDelLote | undefined, clave: ClaveDeZona) {
  if (!zonas) return undefined
  if (clave === 'potrero') return zonas.potrero ? { tipo: 'Potrero' as TipoDeZona, nombre: zonas.potrero.nombre } : undefined
  if (clave === 'ruta') return zonas.ruta ? { tipo: 'Ruta' as TipoDeZona, nombre: zonas.ruta.nombre } : undefined
  const bloqueo = zonas.bloqueos[Number(clave.replace('bloqueo-', ''))]
  return clave.startsWith('bloqueo-') && bloqueo ? { tipo: 'Zona bloqueada' as TipoDeZona, nombre: bloqueo.nombre } : undefined
}
