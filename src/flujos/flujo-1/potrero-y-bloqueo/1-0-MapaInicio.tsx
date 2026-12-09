// 1.0 Mapa - Inicio - SCRUM-86
// Figma (página App), un solo frame que cambia según el estado:
//   1.0 Mapa - Inicio (100:3) - fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"
//   1.1 Ver solo líderes (100:173), con soloLideres (ver 1-1-VerSoloLideres.tsx)
// El chip del lote abre el selector, Solo líderes cambia entre 1.0 y 1.1, "?" abre el recorrido y
// Polígono empieza el modo edición (1.2). Bloquear zona y Ruta se activan al dibujar el potrero.
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { CircleQuestionMark } from 'lucide-react'
import BotonDeHerramienta from '../../../componentes/BotonDeHerramienta'
import BotonSoloLideres from '../../../componentes/BotonSoloLideres'
import CabeceraDelMapa from '../../../componentes/CabeceraDelMapa'
import { IconoBloquearZona, IconoPoligono, IconoRuta } from '../../../componentes/iconos'
import PantallaDelMapa, { ColumnaDeBotones, ParaElRecorrido } from '../../../componentes/PantallaDelMapa'
import RebanoEnElMapa from '../../../componentes/RebanoEnElMapa'
import { useLoteActivo } from '../../../estado/useSura'

type Props = {
  /** 1.1: solo se ven los líderes y el Botón Solo líderes va encendido. */
  soloLideres?: boolean
  /** Lo que se abre encima del mapa (selector de lote, recorrido, modales...). */
  children?: ReactNode
}

export default function MapaInicio({ soloLideres = false, children }: Props) {
  const navegar = useNavigate()
  const lote = useLoteActivo()

  return (
    <PantallaDelMapa
      mapa={<RebanoEnElMapa soloLideres={soloLideres} lideres={lote.lideres} />}
      arriba={
        <>
          <ParaElRecorrido foco="lote">
            <CabeceraDelMapa
              lote={lote.nombre}
              resumen={`${lote.lideres}/${lote.lideres} líderes`}
              onAbrirSelector={() => navegar(soloLideres ? '/mapa/solo-lideres/selector-de-lote' : '/mapa/selector-de-lote')}
            />
          </ParaElRecorrido>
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
          </ColumnaDeBotones>
        </>
      }
      abajo={
        <ColumnaDeBotones separacion={12}>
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
      }
    >
      {children}
    </PantallaDelMapa>
  )
}
