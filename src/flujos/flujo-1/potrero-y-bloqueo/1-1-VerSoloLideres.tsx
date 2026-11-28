// 1.1 Ver solo líderes - SCRUM-86
// Figma (página App, fila "Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera"):
//   1.1 Ver solo líderes (100:173)
// Se vuelve a 1.0 tocando otra vez el Botón Solo líderes.
import PantallaVacia from '../../../app/PantallaVacia'

export default function VerSoloLideres() {
  return (
    <PantallaVacia
      numero="1.1"
      nombre="Ver solo líderes"
      sobreElMapa
      botones={[
        { texto: '1.0 Mapa - Inicio', tipo: 'Secundario', a: '/mapa' },
        { texto: '1.2 Polígono - vacío', a: '/editar/poligono' },
      ]}
    />
  )
}
