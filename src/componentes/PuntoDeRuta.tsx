// Punto de ruta - Figma: página Components, nodo 33:138.
// Punto numerado de la ruta: número blanco sobre petróleo, con borde blanco.
import estilos from './PuntoDeRuta.module.css'

export default function PuntoDeRuta({ numero }: { numero: number }) {
  return (
    <span className={estilos.punto} role="img" aria-label={`Punto de ruta ${numero}`}>
      {numero}
    </span>
  )
}
