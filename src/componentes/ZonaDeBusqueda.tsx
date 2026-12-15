// Zona de búsqueda - Figma: página Components (Mapa).
// Círculo alrededor de la última señal de un animal separado (1.5): relleno del color de lo que se
// dibuja sobre el mapa al 14 %, borde discontinuo y la etiqueta "Zona de búsqueda" arriba.
// En el mapa se coloca por su centro, la última señal del animal. Su tamaño es del terreno (SCRUM-214):
// la pantalla lo pasa a px con el zoom actual (en Figma, 220 px a zoom 16,3, unos 156 m); el borde y la
// etiqueta no cambian de tamaño.
import estilos from './ZonaDeBusqueda.module.css'

/** Grosor del borde, en px (Figma: 2,5). */
const BORDE = 2.5

export default function ZonaDeBusqueda({ tamano }: { tamano: number }) {
  const radio = tamano / 2
  return (
    <div className={estilos.zona} style={{ width: tamano, height: tamano }} role="img" aria-label="Zona de búsqueda">
      <svg className={estilos.circulo} width={tamano} height={tamano} aria-hidden="true">
        <circle className={estilos.relleno} cx={radio} cy={radio} r={radio} />
        <circle className={estilos.borde} cx={radio} cy={radio} r={Math.max(radio - BORDE / 2, 0)} />
      </svg>
      <span className={estilos.etiqueta}>Zona de búsqueda</span>
    </div>
  )
}
