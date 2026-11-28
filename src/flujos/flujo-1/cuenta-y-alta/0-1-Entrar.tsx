// 0.1 Entrar - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.1 Entrar - Entra en Sura (420:4017)
// Quien ya tiene cuenta entra desde aquí directo a 1.0.
import PantallaVacia from '../../../app/PantallaVacia'

export default function Entrar() {
  return (
    <PantallaVacia
      numero="0.1"
      nombre="Entrar - Entra en Sura"
      botones={[
        { texto: 'Entrar', a: '/mapa' },
        { texto: 'Crear cuenta', tipo: 'Texto', a: '/crear-cuenta' },
      ]}
    />
  )
}
