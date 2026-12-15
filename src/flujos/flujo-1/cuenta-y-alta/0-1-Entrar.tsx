// 0.1 Entrar - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.1 Entrar - Entra en Sura (420:4017)
// Quien ya tiene cuenta entra directo al mapa (1.0). "Crear cuenta" lleva a 0.2.
// "O continúa con" Google o Apple (SCRUM-222): simulados, entran al mapa igual que "Entrar".
// Los campos vienen rellenos con la cuenta de prueba (no hay servidor: entrar se simula).
import { useState } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import Logo from '../../../componentes/Logo'
import PantallaDeFormulario, { Alternativa, Formulario, OtrasFormasDeEntrar } from '../../../componentes/PantallaDeFormulario'
import cuenta from '../../../datos/cuenta.json'

export default function Entrar() {
  const navegar = useNavigate()
  const [correo, setCorreo] = useState(cuenta.correo)
  const [contrasena, setContrasena] = useState(cuenta.contrasena)
  const completo = correo.trim() !== '' && contrasena !== ''
  const entrar = () => navegar('/mapa')

  return (
    <PantallaDeFormulario
      cabecera={<Logo />}
      titulo="Entra en Sura"
      texto="Tu finca, tus lotes y tus collares te esperan donde los dejaste."
      acciones={
        <>
          <Boton
            anchoCompleto
            texto="Entrar"
            estado={completo ? 'Por defecto' : 'Desactivado'}
            onClick={entrar}
          />
          <OtrasFormasDeEntrar onGoogle={entrar} onApple={entrar} />
          <Alternativa pregunta="¿Es tu primera vez en Sura?">
            <Boton tipo="Texto" texto="Crear cuenta" onClick={() => navegar('/crear-cuenta')} />
          </Alternativa>
        </>
      }
    >
      <Formulario>
        <CampoDeTexto etiqueta="Correo" tipo="email" valor={correo} onCambiar={setCorreo} autoComplete="email" />
        <CampoDeTexto
          etiqueta="Contraseña"
          tipo="password"
          valor={contrasena}
          onCambiar={setContrasena}
          autoComplete="current-password"
        />
      </Formulario>
    </PantallaDeFormulario>
  )
}
