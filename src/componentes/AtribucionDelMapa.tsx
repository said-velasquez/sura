// Atribución del mapa de satélite de Esri: texto fijo pequeño, siempre visible y sin tener que tocarlo
// ("Powered by Esri" y las fuentes de las teselas). Solo sale cuando el mapa es el satélite de Esri (con
// VITE_ARCGIS_KEY); con la imagen fija no hace falta. No recibe el dedo, para poder dibujar debajo.
// Va en una línea; si en un móvil estrecho no cabe, las fuentes bajan a una segunda línea.
import { FUENTES_DE_ESRI, HAY_MAPA_DE_SATELITE } from './MapaDeFondo'
import estilos from './AtribucionDelMapa.module.css'

export default function AtribucionDelMapa() {
  if (!HAY_MAPA_DE_SATELITE) return null
  return (
    <p className={estilos.atribucion} data-atribucion-del-mapa>
      <span className={estilos.parte}>Powered by Esri |</span> <span className={estilos.parte}>{FUENTES_DE_ESRI}</span>
    </p>
  )
}
