// Recuadro de selección - Figma: página Components (Mapa), nodo 98:283.
// Recuadro para elegir en el mapa la zona que se descarga (4.1): relleno del color de lo que se dibuja
// sobre el mapa al 14 %, borde discontinuo, un asa en cada esquina y una etiqueta con el nombre o el
// tamaño estimado del sector. En el mapa se coloca por su centro.
import estilos from './RecuadroDeSeleccion.module.css'

export default function RecuadroDeSeleccion({ etiqueta }: { etiqueta: string }) {
  return (
    <div className={estilos.recuadro} role="img" aria-label={etiqueta}>
      <svg className={estilos.dibujo} aria-hidden="true">
        <rect className={estilos.relleno} width="100%" height="100%" />
        <rect className={estilos.contorno} x="1.5" y="1.5" />
      </svg>
      <span className={`${estilos.asa} ${estilos.arribaIzquierda}`} />
      <span className={`${estilos.asa} ${estilos.arribaDerecha}`} />
      <span className={`${estilos.asa} ${estilos.abajoIzquierda}`} />
      <span className={`${estilos.asa} ${estilos.abajoDerecha}`} />
      <span className={estilos.etiqueta}>{etiqueta}</span>
    </div>
  )
}
