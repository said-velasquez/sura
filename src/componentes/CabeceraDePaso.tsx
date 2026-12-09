// Cabecera de paso - Figma: página Components, nodo 30:262.
// Chip del paso en el modo edición: tres tramos de progreso y el título del paso.
import estilos from './CabeceraDePaso.module.css'

export type PasoDeEdicion = 1 | 2 | 3

const titulo: Record<PasoDeEdicion, string> = {
  1: 'Paso 1 de 3: Dibuja el potrero',
  2: 'Paso 2 (opcional): Zonas peligrosas',
  3: 'Paso 3 de 3: Marca el camino',
}

export default function CabeceraDePaso({ paso }: { paso: PasoDeEdicion }) {
  return (
    <div className={estilos.cabecera}>
      <div className={estilos.progreso} aria-hidden="true">
        {[1, 2, 3].map((tramo) => (
          <span key={tramo} className={`${estilos.tramo} ${tramo <= paso ? estilos.hecho : ''}`} />
        ))}
      </div>
      <h1 className={estilos.titulo}>{titulo[paso]}</h1>
    </div>
  )
}
