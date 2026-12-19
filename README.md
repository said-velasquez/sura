# Sura

**App publicada: https://sura-ivory.vercel.app** (se abre en el navegador, en el móvil o en el ordenador, sin instalar nada).

Sura es una app móvil de pastoreo virtual para ganado vacuno. El ganadero dibuja en el mapa el potrero nuevo de un lote, bloquea las zonas peligrosas y envía la ruta a los collares de los animales líderes, que guían al resto del rebaño con sonido y vibración, nunca con descargas. El resto del rebaño lleva un arete: si una vaca se aleja, la app avisa.

Es una PWA (se instala en el móvil desde el navegador) hecha con React, TypeScript y Vite. Esta es la versión final del proyecto (etiqueta `v-E4`): los tres flujos y las 11 correcciones del test de la app del Sprint 4.

## Enlaces del proyecto

- App publicada: https://sura-ivory.vercel.app
- Pizarra FigJam (fases 1 a 5, registros de pruebas y registro de decisiones): https://www.figma.com/board/ok6Fd2RijIisx8iVTi1Hgq/SURA
- Figma Hi-Fi (Moodboard, Foundations, Components, App y Recorrido cruzado): https://www.figma.com/design/zo48r4JOwhuwqK3xySrwkp/Sura-prototipo-Hi-Fi
- Prototipo Hi-Fi, desde 0 Inicio: https://www.figma.com/proto/zo48r4JOwhuwqK3xySrwkp/Sura-prototipo-Hi-Fi?page-id=1%3A4&node-id=201-3277&starting-point-node-id=201%3A3277&scaling=scale-down
- Jira (proyecto SCRUM): https://sura-equipo6.atlassian.net/jira/software/projects/SCRUM/boards/1
- Actas de las retrospectivas (Confluence): https://sura-equipo6.atlassian.net/wiki/spaces/MEDS

## Cómo probar los tres flujos

La app empieza en la pantalla de inicio. Todo usa datos simulados, así que se puede recorrer entera. El mapa se mueve arrastrando con un dedo o con el ratón, y se acerca o se aleja con dos dedos, con la rueda o con los botones + y -.

- **Cuenta y alta:** Bienvenida, Entrar o Crear cuenta (con correo, Google o Apple; Google y Apple son simulados) y el alta en tres pasos. La finca queda en Burgos, también con "Usar mi ubicación". La búsqueda de collares por Bluetooth es simulada: el tercer collar aparece a los 1,8 s. Al terminar, el recorrido de 7 pasos sobre el mapa, con Siguiente y Atrás, o el mapa directamente. El botón "?" vuelve a abrir el recorrido y el botón de la persona abre la pantalla Cuenta, con "Cerrar sesión".
- **Flujo 1, mover un lote:** en el mapa, Polígono para dibujar el potrero, Bloquear zona (opcional; un área si se cierra en el primer punto o una línea, como una carretera, si se termina en el último), Ruta por puntos y "Enviar ruta a los N collares líderes" (N es el número de líderes del lote). Después, el mapa deja solo el botón "Nuevo potrero". Las zonas enviadas se ven en la pestaña Zonas, donde se pueden renombrar, eliminar o editar en un solo paso (mover los puntos o la zona entera con el asa del centro, y "Guardar y enviar"). En Rebaño están los lotes, los líderes de cada uno con su collar y "Añadir lote". Al tocar un líder en el mapa se abre su hoja con sus datos.
- **Flujo 2, alerta de fuga:** 30 segundos después del primer envío, el Arete #405 se separa del rebaño y sale el aviso en la pantalla en la que se esté. Para verlo sin esperar, abre https://sura-ivory.vercel.app/mapa/alerta-de-fuga. "Ver dónde buscarlo" lleva al pin de última posición y "Ya lo encontré" cierra la alerta.
- **Flujo 3, sin cobertura:** en la pestaña Offline, "Descargar sector": el mapa enseña los lotes con sus zonas. Se tocan las etiquetas de los lotes que se quieren llevar (o se toca otra parte del mapa para un recuadro "Otra zona"), se escribe el nombre y se pulsa Descargar. La papelera de cada sector lo elimina.

## Pruebas y correcciones

Cada problema de las pruebas tiene su fila en un registro (pantalla, severidad, corrección, tarea de Jira y si está hecha):

- Prueba del prototipo (recorrido cruzado en clase y 2 usuarios externos): sección "Fase 5 - 4 - Registro de pruebas del prototipo" de la pizarra FigJam, https://www.figma.com/board/ok6Fd2RijIisx8iVTi1Hgq/SURA?node-id=517-2614
- Test de la app (revisión del equipo y 2 usuarios externos, 9 y 10 dic): sección "Sprint 3 - Test de la app" de la pizarra FigJam, https://www.figma.com/board/ok6Fd2RijIisx8iVTi1Hgq/SURA?node-id=524-2977
- Las tres pruebas juntas están también en la página Recorrido cruzado del archivo Hi-Fi.

Las 11 observaciones del test de la app se corrigieron en el Sprint 4 (SCRUM-213 a SCRUM-223), primero en Figma, si llevaban diseño, y luego en la app, y se probaron en el móvil el 15 dic. Qué cambió cada una y en qué carpeta está en [TRAZABILIDAD.md](TRAZABILIDAD.md).

## Ejecutarla en local

### Requisitos

- Node 22.
- Con Anaconda, el entorno ya está definido en `environment.yml`:

  ```bash
  conda env create -f environment.yml
  conda activate sura
  ```

### Instalar y arrancar

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173). En el escritorio, la app se ve centrada con el tamaño de un móvil (393 × 852).

### Versión de producción

```bash
npm run build
npm run preview
```

`npm run build` deja la versión de producción en la carpeta `dist/`, con el modo sin cobertura (service worker) incluido. `npm run preview` la sirve en local para probarla.

## Publicación

La app se publica en Vercel desde este repositorio: https://sura-ivory.vercel.app

## Datos simulados

No hay servidor: la app usa datos de ejemplo guardados en `src/datos/` (la Finca Los Altos con sus lotes Lote Producción, Vacas Secas y Vaconas, los líderes con collar de cada lote, los aretes, las alertas y los sectores sin cobertura). Las zonas no vienen de un archivo: son las que se dibujan y se envían en el mapa, ancladas a sus coordenadas, y duran mientras la app está abierta.

## Mapa de satélite

El mapa usa las teselas de satélite de Esri World Imagery (ArcGIS Location Platform) con MapLibre GL JS. La clave no está en el repositorio: se guarda en un archivo `.env.local` en la raíz del proyecto, que Git ignora (está en `.gitignore`) y nunca se sube.

1. Copia `.env.example` como `.env.local`.
2. Escribe tu clave en la línea `VITE_ARCGIS_KEY=`, sin comillas:

   ```
   VITE_ARCGIS_KEY=TU_CLAVE
   ```

3. Vuelve a arrancar `npm run dev` (Vite solo lee `.env.local` al arrancar).

Sin clave, el mapa es una imagen fija (`public/mapa/fondo-mapa.png`) o, si no está, un fondo gris con el texto "Mapa".

En Vercel, la clave está en el proyecto (Settings, Environment Variables) con el nombre `VITE_ARCGIS_KEY`; si se cambia, hay que volver a publicar, porque Vite la incluye al compilar. Como la app se ejecuta en el navegador, la clave acaba dentro del código publicado, así que en ArcGIS está limitada a la web publicada (sura-ivory.vercel.app) y al entorno local (localhost:5173): desde otro sitio no funciona.

## Organización del código

- `src/app/`: rutas, barra de pestañas y marco del móvil.
- `src/componentes/`: componentes comunes, copiados de la página Components del prototipo en Figma.
- `src/datos/`: datos simulados en JSON.
- `src/estado/`: estado global (Zustand), con el mapa y las zonas.
- `src/estilos/tokens.css`: colores, tipografía, espacios, radios y sombras del prototipo.
- `src/flujos/`: una carpeta por historia de usuario, con una pantalla por archivo (el nombre empieza por su número del sitemap).

Cada commit empieza por la clave de su tarea de Jira. La relación entre cada historia, su fila en Figma, su carpeta y sus correcciones está en [TRAZABILIDAD.md](TRAZABILIDAD.md).
