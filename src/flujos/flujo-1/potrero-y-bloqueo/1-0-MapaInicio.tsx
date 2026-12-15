// 1.0 Mapa - Inicio - SCRUM-86
// Figma (página App), un solo frame que cambia según el estado:
//   1.0 Mapa - Inicio (100:3) - fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"
//   1.1 Ver solo líderes (100:173), con soloLideres (ver 1-1-VerSoloLideres.tsx)
//   1.0 Mapa con las zonas activas (101:1412) y con las zonas pendientes de envío (101:1563),
//   fila "Flujo 1 - Enviar la ruta a los collares de los líderes"
//   1.0 Mapa con la alerta abierta (101:1865) y con la alerta resuelta (101:2299), fila "Flujo 2 - Alerta de fuga"
// El chip del lote abre el selector, Solo líderes cambia entre 1.0 y 1.1, "?" abre el recorrido y
// Polígono empieza el modo edición (1.2). Bloquear zona y Ruta se activan al dibujar el potrero.
// SCRUM-213 y SCRUM-214: el mapa se arrastra y se acerca con los dedos, la rueda o el Control de
// zoom, que va encima de las herramientas (separación 12, como en Figma).
// SCRUM-216: si el lote activo tiene zonas enviadas o pendientes, no se ven Polígono, Bloquear zona ni
// Ruta: en su lugar, debajo del zoom, el botón "Nuevo potrero" (101:1412 y 101:1563), que abre 1.2
// con el borrador vacío; al enviarlo, el potrero y su ruta toman el número siguiente (Potrero 2,
// Ruta a Potrero 2). Lo ya enviado solo se edita desde Zonas. El recorrido explica las tres
// herramientas, así que con él abierto se ven siempre (conHerramientas).
// SCRUM-223: tocar una vaca líder abre su hoja (Hoja: Líder L-01, 560:7902), en 1.0 y en 1.1. No se
// abre con algo encima (selector de lote, recorrido, modales).
// SCRUM-219: debajo de "?" va el botón Cuenta (la persona), que abre 0.7 Cuenta.
// SCRUM-218: el rebaño del lote activo está en su sitio de la finca (ver RebanoEnElMapa); al elegir
// otro lote en el selector, el mapa va hasta él.
import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { CircleQuestionMark, User } from 'lucide-react'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import BotonDeHerramienta from '../../../componentes/BotonDeHerramienta'
import BotonSoloLideres from '../../../componentes/BotonSoloLideres'
import CabeceraDelMapa, { type EstadoDeCabecera } from '../../../componentes/CabeceraDelMapa'
import { ZoomDelMapa } from '../../../componentes/ControlDeZoom'
import { IconoBloquearZona, IconoPoligono, IconoRuta } from '../../../componentes/iconos'
import PantallaDelMapa, { ColumnaDeBotones, ConAtribucion, ParaElRecorrido } from '../../../componentes/PantallaDelMapa'
import HojaDeLider from '../../../componentes/HojaDeLider'
import RebanoEnElMapa, { liderEn } from '../../../componentes/RebanoEnElMapa'
import ZonaBloqueada from '../../../componentes/ZonaBloqueada'
import ZonaDePasto from '../../../componentes/ZonaDePasto'
import { useLoteActivo, useSura } from '../../../estado/useSura'
import { tieneZonas } from '../../../estado/zonas'

type Props = {
  /** 1.1: solo se ven los líderes y el Botón Solo líderes va encendido. */
  soloLideres?: boolean
  /** Enseña las tres herramientas aunque el lote tenga zonas (durante el recorrido). */
  conHerramientas?: boolean
  /** Lo que se abre encima del mapa (selector de lote, recorrido, modales...). */
  children?: ReactNode
}

export default function MapaInicio({ soloLideres = false, conHerramientas = false, children }: Props) {
  const navegar = useNavigate()
  const lote = useLoteActivo()
  const zonas = useSura((s) => s.zonasPorLote[s.loteActivoId])
  const alertaAbierta = useSura((s) => s.alertaAbierta)
  const empezarNuevoPotrero = useSura((s) => s.empezarNuevoPotrero)
  const [liderAbierto, setLiderAbierto] = useState<string | null>(null)
  const puedeAbrirLider = !children && !conHerramientas
  // SCRUM-89: tras "Ya lo encontré", 1.0 dice que el aviso se ha cerrado.
  const avisoCerrado = useSura((s) => (s.avisoCerradoVisible ? s.alertas[0] : null))
  // Con una alerta abierta (SCRUM-88), el chip lo dice. Sin zonas enviadas, dice cuántos líderes
  // tienen el collar conectado.
  const estado: EstadoDeCabecera = alertaAbierta
    ? 'Alerta abierta'
    : tieneZonas(zonas)
    ? zonas.estado === 'Activa'
      ? 'Zonas activas'
      : 'Pendiente de envío'
    : 'Normal'
  const nuevoPotrero = tieneZonas(zonas) && !conHerramientas

  return (
    <PantallaDelMapa
      mapa={
        <>
          {/* Las zonas enviadas llevan su nombre (SCRUM-168: el nombre cambiado en Zonas se ve en el mapa). */}
          {zonas?.potrero && (
            <ZonaDePasto
              puntos={zonas.potrero.puntos}
              estado={zonas.estado}
              etiqueta={zonas.estado === 'Activa' ? zonas.potrero.nombre : `${zonas.potrero.nombre}: pendiente de envío`}
            />
          )}
          {zonas?.bloqueos.map((b, i) => (
            <ZonaBloqueada
              key={i}
              puntos={b.puntos}
              forma={b.forma}
              estado={zonas.estado === 'Activa' ? 'Activa' : 'Borrador'}
              etiqueta={b.nombre}
            />
          ))}
          <RebanoEnElMapa lote={lote.id} soloLideres={soloLideres} lideres={lote.lideres} onTocarLider={puedeAbrirLider ? setLiderAbierto : undefined} />
        </>
      }
      alTocar={
        puedeAbrirLider
          ? (punto) => {
              const lider = liderEn(punto, lote.id, lote.lideres)
              if (lider) setLiderAbierto(lider)
            }
          : undefined
      }
      arriba={
        <>
          <ConAtribucion>
            <ParaElRecorrido foco="lote">
              <CabeceraDelMapa
                estado={estado}
                lote={lote.nombre}
                resumen={estado === 'Normal' ? `${lote.lideres}/${lote.lideres} líderes` : undefined}
                onAbrirSelector={() => navegar(soloLideres ? '/mapa/solo-lideres/selector-de-lote' : '/mapa/selector-de-lote')}
              />
            </ParaElRecorrido>
          </ConAtribucion>
          <ColumnaDeBotones>
            <ParaElRecorrido foco="solo-lideres">
              <BotonSoloLideres
                encendido={soloLideres}
                onClick={() => navegar(soloLideres ? '/mapa' : '/mapa/solo-lideres', { replace: true })}
              />
            </ParaElRecorrido>
            <ParaElRecorrido foco="ayuda">
              <BotonDeHerramienta icono={<CircleQuestionMark />} etiqueta="Ayuda" onClick={() => navegar('/recorrido/1')} />
            </ParaElRecorrido>
            <BotonDeHerramienta icono={<User />} etiqueta="Cuenta" onClick={() => navegar('/cuenta')} />
          </ColumnaDeBotones>
        </>
      }
      avisoArriba={
        avisoCerrado && (
          <AvisoEnLinea
            tipo="Éxito"
            titulo="Aviso cerrado"
            detalle={`${avisoCerrado.animal}, encontrado hoy a las ${avisoCerrado.horaResuelta}`}
          />
        )
      }
      abajo={
        nuevoPotrero ? (
          <ColumnaDeBotones separacion={12} alDerecha>
            <ZoomDelMapa />
            <Boton
              flotante
              texto="Nuevo potrero"
              icono={<IconoPoligono />}
              onClick={() => {
                empezarNuevoPotrero()
                navegar('/editar/poligono')
              }}
            />
          </ColumnaDeBotones>
        ) : (
          <ColumnaDeBotones separacion={12}>
            <ZoomDelMapa />
            <ParaElRecorrido foco="potrero">
              <BotonDeHerramienta icono={<IconoPoligono />} etiqueta="Polígono" onClick={() => navegar('/editar/poligono')} />
            </ParaElRecorrido>
            <ParaElRecorrido foco="bloquear">
              <BotonDeHerramienta icono={<IconoBloquearZona />} etiqueta="Bloquear zona" estado="Desactivado" />
            </ParaElRecorrido>
            <ParaElRecorrido foco="ruta">
              <BotonDeHerramienta icono={<IconoRuta />} etiqueta="Ruta" estado="Desactivado" />
            </ParaElRecorrido>
          </ColumnaDeBotones>
        )
      }
    >
      {children}
      {puedeAbrirLider && liderAbierto && <HojaDeLider loteId={lote.id} nombre={liderAbierto} onCerrar={() => setLiderAbierto(null)} />}
    </PantallaDelMapa>
  )
}
