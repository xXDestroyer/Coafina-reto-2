# Revisión de permisos — consentimiento colectivo registrado

29/11/2026. Ariel comunicó el consentimiento colectivo de los cuatro integrantes:
todas sus aportaciones originales a Mapa Vivo se publican bajo CC BY 4.0, atribución
**Mapa Vivo — Eternal Horizon**. Incluye investigaciones, matrices, propuestas,
documentos, metodología, textos y demás aportaciones originales. Se registró en
`config/publication-policy.json` y `LICENSE.md`, sin simular firmas individuales.
La autorización no se extiende a obras de terceros. No se investigaron museos.

Queda resuelto el pendiente basado exclusivamente en falta de autorización de los
integrantes. Ariel acepta expresamente conservar los cinco archivos históricos de
Jokabel. Se prepara integración normal, conservando commits y autores, sin reescritura
ni rama de publicación independiente por ese motivo. Push y despliegue siguen sin autorizar.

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
| Aportaciones originales propias y colaborativas | Consentimiento colectivo comunicado por Ariel, registrado en política y LICENSE.md | CC BY 4.0 para lo original del equipo; código y demás recursos de terceros conservan sus licencias |
| Documentos oficiales por recibir | Aún no recibidos para la selección definitiva | Pendientes por archivo; lista vacía en `entregables/manifest.json` |

El consentimiento colectivo cubre las aportaciones originales del equipo, no
los PDF de directorios, la maquetación de una institución ni sus fotografías. El archivo
Word completo permanece interno: se autorizaron sus contenidos descriptivos, no se
seleccionó ese documento como entregable descargable. Ningún contenido vigente del
paquete se retira ni sustituye en este bloque.

## Cinco archivos históricos: autorización de integrantes resuelta

Los cinco archivos siguientes no están en el árbol actual ni en `dist`. Se conservan
físicamente como investigación ignorada y en respaldos; sus blobs permanecen en el
historial del aporte integrado `e911b40` y del aporte remoto `f44ecc2` de Jokabel.
No se los seleccionó para `entregables/`.

| Archivo | Contenido / origen | Estado actual |
|---|---|---|
| `deliverables/zona9/Matriz_Auditoria_Zona9_DMQ.xlsx` | Matriz de Jokabel: conciliación, completitud, propuestas y metodología | Aportación original cubierta por CC BY 4.0; conservación histórica aprobada. No contiene medios ni documentos incrustados en `xl/media/` o `xl/embeddings/` |
| `deliverables/zona9/conciliacion-qid-dmq.csv` | Conciliación histórica de 61 registros con hechos, QID y notas | Notas/organización originales del equipo cubiertas; datos Wikidata mantienen CC0. No se licencia el PDF de origen |
| `deliverables/zona9/propuestas-zona9.json` | Diez borradores originales y referencias de Jokabel | Textos originales cubiertos; siguen siendo borradores históricos, no selección final ni ediciones verificadas |
| `deliverables/zona9/propuestas-zona9.csv` | Versión tabular de los diez borradores | Mismo consentimiento del JSON; mantener procedencia y condiciones de terceros |
| `deliverables/zona9/pagina/index.html` | Página histórica de resultados y narrativas | Textos/diseño originales cubiertos; se mantienen avisos particulares de datos y límite municipal |

La página histórica no contiene etiquetas de imagen ni scripts externos en el examen
realizado; carga Overpass desde Google Fonts. Overpass es OFL 1.1 según su
[licencia oficial](https://raw.githubusercontent.com/google/fonts/main/ofl/overpass/OFL.txt),
y no se relicencia como CC BY. El límite incorporado tiene atribución municipal CC BY
4.0 y los datos Wikidata su aviso CC0. No se convierte esta página antigua en entregable
final ni se vuelve a incorporar al paquete de producción. No se identificó una
restricción específica de terceros que requiera retirar esos cinco archivos del
historial en esta revisión; no se afirma un permiso genérico sobre sus fuentes externas.

`deliverables/matriz/Matriz_comparativa_Mapa_Vivo.xlsx` también aparece en el repositorio
independiente de Jokabel, commit `78f53ab`. La autorización colectiva cubre su aportación
original, pero ese commit no es ancestro de la rama actual y no se incorpora ni se
selecciona ese documento antiguo. Los componentes de terceros conservarían sus condiciones.

Los documentos originales Word/Excel/PDF del entorno privado y los ZIP de fuentes no
se incorporan. El examen de extensiones en el historial encontró los dos XLSX citados
y `.env.example` (solo opciones deshabilitadas, sin credenciales). No se detectó un
archivo `.env` real versionado en esa revisión. Eso no certifica la ausencia de secretos
en cada objeto histórico de cualquier tipo ni sustituye revisar los documentos futuros.

## Integración normal y pendientes reales

Se conserva el historial y sus autores. El permiso de los integrantes y la decisión de
retener los cinco archivos están resueltos: no se requiere otra autorización de Jokabel
solo para esas aportaciones originales, ni limpiar/reconstruir main por ese motivo.
No se reescribe, elimina o modifica remotamente ningún archivo o rama.

Siguen fuera de producción Sang Ratu y Pixel Gamer sin permiso acreditado, documentos
institucionales de terceros sin autorización de redistribución e imágenes sin licencia
individual. No son bloqueos de la compilación porque no se incluyen. Los recursos
abiertos ya incluidos conservan sus avisos y condiciones.

La carpeta `entregables/` espera los archivos definitivos de Ariel. El consentimiento
colectivo cubre lo original del equipo en esos futuros documentos; aún hay que aprobar
qué versiones se incorporan y comprobar por archivo cualquier recurso de terceros o
dato privado. Licencia, selección de documentos y aprobación del push son decisiones
diferentes. No se seleccionó ningún documento ni se autorizó publicación remota.

Las declaraciones de pendientes por autoría en informes anteriores son históricas y
quedan superadas por este consentimiento. Los 1.458 valores del Word y las funciones
permanecen intactos. No se afirma que esta revisión certifique todos los objetos del
historial ni conceda derechos sobre obras ajenas.
