// 0.2 Crear cuenta - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.2 Crear cuenta - Crea tu cuenta (420:4063)
import PantallaVacia from '../../../app/PantallaVacia'

export default function CrearCuenta() {
  return (
    <PantallaVacia
      numero="0.2"
      nombre="Crear cuenta - Crea tu cuenta"
      botones={[
        { texto: 'Crear cuenta', a: '/alta/finca' },
        { texto: 'Entrar', tipo: 'Texto', a: '/entrar' },
      ]}
    />
  )
}
