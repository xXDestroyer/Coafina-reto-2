> Actualización: [consentimiento colectivo registrado](publication-rights-review.md). Los aportes originales de los cuatro integrantes están autorizados bajo CC BY 4.0, atribución Mapa Vivo — Eternal Horizon; conservación de los cinco archivos históricos aprobada. Las notas anteriores de falta de permiso de integrantes quedan superadas. Se mantienen las licencias de terceros y la espera de documentos finales/aprobación del push.

> Actualización de referencia: [restauración del Word definitivo](institutional-restoration-report.md). El equipo confirmó autoría y publicación CC BY 4.0 de sus descripciones/exposiciones. Se conservan literalmente 1.458 valores no vacíos, incluidos contactos y operación; las exclusiones generales del perfil mínimo descritas abajo son históricas.

# Derechos del perfil público mínimo

Decisión registrada el 29/11/2026: Ariel eligió **CC BY 4.0, con atribución a
Mapa Vivo — Eternal Horizon**, exclusivamente para los textos nuevos redactados
para el proyecto. No se inventa una autorización de Cynthia, Jokabel ni terceros.
La instrucción de preparar el perfil mínimo no autoriza todavía push o despliegue.

El cambio respecto al candidato anterior es material: no se reproduce el directorio
completo ni su estructura, las celdas del Excel, los párrafos del Word, los textos
originales de propuestas ajenas, fotografías o documentos. Se publican hechos
seleccionados en un esquema nuevo, referencias externas y textos escritos de nuevo.
Los 20 registros excluidos se conservan como IDs de trazabilidad y agregados,
sin reeditar sus fichas históricas. El inventario educativo conserva 41 instituciones.

| Archivo público | Contenido y procedencia | Condiciones y restricción resuelta |
|---|---|---|
| zona9/master.json | 41 nombres y clasificación educativa preliminar propia, IDs históricos, referencias y estados | Metadatos factuales, no copia del directorio; sin hojas originales, contactos, horarios, direcciones ni notas extensas. Los textos nuevos tienen atribución del proyecto |
| zona9/word-research.json | Nombres, 41 coordenadas documentadas e introducciones ES/EN escritas de nuevo | No se publican descripciones/exposiciones del Word. Redacción nueva CC BY 4.0; hechos individuales referenciados sin atribuir licencia al documento original. Coordenadas sin revisión automática de exactitud |
| zona9/final-integration.json | Datos de entidades de Wikidata, comparación factual, ocho acciones del documento de cierre reconstruidas y resumidas de nuevo | Campos de Wikidata CC0; texto nuevo CC BY 4.0; Word, anexos y párrafos originales no incluidos. Las propuestas no son verificaciones ni ediciones |
| zona9/territories.json | Nombres, códigos y QID candidatos con procedencia | Hechos territoriales y referencias; ningún polígono parroquial de licencia pendiente. No equivale a identidad administrativa aprobada |
| zona9/consolidation.json | Comparación factual de los once QID y estadística de auditoría | Datos API CC0; análisis y explicaciones nuevos CC BY 4.0. Resultados históricos con fecha y límites, sin cuerpos de documentos |
| ec.json | Borradores con valores factuales y resúmenes nuevos | Sin registros completos del directorio/RMI ni informes; originales de evidencia y contribuciones retirados; fuentes como enlaces, no como textos copiados |
| integration.json | Matriz factual nueva de la selección actual y aportes analíticos referenciados | La matriz original de Jokabel queda interna. No se redistribuyen sus celdas ni narraciones; se conserva atribución factual y enlace a su contribución. No se le adjudica una licencia nueva |

No se afirma CC0 para toda la compilación ni CC BY para obras ajenas. Los hechos,
la expresión original y las bases de datos son cuestiones diferentes; aquí no se
transfiere una supuesta licencia del documento a los hechos seleccionados.
La política de [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) distingue
los datos de entidades CC0 de otros contenidos y advierte sobre importar compilaciones.
Esta revisión técnica limita el contenido distribuido; no es una autorización
ficticia de propietarios ajenos ni una declaración jurídica universal.

## Recursos y revisión

- Mapas: teselas OSM con atribución; no se empaquetan ni descargan masivamente.
- Límite DMQ: CC BY 4.0 municipal, atribución y simplificación en dmq.metadata.json.
- Fuentes: Dancing Script y Press Start 2P, OFL, con avisos. No Sang Ratu/Pixel Gamer.
- Fotografías: ninguna foto sin permiso se incluye. Commons se consulta con licencia individual.
- Contactos y secretos: no se incluyen en el perfil; las propuestas de aportes siguen locales.
- Código: derechos de sus respectivos contribuyentes, sin asignar una licencia general
  en su nombre. La integración aportada al repositorio se conserva con atribución.

`pipeline.release_review` comprueba el perfil, su selección, exclusiones, claves
sensibles, rutas de computadora, datos originales y hashes. El actor se registra
como revisión técnica de Codex; no se finge una revisión humana de museos o permisos
de terceros. El manifiesto solo acredita elegibilidad del contenido de este perfil;
`remote_publication_authorized` permanece false en la política.

## Repositorio y limitación histórica

Cinco originales dejaron de versionarse en el árbol actual: matriz XLSX, conciliación
CSV, propuestas JSON/CSV y página de resultados con investigación original. Se
conservan físicamente en sus rutas locales, ignorados por Git, y en los respaldos.
No se borró ni reescribió historial: los commits anteriores y el PR público ya contienen
versiones históricas. Eliminar esos objetos del repositorio remoto exigiría una
decisión separada de limpieza de historial; no se ejecutó force push ni se promete
que una eliminación del árbol borre el pasado. No se detectaron credenciales en
los archivos actuales revisados; no se certifica un escaneo exhaustivo de todos
los objetos históricos. Revisar esa limitación antes del push definitivo.
