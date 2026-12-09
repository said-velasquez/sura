// Rutas del Flujo 1 (SCRUM-164): arranque y cuenta, recorrido, mapa y edición, Rebaño, añadir lote
// (SCRUM-202) y Zonas.
import type { RouteObject } from 'react-router'

import Inicio from './bienvenida-y-recorrido/Inicio'
import Bienvenida1 from './bienvenida-y-recorrido/Bienvenida1'
import Bienvenida2 from './bienvenida-y-recorrido/Bienvenida2'
import Recorrido from './bienvenida-y-recorrido/Recorrido'

import Entrar from './cuenta-y-alta/0-1-Entrar'
import CrearCuenta from './cuenta-y-alta/0-2-CrearCuenta'
import AltaFinca from './cuenta-y-alta/0-3-AltaFinca'
import BuscarUbicacion from './cuenta-y-alta/0-3b-BuscarUbicacion'
import AltaPrimerLote from './cuenta-y-alta/0-4-AltaPrimerLote'
import AltaBuscandoCollares from './cuenta-y-alta/0-5-AltaBuscandoCollares'
import CollaresEncontrados from './cuenta-y-alta/0-5b-CollaresEncontrados'
import NumeroDeSerie from './cuenta-y-alta/0-5c-NumeroDeSerie'
import TodoListo from './cuenta-y-alta/0-6-TodoListo'

import MapaInicio from './potrero-y-bloqueo/1-0-MapaInicio'
import SelectorDeLote from './potrero-y-bloqueo/SelectorDeLote'
import VerSoloLideres from './potrero-y-bloqueo/1-1-VerSoloLideres'
import Poligono from './potrero-y-bloqueo/1-2-Poligono'
import TrazoNoValido from './potrero-y-bloqueo/1-2-1-TrazoNoValido'
import BloquearZona from './potrero-y-bloqueo/1-3-BloquearZona'
import DescartarCambios from './potrero-y-bloqueo/DescartarCambios'

import RutaPorPuntos from './ruta-y-envio/1-4-RutaPorPuntos'
import Sincronizando from './ruta-y-envio/1-4-1-Sincronizando'
import SincronizacionCompletada from './ruta-y-envio/1-4-2-SincronizacionCompletada'
import SinConexion from './ruta-y-envio/1-4-3-SinConexion'

import ListaDeLotes from './rebano/3-0-ListaDeLotes'
import DetalleDeLote from './rebano/3-1-DetalleDeLote'

import NuevoLote from './anadir-lote/3-2-NuevoLote'
import BuscandoCollares from './anadir-lote/3-3-BuscandoCollares'
import CollaresEncontradosLote from './anadir-lote/3-3b-CollaresEncontrados'
import NumeroDeSerieLote from './anadir-lote/3-3c-NumeroDeSerie'

import Zonas from './zonas/5-0-Zonas'
import OpcionesDeZona from './zonas/5-1-OpcionesDeZona'
import CambiarNombre from './zonas/5-2-CambiarNombre'
import ConfirmarEliminacion from './zonas/5-3-ConfirmarEliminacion'

/** Pantallas sin Barra de pestañas: arranque, cuenta, modo edición del mapa y añadir lote. */
export const rutasFlujo1SinPestanas: RouteObject[] = [
  { index: true, element: <Inicio /> },
  { path: 'bienvenida/1', element: <Bienvenida1 /> },
  { path: 'bienvenida/2', element: <Bienvenida2 /> },
  { path: 'entrar', element: <Entrar /> },
  { path: 'crear-cuenta', element: <CrearCuenta /> },
  { path: 'alta/finca', element: <AltaFinca /> },
  { path: 'alta/finca/buscar', element: <BuscarUbicacion /> },
  { path: 'alta/lote', element: <AltaPrimerLote /> },
  { path: 'alta/collares', element: <AltaBuscandoCollares /> },
  { path: 'alta/collares-encontrados', element: <CollaresEncontrados /> },
  { path: 'alta/numero-de-serie', element: <NumeroDeSerie /> },
  { path: 'todo-listo', element: <TodoListo /> },
  { path: 'editar/poligono', element: <Poligono /> },
  { path: 'editar/trazo-no-valido', element: <TrazoNoValido /> },
  { path: 'editar/bloquear-zona', element: <BloquearZona /> },
  { path: 'editar/descartar', element: <DescartarCambios /> },
  { path: 'editar/ruta', element: <RutaPorPuntos /> },
  { path: 'editar/sincronizando', element: <Sincronizando /> },
  { path: 'editar/sincronizacion-completada', element: <SincronizacionCompletada /> },
  { path: 'editar/sin-conexion', element: <SinConexion /> },
  { path: 'rebano/nuevo-lote', element: <NuevoLote /> },
  { path: 'rebano/nuevo-lote/collares', element: <BuscandoCollares /> },
  { path: 'rebano/nuevo-lote/collares-encontrados', element: <CollaresEncontradosLote /> },
  { path: 'rebano/nuevo-lote/numero-de-serie', element: <NumeroDeSerieLote /> },
]

/** Pantallas con Barra de pestañas: Mapa (con el recorrido en vivo), Rebaño y Zonas. */
export const rutasFlujo1ConPestanas: RouteObject[] = [
  { path: 'mapa', element: <MapaInicio /> },
  { path: 'mapa/selector-de-lote', element: <SelectorDeLote /> },
  { path: 'mapa/solo-lideres', element: <VerSoloLideres /> },
  { path: 'mapa/solo-lideres/selector-de-lote', element: <SelectorDeLote soloLideres /> },
  { path: 'recorrido/:paso', element: <Recorrido /> },
  { path: 'rebano', element: <ListaDeLotes /> },
  { path: 'rebano/:loteId', element: <DetalleDeLote /> },
  { path: 'zonas', element: <Zonas /> },
  { path: 'zonas/:zonaId/opciones', element: <OpcionesDeZona /> },
  { path: 'zonas/:zonaId/nombre', element: <CambiarNombre /> },
  { path: 'zonas/:zonaId/eliminar', element: <ConfirmarEliminacion /> },
]
