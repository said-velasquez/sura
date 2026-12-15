// Pantallas de dentro de la app (SCRUM-219): solo con la sesión abierta. Tras "Cerrar sesión" en
// 0.7, cualquiera de ellas (también con el botón atrás del navegador) lleva a 0.1 Entrar.
import { Navigate, Outlet } from 'react-router'
import { useSura } from '../estado/useSura'

export default function ConSesion() {
  const sesionAbierta = useSura((s) => s.sesionAbierta)
  return sesionAbierta ? <Outlet /> : <Navigate to="/entrar" replace />
}
