// 0.3b Alta 1 de 3 - Buscar la ubicación - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.3b Alta 1 de 3 - Buscar la ubicación (484:4889)
// Es 0.3 con el Campo de búsqueda escribiendo. La búsqueda se simula: salen los lugares de
// src/datos/lugares.json que contienen lo escrito ("Los Altos" muestra los tres). Cualquier
// resultado, o "Usar mi ubicación", lleva a 0.3 con la finca marcada.
import AltaFinca from './0-3-AltaFinca'

export default function BuscarUbicacion() {
  return <AltaFinca buscando />
}
