// Zona de búsqueda - Figma: página Components (Mapa).
// Círculo de 220 px alrededor de la última señal de un animal separado (1.5): relleno del color de lo
// que se dibuja sobre el mapa al 14 %, borde discontinuo y la etiqueta "Zona de búsqueda" arriba.
// En el mapa se coloca por su centro, la última señal del animal.
import estilos from './ZonaDeBusqueda.module.css'

export default function ZonaDeBusqueda() {
  return (
    <div className={estilos.zona} role="img" aria-label="Zona de búsqueda">
      <svg className={estilos.circulo} viewBox="0 0 220 220" aria-hidden="true">
        <circle className={estilos.relleno} cx="110" cy="110" r="110" />
        <circle className={estilos.borde} cx="110" cy="110" r="108.75" />
      </svg>
      <span className={estilos.etiqueta}>Zona de búsqueda</span>
    </div>
  )
}
