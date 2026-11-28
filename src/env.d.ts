/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Clave de ArcGIS Location Platform para las teselas de Esri World Imagery (opcional). */
  readonly VITE_ARCGIS_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
