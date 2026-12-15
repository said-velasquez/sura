// Recorrido en vivo de 7 pasos sobre el mapa - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Recorrido 1 - Elige el lote (343:4630)
//   Recorrido 2 - Solo líderes (343:4779)
//   Recorrido 3 - Dibuja el potrero (343:4928)
//   Recorrido 4 - Zonas peligrosas (opcional) (343:5077)
//   Recorrido 5 - Marca el camino (343:5226)
//   Recorrido 6 - Secciones (343:5375)
//   Recorrido 7 - Botón Ayuda (343:5524)
// Se abre desde 0.6 Todo listo ("Empezar el recorrido") y desde el botón "?" del mapa. Va sobre
// 1.0 de verdad: el velo deja ver cada botón. "Saltar" y "Terminar" vuelven al mapa; "Atrás" (desde el
// paso 2) vuelve al paso anterior (SCRUM-221).
// Explica las tres herramientas, así que las enseña aunque el lote tenga zonas (SCRUM-216).
import type { CSSProperties } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import PasoDelRecorrido from '../../../componentes/PasoDelRecorrido'
import VeloDelRecorrido from '../../../componentes/VeloDelRecorrido'
import MapaInicio from '../potrero-y-bloqueo/1-0-MapaInicio'

/**
 * Posición de la tarjeta copiada de Figma. Las que van junto a la cabecera se miden desde arriba
 * (debajo de la barra de estado); las que van junto a las herramientas o la Barra de pestañas, desde
 * abajo, para que sigan junto a ellas en móviles más bajos.
 */
const arriba = (y: number, x = 16): CSSProperties => ({ top: `calc(var(--zona-segura-arriba) + ${y - 54}px)`, left: x })
const abajo = (distancia: number, x = 16): CSSProperties => ({ bottom: distancia, left: x })

const pasos: { foco: string; titulo: string; texto: string; posicion: CSSProperties }[] = [
  {
    foco: 'lote',
    titulo: 'Elige el lote',
    texto: 'Toca aquí para elegir qué lote quieres mover. Al lado ves cuántos líderes tienen el collar conectado.',
    posicion: arriba(120),
  },
  {
    foco: 'solo-lideres',
    titulo: 'Solo líderes',
    texto:
      'Muestra solo a las vacas con collar, las que más arrastran al rebaño. Si el lote no las sigue, pon collar a más. Tócalo otra vez para ver a todas.',
    posicion: arriba(128),
  },
  {
    foco: 'potrero',
    titulo: 'Paso 1: Dibuja el potrero',
    texto:
      'Para mover un lote, empieza aquí: traza con el dedo el contorno de la zona nueva. Bloquear y Ruta se activan después.',
    posicion: abajo(852 - 400 - 206),
  },
  {
    foco: 'bloquear',
    titulo: 'Paso 2 (opcional): Bloquea zonas peligrosas',
    texto:
      'Marca con puntos las carreteras, barrancos o cultivos para que el rebaño no los cruce. Si no hay ninguno, salta este paso.',
    posicion: abajo(852 - 450 - 230),
  },
  {
    foco: 'ruta',
    titulo: 'Paso 3: Marca el camino',
    texto:
      'Toca en el mapa los puntos por donde pasará el rebaño. Al terminar, envía la ruta a los collares de los líderes.',
    posicion: abajo(852 - 500 - 206),
  },
  {
    foco: 'pestanas',
    titulo: 'Tus secciones',
    texto:
      'Mapa para mover lotes, Alertas si una vaca se separa, Rebaño con tus lotes y collares, y Offline para guardar mapas sin cobertura.',
    posicion: abajo(852 - 500 - 226, 52),
  },
  {
    foco: 'ayuda',
    titulo: '¿Quieres repasarlo?',
    texto: 'Toca este botón cuando quieras para volver a ver el recorrido.',
    posicion: arriba(128),
  },
]

export default function Recorrido() {
  const navegar = useNavigate()
  const paso = Number(useParams().paso)
  if (!Number.isInteger(paso) || paso < 1 || paso > pasos.length) return <Navigate to="/recorrido/1" replace />

  const { foco, titulo, texto, posicion } = pasos[paso - 1]
  const alMapa = () => navegar('/mapa', { replace: true })

  return (
    <MapaInicio conHerramientas>
      <VeloDelRecorrido foco={foco}>
        <PasoDelRecorrido
          key={paso}
          paso={paso}
          total={pasos.length}
          titulo={titulo}
          texto={texto}
          posicion={posicion}
          onSaltar={alMapa}
          onAtras={paso > 1 ? () => navegar(`/recorrido/${paso - 1}`, { replace: true }) : undefined}
          onSiguiente={paso < pasos.length ? () => navegar(`/recorrido/${paso + 1}`, { replace: true }) : alMapa}
        />
      </VeloDelRecorrido>
    </MapaInicio>
  )
}
