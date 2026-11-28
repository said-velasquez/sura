// Recorrido en vivo de 7 pasos sobre el mapa - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   Recorrido 1 - Elige el lote (343:4630)
//   Recorrido 2 - Solo líderes (343:4779)
//   Recorrido 3 - Dibuja el potrero (343:4928)
//   Recorrido 4 - Zonas peligrosas (opcional) (343:5077)
//   Recorrido 5 - Marca el camino (343:5226)
//   Recorrido 6 - Secciones (343:5375)
//   Recorrido 7 - Botón Ayuda (343:5524)
// Se abre desde 0.6 Todo listo ("Empezar el recorrido") y desde el botón "?" del mapa.
import { Navigate, useParams } from 'react-router'
import PantallaVacia from '../../../app/PantallaVacia'

const pasos = [
  'Elige el lote',
  'Solo líderes',
  'Dibuja el potrero',
  'Zonas peligrosas (opcional)',
  'Marca el camino',
  'Secciones',
  'Botón Ayuda',
]

export default function Recorrido() {
  const paso = Number(useParams().paso)
  if (!Number.isInteger(paso) || paso < 1 || paso > pasos.length) return <Navigate to="/recorrido/1" replace />

  const ultimo = paso === pasos.length
  return (
    <PantallaVacia
      nombre={`Recorrido ${paso} - ${pasos[paso - 1]}`}
      estado={`${paso} de ${pasos.length}`}
      sobreElMapa
      botones={
        ultimo
          ? [{ texto: 'Terminar', a: '/mapa' }]
          : [
              { texto: 'Siguiente', a: `/recorrido/${paso + 1}` },
              { texto: 'Saltar', tipo: 'Texto', a: '/mapa' },
            ]
      }
    />
  )
}
