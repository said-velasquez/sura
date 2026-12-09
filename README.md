# Sura

Sura es una app móvil de pastoreo virtual para ganado vacuno. El ganadero dibuja en el mapa el potrero nuevo de un lote, bloquea las zonas peligrosas y envía la ruta a los collares de los animales líderes, que guían al resto del rebaño con sonido y vibración, nunca con descargas.

Es una PWA (se instala en el móvil desde el navegador) hecha con React, TypeScript y Vite.

## Requisitos

- Node 22.
- Con Anaconda, el entorno ya está definido en `environment.yml`:

  ```bash
  conda env create -f environment.yml
  conda activate sura
  ```

## Instalar y arrancar

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173). En el escritorio, la app se ve centrada con el tamaño de un móvil (393 × 852).

## Versión de producción

```bash
npm run build
npm run preview
```

`npm run build` deja la versión de producción en la carpeta `dist/`, con el modo sin cobertura (service worker) incluido. `npm run preview` la sirve en local para probarla.

## Publicación

La app se publica en Vercel desde este repositorio.

Enlace: https://sura-ivory.vercel.app

## Datos simulados

No hay servidor: la app usa datos de ejemplo guardados en `src/datos/` (la Finca Los Altos con sus lotes Lote Producción, Vacas Secas y Vaconas, los líderes con collar, las alertas y los sectores sin cobertura). Las zonas no vienen de un archivo: son las que se dibujan y se envían en el mapa, y duran mientras la app está abierta.

## Mapa de satélite

El mapa usa las teselas de satélite de Esri World Imagery (ArcGIS Location Platform) con MapLibre GL JS. La clave no está en el repositorio: se guarda en un archivo `.env.local` en la raíz del proyecto, que Git ignora (está en `.gitignore`) y nunca se sube.

1. Copia `.env.example` como `.env.local`.
2. Escribe tu clave en la línea `VITE_ARCGIS_KEY=`, sin comillas:

   ```
   VITE_ARCGIS_KEY=TU_CLAVE
   ```

3. Vuelve a arrancar `npm run dev` (Vite solo lee `.env.local` al arrancar).

Sin clave, el mapa es una imagen fija (`public/mapa/fondo-mapa.png`) o, si no está, un fondo gris con el texto "Mapa".

En Vercel, la clave se pone en el proyecto (Settings, Environment Variables) con el nombre `VITE_ARCGIS_KEY`, y después hay que volver a publicar, porque Vite la incluye al compilar. Como la app se ejecuta en el navegador, la clave acaba dentro del código publicado: en ArcGIS conviene limitarla a los dominios de la app (localhost y el de Vercel).

## Cómo probar los tres flujos

La app empieza en la pantalla de inicio. Todo usa datos simulados, así que se puede recorrer entera:

- **Cuenta y alta:** Bienvenida, Entrar o Crear cuenta y el alta en tres pasos (la búsqueda de la finca y la de los collares por Bluetooth son simuladas; el tercer collar aparece a los 1,8 s). Al terminar, el recorrido de 7 pasos sobre el mapa o el mapa directamente.
- **Flujo 1, mover un lote:** en el mapa, Polígono para dibujar el potrero, Bloquear zona (opcional), Ruta por puntos y "Enviar ruta a los 3 collares líderes". Las zonas enviadas se ven y se pueden renombrar, editar o eliminar en la pestaña Zonas. En Rebaño están los lotes, sus líderes y "Añadir lote".
- **Flujo 2, alerta de fuga:** 30 segundos después del primer envío, el Arete #405 se separa del rebaño y sale el aviso en la pantalla en la que se esté. Para verlo sin esperar, abre `/mapa/alerta-de-fuga`. "Ver dónde buscarlo" lleva al pin de última posición y "Ya lo encontré" cierra la alerta.
- **Flujo 3, sin cobertura:** en la pestaña Offline, "Descargar sector": toca el mapa para elegir la zona, escribe el nombre y pulsa Descargar. La papelera de cada sector lo elimina.

## Organización del código

- `src/app/`: rutas, barra de pestañas y marco del móvil.
- `src/componentes/`: componentes comunes, copiados de la página Components del prototipo en Figma.
- `src/datos/`: datos simulados en JSON.
- `src/estado/`: estado global (Zustand).
- `src/estilos/tokens.css`: colores, tipografía, espacios, radios y sombras del prototipo.
- `src/flujos/`: una carpeta por historia de usuario, con una pantalla por archivo (el nombre empieza por su número del sitemap).

La relación entre cada historia de Jira, su fila en Figma y su carpeta está en [TRAZABILIDAD.md](TRAZABILIDAD.md).
