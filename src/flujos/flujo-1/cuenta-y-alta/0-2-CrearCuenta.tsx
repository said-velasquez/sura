// 0.2 Crear cuenta - SCRUM-167
// Figma (página App, fila "Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez"):
//   0.2 Crear cuenta - Crea tu cuenta (420:4063)
// "Crear cuenta" empieza el alta (0.3, sin marcar). "Entrar" vuelve a 0.1.
// Los campos vienen rellenos con la cuenta de prueba; la contraseña pide al menos 8 caracteres.
// "O continúa con" Google o Apple (SCRUM-222): simulados, crean la cuenta con los datos de prueba
// y empiezan el alta igual que "Crear cuenta".
// El nombre y el correo se guardan para 0.7 Cuenta y la sesión queda abierta (SCRUM-219).
import { useState } from 'react'
import { useNavigate } from 'react-router'
import Boton from '../../../componentes/Boton'
import CampoDeTexto from '../../../componentes/CampoDeTexto'
import Logo from '../../../componentes/Logo'
import PantallaDeFormulario, { Alternativa, Formulario, OtrasFormasDeEntrar } from '../../../componentes/PantallaDeFormulario'
import cuenta from '../../../datos/cuenta.json'
import { useSura } from '../../../estado/useSura'

const MINIMO_DE_CARACTERES = 8

export default function CrearCuenta() {
  const navegar = useNavigate()
  const usuario = useSura((s) => s.usuario)
  const setFincaMarcada = useSura((s) => s.setFincaMarcada)
  const setCuenta = useSura((s) => s.setCuenta)
  const abrirSesion = useSura((s) => s.abrirSesion)
  const [nombre, setNombre] = useState(usuario.nombre)
  const [correo, setCorreo] = useState(cuenta.correo)
  const [contrasena, setContrasena] = useState(cuenta.contrasenaNueva)
  const contrasenaCorta = contrasena.length > 0 && contrasena.length < MINIMO_DE_CARACTERES
  const completo = nombre.trim() !== '' && correo.trim() !== '' && contrasena.length >= MINIMO_DE_CARACTERES
  const empezarAlta = (datos: { nombre: string; correo: string }) => {
    setCuenta(datos)
    abrirSesion()
    setFincaMarcada(null)
    navegar('/alta/finca')
  }
  const conDatosDePrueba = () => empezarAlta({ nombre: usuario.nombre, correo: cuenta.correo })

  return (
    <PantallaDeFormulario
      cabecera={<Logo />}
      titulo="Crea tu cuenta"
      texto="Después te pedimos tres datos de tu finca para que el mapa no empiece vacío."
      acciones={
        <>
          <Boton
            anchoCompleto
            texto="Crear cuenta"
            estado={completo ? 'Por defecto' : 'Desactivado'}
            onClick={() => empezarAlta({ nombre: nombre.trim(), correo: correo.trim() })}
          />
          <OtrasFormasDeEntrar onGoogle={conDatosDePrueba} onApple={conDatosDePrueba} />
          <Alternativa pregunta="¿Ya tienes cuenta?">
            <Boton tipo="Texto" texto="Entrar" onClick={() => navegar('/entrar')} />
          </Alternativa>
        </>
      }
    >
      <Formulario>
        <CampoDeTexto etiqueta="Tu nombre" valor={nombre} onCambiar={setNombre} autoComplete="name" />
        <CampoDeTexto etiqueta="Correo" tipo="email" valor={correo} onCambiar={setCorreo} autoComplete="email" />
        <CampoDeTexto
          etiqueta="Contraseña"
          tipo="password"
          valor={contrasena}
          onCambiar={setContrasena}
          autoComplete="new-password"
          error={contrasenaCorta ? 'Mínimo 8 caracteres.' : undefined}
          ayuda={contrasenaCorta ? undefined : 'Mínimo 8 caracteres.'}
        />
      </Formulario>
    </PantallaDeFormulario>
  )
}
