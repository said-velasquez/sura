// 4.0 Offline - Sectores guardados - SCRUM-124
// Figma (página App, fila "Flujo 3 - Mapa sin cobertura"), un solo frame que cambia según el estado:
//   4.0 Offline - Sectores guardados (102:2501)
//   4.0 Offline con el sector descargado (102:3164) - SCRUM-124
//   4.0 Offline sin el sector eliminado (102:3288) - SCRUM-125
//   4.0 Offline - solo Sector Alta Montaña (102:3372) - SCRUM-125
// En Figma se abre 4.0.1 con la papelera de la Tarjeta de sector.
import PantallaVacia, { useEstadoDePantalla } from '../../../app/PantallaVacia'
import type { BotonDeNavegacion } from '../../../app/PantallaVacia'

const estados = [
  'sectores-guardados',
  'con-el-sector-descargado',
  'sin-el-sector-eliminado',
  'solo-alta-montana',
] as const
type Estado = (typeof estados)[number]

const nombreDelEstado: Record<Estado, string> = {
  'sectores-guardados': 'Offline - Sectores guardados',
  'con-el-sector-descargado': 'Offline con el sector descargado',
  'sin-el-sector-eliminado': 'Offline sin el sector eliminado',
  'solo-alta-montana': 'Offline - solo Sector Alta Montaña',
}

const descargar: BotonDeNavegacion = { texto: 'Descargar sector', a: '/offline/descargar' }
const descargarYaDescargado: BotonDeNavegacion = {
  texto: 'Descargar sector',
  a: '/offline/descargar?estado=sector-ya-descargado',
}

const botonesDelEstado: Record<Estado, BotonDeNavegacion[]> = {
  'sectores-guardados': [
    descargar,
    {
      texto: '4.0.1 Eliminar Sector Ladera Norte',
      tipo: 'Texto',
      a: '/offline/eliminar/ladera-norte?despues=sin-el-sector-eliminado',
    },
  ],
  'con-el-sector-descargado': [
    descargarYaDescargado,
    {
      texto: '4.0.1 Eliminar Sector Ladera Norte',
      tipo: 'Texto',
      a: '/offline/eliminar/ladera-norte?despues=solo-alta-montana',
    },
  ],
  'sin-el-sector-eliminado': [descargar],
  'solo-alta-montana': [
    descargarYaDescargado,
    {
      texto: '4.0.1 Eliminar Sector Alta Montaña',
      tipo: 'Texto',
      a: '/offline/eliminar/alta-montana?despues=sin-el-sector-eliminado',
    },
  ],
}

export default function SectoresGuardados() {
  const estado = useEstadoDePantalla(estados)
  return (
    <PantallaVacia
      numero="4.0"
      nombre="Offline - Sectores guardados"
      estado={nombreDelEstado[estado]}
      botones={botonesDelEstado[estado]}
    />
  )
}
