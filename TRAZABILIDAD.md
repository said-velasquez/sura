# Trazabilidad

Cada historia de Jira (proyecto SCRUM) tiene su fila de pantallas en el archivo de Figma "Sura prototipo Hi-Fi" (página App), su carpeta en el código y su tarea de programar. Cada pantalla es un archivo con su número del sitemap en el nombre, y cada commit empieza por la clave de su tarea. Al final está el hilo de cada fallo de las pruebas hasta su corrección.

| Historia | Nombre | Fila de Figma (página App) | Carpeta del código | Tarea de programar |
| --- | --- | --- | --- | --- |
| SCRUM-86 | Delimitar el nuevo potrero y bloquear la carretera | Flujo 1 - Delimitar el nuevo potrero y bloquear la carretera | `src/flujos/flujo-1/potrero-y-bloqueo/` | SCRUM-142 |
| SCRUM-87 | Enviar la ruta a los collares de los líderes | Flujo 1 - Enviar la ruta a los collares de los líderes | `src/flujos/flujo-1/ruta-y-envio/` | SCRUM-143 |
| SCRUM-122 | Consultar mis lotes y los collares de sus líderes | Flujo 1 - Consultar mis lotes y los collares de sus líderes | `src/flujos/flujo-1/rebano/` | SCRUM-144 |
| SCRUM-123 | Entender Sura la primera vez que la abro | Flujo 1 - Entender Sura la primera vez que la abro | `src/flujos/flujo-1/bienvenida-y-recorrido/` | SCRUM-145 |
| SCRUM-167 | Crear mi cuenta y dejar lista mi finca la primera vez | Flujo 1 - Crear mi cuenta y dejar lista mi finca la primera vez (0.6 Todo listo está en la fila de la bienvenida; desde el 3 dic el paso 1 tiene tres pantallas: 0.3 Sin marcar, 0.3b Buscar la ubicación y 0.3 Dónde está tu finca; desde el Sprint 4, 0.7 Cuenta, de SCRUM-219, en `0-7-Cuenta.tsx`) | `src/flujos/flujo-1/cuenta-y-alta/` | SCRUM-184 |
| SCRUM-168 | Ver, renombrar, editar y eliminar mis zonas guardadas | Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas (desde el Sprint 4, con 5.4 Editar forma o Editar puntos y 5.5 Enviando la zona, de SCRUM-215, en `5-4-EditarZona.tsx`) | `src/flujos/flujo-1/zonas/` | SCRUM-185 |
| SCRUM-202 | Añadir un lote nuevo y vincular los collares de sus líderes | Flujo 1 - Añadir un lote nuevo y vincular los collares de sus líderes (3.2, 3.3, 3.3b y 3.3c; el botón Añadir lote está en 3.0 Rebaño) | `src/flujos/flujo-1/anadir-lote/` | SCRUM-203 |
| SCRUM-88 | Enterarse al momento de que un animal se ha separado | Flujo 2 - Alerta de fuga | `src/flujos/flujo-2/aviso-de-fuga/` | SCRUM-148 |
| SCRUM-89 | Saber dónde buscar al animal y dar el aviso por cerrado | Flujo 2 - Alerta de fuga | `src/flujos/flujo-2/buscar-y-cerrar/` | SCRUM-149 |
| SCRUM-124 | Descargar el mapa de la zona alta antes de salir | Flujo 3 - Mapa sin cobertura | `src/flujos/flujo-3/descargar-sector/` | SCRUM-150 |
| SCRUM-125 | Eliminar los sectores guardados que ya no uso | Flujo 3 - Mapa sin cobertura | `src/flujos/flujo-3/eliminar-sector/` | SCRUM-151 |

## Pantallas compartidas entre historias

Algunas pantallas de Figma son estados de una misma pantalla de la app. Van en un solo archivo, en la carpeta de la historia que la crea, y el comentario de arriba del archivo lista todos sus nodos de Figma:

- `1-0-MapaInicio.tsx` (SCRUM-86) incluye 1.0 con las zonas activas y con las zonas pendientes de envío (SCRUM-87), con la alerta abierta (SCRUM-88) y con la alerta resuelta (SCRUM-89).
- `4-0-SectoresGuardados.tsx` (SCRUM-124) incluye 4.0 sin el sector eliminado y solo Sector Alta Montaña (SCRUM-125). El modal 4.0.1 (`4-0-1-ConfirmarEliminacion.tsx`, SCRUM-125) se abre encima de esta pantalla.
- `3-0-ListaDeLotes.tsx` (SCRUM-122) incluye el botón Añadir lote y el lote nuevo, Novillas, con el resumen "4 lotes, 233 animales" (SCRUM-202). Novillas sale también en el selector de lote del mapa (`SelectorDeLote.tsx`), que lee los lotes del store.
- La pestaña Alertas muestra `2-2-AlertaActiva.tsx` (SCRUM-88) mientras hay una alerta abierta y `2-1-SinAlertasActivas.tsx` (SCRUM-89) cuando no la hay.

## Esqueleto de la app

El esqueleto (entorno, componentes base, datos simulados y navegación entre las pantallas vacías de los tres flujos) se hizo en la tarea SCRUM-141, con las subtareas SCRUM-163 (entorno), SCRUM-164 (Flujo 1), SCRUM-165 (Flujo 2) y SCRUM-166 (Flujo 3). En el Sprint 3, las tareas de programar de la tabla cambiaron cada pantalla vacía por su diseño de Figma, con los temporizadores del prototipo (por ejemplo, los 1,8 s de la búsqueda de collares en 0.5 y 3.3).

## Correcciones del Sprint 4: del test de la app al código

El test de la app (9 y 10 dic) dejó 11 observaciones: 2 de la revisión del equipo y 9 de los 2 usuarios externos. Cada una tiene su fila en el registro de la pizarra FigJam (sección "Sprint 3 - Test de la app", https://www.figma.com/board/ok6Fd2RijIisx8iVTi1Hgq/SURA?node-id=524-2977), su tarea en Jira, hija de la épica SCRUM-81 "Validación con usuarios", y sus commits, que empiezan por la clave de la tarea (`git log --grep="^SCRUM-213:"`). Las que llevan diseño se hicieron primero en Figma (página App, Foundations o Components del archivo Hi-Fi) y luego en el código. Todas se probaron en el móvil el 15 dic, y los criterios de aceptación de las historias afectadas están al día en Jira.

| Fila del registro | Severidad | Problema | Tarea | Historia | Qué cambió | Dónde está en el código |
| --- | --- | --- | --- | --- | --- | --- |
| 2 (equipo) | Media | El mapa no se puede mover | SCRUM-213 | SCRUM-86 y SCRUM-167 | Se arrastra con un dedo o el ratón; al dibujar, con dos dedos o la rueda. Zonas, rebaño, líderes y pin anclados a coordenadas. Solo comportamiento, sin pantalla nueva en Figma | `src/componentes/SuperficieDelMapa.tsx`, `gestoDelMapa.ts`, `src/estado/mapa.ts` |
| 3 (usuario) | Media | No se puede acercar ni alejar | SCRUM-214 | SCRUM-86, SCRUM-89 y SCRUM-167 | Zoom con dos dedos, la rueda y los botones + y - (0.3, 1.0 y 1.5) | `src/componentes/ControlDeZoom.tsx`, `src/estado/mapa.ts` |
| 1 (equipo) | Media | Editar una zona entraba en el flujo de crear | SCRUM-215 | SCRUM-168 | Pantalla 5.4 de un solo paso con "Cancelar" y "Guardar y enviar". El 15 dic, el potrero y la zona bloqueada se mueven también enteros con el asa del centro | `src/flujos/flujo-1/zonas/5-4-EditarZona.tsx`, `src/componentes/AsaParaMover.tsx` |
| 6 (usuario) | Media | Herramientas de dibujo activas tras sincronizar | SCRUM-216 | SCRUM-86 y SCRUM-87 | Con un potrero activo, el mapa deja solo "Nuevo potrero"; editar, desde Zonas | `src/flujos/flujo-1/potrero-y-bloqueo/1-0-MapaInicio.tsx`, `src/estado/zonas.ts` |
| 4 (usuario) | Media | La zona bloqueada solo era un rectángulo | SCRUM-217 | SCRUM-86 | Se dibuja por puntos. El 15 dic, puede ser un área (se cierra en el primer punto) o una línea (se termina en el último), pintada como una franja | `src/flujos/flujo-1/potrero-y-bloqueo/1-3-BloquearZona.tsx`, `trazo.ts`, `src/componentes/franja.ts` |
| 5 (usuario) | Media | Descargar sector sin ver los lotes | SCRUM-218 | SCRUM-124 | 4.1 enseña los lotes con sus zonas para elegirlos, y el recuadro "Otra zona" | `src/flujos/flujo-3/descargar-sector/4-1-DescargarSector.tsx` |
| 7 (usuario) | Media | No hay pantalla de cuenta ni cerrar sesión | SCRUM-219 | SCRUM-167 | Pantalla 0.7 Cuenta desde el mapa; "Cerrar sesión" vuelve a 0.1 Entrar | `src/flujos/flujo-1/cuenta-y-alta/0-7-Cuenta.tsx`, `src/app/ConSesion.tsx` |
| 8 (usuario) | Leve | Solo un lote tenía datos de sus líderes | SCRUM-220 | SCRUM-122 | Cada lote tiene sus líderes con collar y sus aretes, también los lotes añadidos | `src/datos/lideres.json`, `src/flujos/flujo-1/rebano/3-1-DetalleDeLote.tsx` |
| 9 (usuario) | Leve | El recorrido no tiene Atrás | SCRUM-221 | SCRUM-123 | Botón "Atrás" desde el paso 2 del recorrido | `src/componentes/PasoDelRecorrido.tsx`, `src/flujos/flujo-1/bienvenida-y-recorrido/Recorrido.tsx` |
| 10 (usuario) | Leve | Entrar con Google o Apple | SCRUM-222 | SCRUM-167 | "Continuar con Google" y "Continuar con Apple" en 0.1 y 0.2, simulados | `src/flujos/flujo-1/cuenta-y-alta/0-1-Entrar.tsx`, `0-2-CrearCuenta.tsx` |
| 11 (usuario) | Leve | No gustan los iconos de las vacas | SCRUM-223 | Componentes base | Icono de vaca y marcador del rebaño nuevos. El 15 dic, los líderes van sin etiqueta y al tocar uno se abre su hoja | `src/componentes/MarcadorDeLider.tsx`, `MarcadorDeSeguidor.tsx`, `HojaDeLider.tsx` |

Las ampliaciones del 15 dic (filas 1, 4 y 11) salieron de la revisión del equipo al probar la app en el móvil, no del test con usuarios. Están anotadas en el registro de FigJam y en la descripción de cada tarea de Jira.

## Correcciones anteriores, del prototipo

Las pruebas del prototipo (recorrido cruzado en clase, 2 usuarios externos y las observaciones de la profesora en la Entrega 2 y en la Sprint Review del Sprint 2) se corrigieron en Figma antes de programar, así que el código ya nació con ellas. Su registro está en la sección "Fase 5 - 4 - Registro de pruebas del prototipo" de la pizarra FigJam (https://www.figma.com/board/ok6Fd2RijIisx8iVTi1Hgq/SURA?node-id=517-2614), con sus tareas SCRUM-140, SCRUM-152, SCRUM-167, SCRUM-168, SCRUM-186, SCRUM-201 y SCRUM-202.
