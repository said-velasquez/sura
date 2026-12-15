// Pin de última posición - Figma: página Components (Mapa).
// Los datos de la última señal ("Arete #405, última señal 10:42") en una etiqueta blanca y, debajo,
// el pin. En el mapa se coloca con la punta del pin sobre la última posición (EnElMapa con ancla abajo).
import estilos from './PinDeUltimaPosicion.module.css'

export default function PinDeUltimaPosicion({ datos }: { datos: string }) {
  return (
    <div className={estilos.pin} role="img" aria-label={datos}>
      <span className={estilos.datos}>{datos}</span>
      <svg className={estilos.icono} width="36" height="44" viewBox="0 0 36 44" aria-hidden="true">
        <path className={estilos.gota} d="M18 43C18 43 3 28 3 17C3 8.716 9.716 2 18 2C26.284 2 33 8.716 33 17C33 28 18 43 18 43Z" />
        <circle className={estilos.centro} cx="18.5" cy="17.5" r="5.5" />
      </svg>
    </div>
  )
}
