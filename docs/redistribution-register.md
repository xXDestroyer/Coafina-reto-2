> Este informe conserva un estado anterior. Estado de cierre: [informe vigente](project-closing-report.md), [perfil factual y licencias](public-release-rights.md) y [despliegue](deploy-public.md). No se redistribuyen los originales; el perfil nuevo tiene revisión propia.

# Registro de redistribución — 29/11/2026

No se concede CC0 a todo Mapa Vivo. La publicación sigue pendiente; no se infiere
permiso por estar un documento en Internet, adjunto a este chat o en un repositorio.
No se recibió todavía la declaración de autoría/licencia del equipo solicitada.

## Archivos exactos que detienen build:release

`release/research/manifest.json` existe, pero `distribution_approved` es false y
no tiene revisor, fecha, licencia, evidencia ni aprobación de privacidad por archivo.
Los siete candidatos están preparados, con SHA256 reales. No se cambió esa decisión
para forzar la compilación. Los originales siguen intactos en data/research.

| Candidato | Campos implicados en el original | Fuente original | Situación y solución aplicada | Decisión aún necesaria |
|---|---|---|---|---|
| zona9/master.json | originalSheets, records.original, contactos, horarios, direcciones, notas y selección | Excel Zona 9, directorio 2019 y Word final | Eliminadas hojas completas, celdas, contactos, horarios y direcciones. Lista blanca de campos; conserva 61 IDs históricos y selección 41, nombres, temas preliminares y referencias | Autorizar la compilación factual mínima y la selección propia; documentar revisión de términos de sus fuentes |
| zona9/word-research.json | facts.value/raw_value, provenance.cells/grid, review, history, descripciones, exposiciones, tarifas y contactos | DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx | No redistribuye los 80 hechos activos de descripción ni los 74 de exposiciones. Tampoco horarios, precios, teléfonos o correos. Solo nombres, coordenadas y 82 introducciones editoriales originales ES/EN. Se indican expresamente como textos nuevos, no traducciones de Cynthia | Aprobar publicación de nombres/coordenadas y presentación editorial, elegir condiciones para el texto propio; si se desea el Word completo, identificar autoría y permiso de cada párrafo |
| zona9/final-integration.json | propuestas.evidence/justification, annex, mapping_notes y valores propuestos narrativos | Word, matriz Jokabel y API Wikidata | Anexos y extractos retirados; resúmenes de propuestas redactados de nuevo; narraciones propuestas retenidas para revisión interna. wiki contiene datos estructurados CC0, que no licencian el resto del archivo | Aprobar el derivado mixto y sus resúmenes propios; verificar propuestas por separado |
| zona9/territories.json | nombres, identificadores candidatos y relación documental con las fichas | Campos territoriales Word, API y referencia municipal | Sin polígonos parroquiales ni documentos; conserva referencias y estados pendientes | Revisar atribución y autorización de la compilación documental; no afirmar que toda ella es CC0 |
| zona9/consolidation.json | correspondencias EC/QID, cifras históricas y decisiones analíticas | CSV de Jokabel y nueva captura API | Tabla factual y justificaciones nuevas; QID/etiquetas de API CC0, con revisión y URL. No incluye textos del Word | Aprobar el análisis del equipo y su atribución/licencia |
| ec.json | records.normalized/raw, matches, proposals y reports | Directorio, RMI y comparación anterior | No exporta directorios completos, coincidencias originales ni informes; mantiene borradores con resumen nuevo y enlaces | Autorizar la publicación del derivado de investigación; no tratar directorio y RMI como fuentes independientes automáticamente |
| integration.json | countries.*.matrix.original, workspace.records, contributions.original y notas | Matrices y propuestas de Jokabel | Celdas y textos originales retirados; conserva IDs, estados, QID y procedencia. Los valores narrativos propuestos se omiten; las referencias no certifican su contenido | Permiso de Jokabel para el derivado y elección de licencia de sus aportes originales |

Los candidatos son unos 775 KB sin comprimir frente a unos 12 MB de derivados
de revisión. La minimización no sustituye una autorización ni una revisión de derechos.
Las fichas públicas candidatas son deliberadamente más breves que las privadas:
conservan identificación, mapa, clasificación preliminar y referencias; no publican
el contenido investigado completo. Aceptar este perfil mínimo es una decisión del equipo.

## Distinción de recursos

| Recurso | Licencia/estado conocido | Tratamiento |
|---|---|---|
| Datos estructurados de Wikidata (incluidas etiquetas y descripciones del espacio de entidades) | CC0 1.0 según política oficial | Se mantienen por fuente, fecha y revisión. No extiende CC0 a documentos, páginas de proyecto o imágenes |
| Hechos externos: nombres, coordenadas, ubicación | Hechos individuales y compilaciones son cuestiones distintas; no se acreditó una licencia general de los directorios | Candidato mínimo con referencias, pendiente de aprobación fundada; no se declara propiedad de las instituciones ni inexistencia por una búsqueda incompleta |
| Descripciones propias del equipo | Autoría/licencia de los párrafos Word aún no declarada | Retenidos internamente hasta aclaración; las introducciones nuevas son propias de esta preparación y están etiquetadas, sin inventar hechos institucionales |
| Textos copiados/adaptados | No se pudo determinar la autoría de cada párrafo por el Word | Se retira todo párrafo narrativo importado del candidato, en vez de afirmar que es original por estar en el documento |
| Fotografías | Ninguna imagen institucional se incorpora a este paquete; licencia individual de Commons al consultarla | Marcador gráfico propio. P18 no concede CC0. Fotos ciudadanas siguen siendo borradores locales |
| Tipografías | Dancing Script y Press Start 2P, OFL 1.1; archivos de licencia y hashes existentes | Se conservan. Pixel Gamer y Sang Ratu no se integran ni publican; no hace falta reemplazar las alternativas actuales |
| Directorio PDF, Excel, Word y matriz XLSX | Sin permiso general de redistribución acreditado | Recursos internos, no emitidos al artefacto. La matriz original de Jokabel sigue en Git local por su integración anterior; no desplegar la raíz del repositorio |
| Polígono DMQ PUGS 2024 | CC BY 4.0; evidencia y cambios en public/geography/dmq.metadata.json | Incluido con atribución municipal; las parroquias de licencia pendiente no se incluyen |
| Datos personales/credenciales | Sin autorización de publicación | No publicar originales de revisión, teléfonos personales, correos, credenciales ni .env. Se retiraron también contactos institucionales del candidato por minimización |
| Código propio del equipo | El repositorio no tiene una licencia general elegida | No se inventa MIT/CC0. Decidir una licencia de reutilización si se pretende software abierto; esto es distinto de autorizar el despliegue del proyecto propio |
| Leaflet / MarkerCluster | BSD-2-Clause / MIT, comprobadas en los paquetes instalados | Avisos completos conservados en public/THIRD_PARTY_NOTICES.txt, junto a OFL, OSM y atribución territorial |

Referencia oficial de la separación de licencias:
[Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing).
No es una determinación jurídica general sobre todos los posibles derechos de terceros.

## Autorizaciones concretas pendientes

1. Confirmar si se acepta publicar el **perfil mínimo preparado** o si deben publicarse
   también descripciones/exposiciones investigadas. En el segundo caso, Cynthia debe
   identificar los párrafos originales, los adaptados y sus permisos; el equipo solo
   puede licenciar aquello sobre lo que tenga derechos suficientes.
2. Cynthia/equipo: confirmar procedencia y permiso/fundamento de publicación de la
   selección y sus nombres/coordenadas. Indicar licencia elegida y responsable.
3. Jokabel: autorizar la redistribución de su matriz derivada, correspondencias,
   propuestas y código en este proyecto; indicar condiciones o licencia de sus aportes.
4. Revisor designado: revisar privacidad y derechos de los siete archivos exactos,
   registrar fecha y evidencia por archivo. No basta con marcar un booleano.
5. Elegir, si se desea, licencia del código propio y de los textos propios. La licencia
   de cada fuente ajena se mantiene separada.

Tras esas respuestas se puede completar el manifiesto con evidencia real, volver
a verificar hashes, ejecutar build:release y revisar dist. No hay claves privadas
necesarias para ese build estático. No se necesita publicar Word ni ejecutar Python
en Vercel: el paquete autorizado se incorpora explícitamente a Git tras aprobación.
