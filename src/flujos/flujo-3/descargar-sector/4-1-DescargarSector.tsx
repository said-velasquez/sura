// 4.1 Descargar sector - SCRUM-124
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), un solo frame que cambia según el estado:
//   4.1 Descargar sector - elegir zona (102:2599)
//   4.1 Descargar sector - zona elegida (102:2680)
//   4.1 Descargar sector - escribiendo el nombre (102:2767)
//   4.1 Descargar sector - listo para descargar (102:2855)
//   4.1 Descargar sector - progreso 0 % (102:2942)
//   4.1 Descargar sector - progreso 50 % (102:3021)
//   4.1 Descargar sector - progreso 100 % (102:3090)
//   4.1 Descargar sector - sector ya descargado (102:3473)
// En Figma se pasa de un estado a otro tocando el mapa, el nombre o por tiempo; al llegar
// al 100 % vuelve a 4.0 con el sector descargado.
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'

const estados = [
  'elegir-zona',
  'zona-elegida',
  'escribiendo-el-nombre',
  'listo-para-descargar',
  'progreso-0',
  'progreso-50',
  'progreso-100',
  'sector-ya-descargado',
] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  'elegir-zona': 'Descargar sector - elegir zona',
  'zona-elegida': 'Descargar sector - zona elegida',
  'escribiendo-el-nombre': 'Descargar sector - escribiendo el nombre',
  'listo-para-descargar': 'Descargar sector - listo para descargar',
  'progreso-0': 'Descargar sector - progreso 0 %',
  'progreso-50': 'Descargar sector - progreso 50 %',
  'progreso-100': 'Descargar sector - progreso 100 %',
  'sector-ya-descargado': 'Descargar sector - sector ya descargado',
}

const RUTA = '/offline/descargar'
const cancelar: BotonDeNavegacion = { texto: 'Cancelar', tipo: 'Texto', a: '/offline' }
const irA = (estado: Estado): BotonDeNavegacion => ({
  texto: `4.1 ${nombreDelEstado[estado]}`,
  tipo: 'Secundario',
  a: `${RUTA}?estado=${estado}`,
})

const botonesDelEstado: Record<Estado, BotonDeNavegacion[]> = {
  'elegir-zona': [irA('zona-elegida'), cancelar],
  'zona-elegida': [irA('escribiendo-el-nombre'), cancelar],
  'escribiendo-el-nombre': [irA('listo-para-descargar'), cancelar],
  'listo-para-descargar': [{ texto: 'Descargar', a: `${RUTA}?estado=progreso-0` }, cancelar],
  'progreso-0': [irA('progreso-50')],
  'progreso-50': [irA('progreso-100')],
  'progreso-100': [
    { texto: '4.0 Offline con el sector descargado', a: '/offline?estado=con-el-sector-descargado' },
  ],
  'sector-ya-descargado': [{ texto: 'Volver a sectores guardados', atras: true }],
}

export default function DescargarSector() {
  const estado = useEstadoDePantalla(estados)
  return (
    <PantallaVacia
      numero="4.1"
      nombre="Descargar sector"
      estado={nombreDelEstado[estado]}
      sobreElMapa
      botones={botonesDelEstado[estado]}
    />
  )
}
