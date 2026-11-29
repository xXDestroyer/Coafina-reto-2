# Revisión de permisos para el cierre público

29/11/2026. Revisión de los registros existentes y de Git; no nueva investigación de
museos, contactos ni fuentes externas. No es una autorización general de obras ajenas.

## Contenido vigente de la aplicación

| Contenido | Evidencia de permiso/procedencia | Estado |
|---|---|---|
| Descripciones y exposiciones ES/EN del Word definitivo | Confirmación expresa del usuario de autoría del equipo y CC BY 4.0; `config/publication-policy.json`, bloque `original_word_narratives_authorization` | Cubiertas para publicación literal, atribución Mapa Vivo — Eternal Horizon |
| Otros textos nuevos de Mapa Vivo | Elección expresa CC BY 4.0 registrada en la misma política | Cubiertos con atribución; no licencia obras de terceros |
| Nombres, contactos institucionales, dirección, horarios, tarifas, fechas y coordenadas | Fuente principal Word revisada por el equipo, referencias conservadas, revisión de campo en el perfil público | Conservados como datos institucionales documentados; no declarar CC0 para toda la compilación ni garantizar vigencia actual |
| Campos estructurados de Wikidata | Capturas/revisiones con procedencia, CC0 | Reutilizables bajo sus condiciones; capturas históricas identificadas |
| Siete JSON en `release/research/` | Hashes y fundamento por archivo en `manifest.json`; revisión de contenido y privacidad | Paquete aprobado para compilar; no autorización de push/despliegue |
| Límite DMQ | `public/geography/dmq.metadata.json`: atribución municipal, CC BY 4.0, modificación y hash | Avisos conservados |
| Dancing Script y Press Start 2P | Archivos OFL en `public/fonts/`, avisos de terceros | Fuentes incluidas con sus licencias |
| Sang Ratu y Pixel Gamer | Sin permiso compatible acreditado en los registros previos | No incluidas; no ampliar la autorización del Word a estas fuentes |
| Fotografías de terceros | No hay autorización genérica para una imagen por estar en P18 | No se incorpora ninguna foto pendiente; se mantiene el elemento gráfico propio |
| Bibliotecas | Avisos BSD/MIT y OFL conservados en `public/THIRD_PARTY_NOTICES.txt` | No retirarlos |
| Código propio y colaborativo | Autoría y commits preservados, integración autorizada | No asignar una nueva licencia general al código de otras personas; decisión de licencia de software separada de CC BY para textos |
| Documentos oficiales por recibir | Aún no recibidos para la selección definitiva | Pendientes por archivo; lista vacía en `entregables/manifest.json` |

La confirmación del usuario cubre específicamente el texto original del equipo, no
los PDF de directorios, la maquetación de una institución ni sus fotografías. El archivo
Word completo permanece interno: se autorizaron sus contenidos descriptivos, no se
seleccionó ese documento como entregable descargable. Ningún contenido vigente del
paquete se retira ni sustituye en este bloque.

## Archivos históricos con restricciones pendientes

Los cinco archivos siguientes no están en el árbol actual ni en `dist`. Se conservan
físicamente como investigación ignorada y en respaldos; sus blobs permanecen en el
historial del aporte integrado `e911b40` y del aporte remoto `f44ecc2` de Jokabel.
No se los seleccionó para `entregables/`.

| Archivo | Contenido / origen | Permiso pendiente y acción antes de una nueva publicación del historial |
|---|---|---|
| `deliverables/zona9/Matriz_Auditoria_Zona9_DMQ.xlsx` | Matriz de Jokabel: conciliación, completitud, propuestas y metodología, con derivados de fuentes | Verificar permiso para el documento completo y sus componentes; el permiso de descripciones del Word no lo cubre automáticamente |
| `deliverables/zona9/conciliacion-qid-dmq.csv` | Conciliación histórica de los 61 registros | Revisar condiciones de la compilación y notas originales; no asumir que cada columna es CC0 |
| `deliverables/zona9/propuestas-zona9.json` | Borradores originales y evidencias narrativas de Jokabel | Confirmar permiso para narraciones/componentes de terceros; el perfil público adaptado es distinto del archivo original |
| `deliverables/zona9/propuestas-zona9.csv` | Versión tabular de esos borradores | Mismo pendiente que el JSON; no adoptarlo como propuestas finales aprobadas |
| `deliverables/zona9/pagina/index.html` | Página original de resultados y narrativas | Revisar textos y recursos del documento completo antes de redistribuir esa versión |

También aparece `deliverables/matriz/Matriz_comparativa_Mapa_Vivo.xlsx` en el historial
del repositorio independiente de Jokabel, commit `78f53ab`, recuperado como referencia
de auditoría. Ese commit **no es ancestro de la rama actual**: no se incorpora por
publicar esta rama. Su permiso para el XLSX completo no está acreditado; no copiarlo
ni seleccionar ese archivo antiguo.

Los documentos originales Word/Excel/PDF del entorno privado y los ZIP de fuentes no
se incorporan. El examen de extensiones en el historial encontró los dos XLSX citados
y `.env.example` (solo opciones deshabilitadas, sin credenciales). No se detectó un
archivo `.env` real versionado en esa revisión. Eso no certifica la ausencia de secretos
en cada objeto histórico de cualquier tipo ni sustituye revisar los documentos futuros.

## Límite del historial y decisión pendiente

Eliminar un archivo del árbol actual no borra su contenido de commits anteriores.
La compilación y auditoría de `dist` pasan, pero una publicación de la rama conserva
sus ancestros. Antes del push definitivo se debe resolver el permiso de esos cinco
archivos históricos o acordar expresamente cómo tratar ese historial. No se realizó
reescritura, eliminación de ramas, force push ni cambio de autoría. Ya existen copias
remotas del PR; una limpieza local no asegura retirarlas de todas las copias.

La decisión no exige modificar los 1.458 valores aprobados del Word ni el frontend.
No se hará una limpieza unilateral. Queda documentada junto con la recepción y aprobación
de los documentos finales para la revisión previa a publicar.
