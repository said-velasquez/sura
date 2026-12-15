# Trazabilidad

Cada historia de Jira (proyecto SCRUM) tiene su fila de pantallas en el archivo de Figma "Sura prototipo Hi-Fi" (página App), su carpeta en el código y su tarea de programar. Cada pantalla es un archivo con su número del sitemap en el nombre, y cada commit empieza por la clave de su tarea.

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
