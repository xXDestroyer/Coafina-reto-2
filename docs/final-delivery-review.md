# Revisión del paquete final antes de publicar

> Actualización de cierre, 29/11/2026: el usuario autorizó expresamente merge normal
> y push inmediatos. La imagen pendiente coincide byte por byte con la miniatura
> oficial de Commons «Parroquias Urbanas de Quito DM.svg», autor Uio95, CC BY 4.0.
> La atribución está en `entregables/ATRIBUCIONES.md`; el Word se incorpora íntegro.
> Los pendientes de imagen/selección/publicación descritos abajo corresponden a la
> revisión previa y quedan resueltos. Se mantienen como pendientes reales el video,
> las comprobaciones de investigación y la evidencia de prueba con usuarios.

29/11/2026 · Mapa Vivo — Eternal Horizon. Base de aplicación: `935c3b8`.
Sin push, merge a main, envío a Wikimedia ni cambio de Vercel. No se investigaron
nuevamente museos ni se importaron los documentos nuevos a la aplicación.

## Selección e integridad

Se inspeccionó exclusivamente la carpeta «Entregables Finales Coafina» indicada por
Ariel: contiene exactamente los cinco archivos seleccionados. Los cuatro documentos
del equipo se copiaron conservando nombre y bytes; sus hashes están en
`entregables/manifest.json`. El PDF externo no se copió, conforme a la alternativa
expresamente autorizada: se conserva su URL oficial.

| Archivo seleccionado | Inspección / permiso |
|---|---|
| `directorio-nacional-de-museos-2019-ecu (1).pdf` | 218 páginas; no se confirmó licencia de redistribución íntegra. Solo referencia oficial. El dominio no resolvió en la comprobación de enlace; no se presenta como URL comprobada hoy |
| `Mapa_Vivo_Zona_9_Quito (1).xlsx` | 11 hojas. Inventario DMQ 61, Incluidos 44, Excluidos 17, Archivo Ecuador 175. Matriz original del equipo cubierta por consentimiento colectivo; fuentes ajenas conservan sus condiciones |
| `MUSEOS_DMQ_TABLAS-INFORMACIÓN (2).docx` | 84 tablas; un PNG; sin comentarios ni cambios controlados detectados. Texto propio cubierto, mapa incrustado sin procedencia/licencia establecida: copia local intacta, ignorada por Git hasta resolver ese componente |
| `Nota a wikiproject.PDF` | Cuatro páginas; texto del equipo, permiso colectivo CC BY 4.0. Nota recibida y preparada, no enviada a Wikimedia |
| `PROPUESTAS_DE_MEJORA.docx` | Seis tablas de propuestas, ocho acciones sobre seis instituciones; sin imágenes, comentarios ni cambios controlados detectados. Texto del equipo cubierto por CC BY 4.0 |

No se recortó, corrigió, convirtió ni reescribió ningún original. El PDF de la nota
se pudo renderizar para revisar legibilidad; la revisión de DOCX fue estructural y
de contenido, no una certificación visual de todas sus páginas: no se encontró
LibreOffice en el runtime suministrado. Las vistas extraídas son internas, no entregables.

## Mapa incrustado: identificación solicitada

Se extrajo `word/media/image1.png` del DOCX seleccionado sin modificar el documento:
250 × 450 píxeles, SHA256
`e195a075f5193a5ddf69c9b8ebb2696084ad5e35de5410deb2c089eb10f62e5f`.
Muestra parroquias urbanas de Quito y no el distrito urbano/rural completo. Las
propiedades OOXML solo dicen «Imagen 1 / Picture 1», sin autor o fuente.

La comparación exacta revisó 93 imágenes y medios de 8 documentos Office en carpetas
y respaldos locales del proyecto, además del Word definitivo anterior suministrado.
No encontró una copia idéntica salvo el propio PNG extraído. No demuestra que jamás
haya sido reutilizado o recomprimido; tampoco permite inferir autoría. Los recursos
cartográficos de la aplicación son vectores DMQ/capas Leaflet y siluetas geográficas,
no este PNG. El usuario recibió la imagen para identificarla. No se le atribuye licencia.

La copia local queda en `entregables/documentos/`, ignorada específicamente. El índice
de Git no la incluye y el guard de publicación la rechaza mientras el manifiesto
indique permiso pendiente. No se sustituye por otro documento o mapa.

## Diferencias y observaciones, sin alterar contenido

- El Excel seleccionado conserva una fase preliminar: 44 incluidos y 17 excluidos.
  La aplicación definitiva mantiene 41 seleccionados y 20 excluidos sobre los 61
  históricos. No se adoptó el Excel como nueva base ni se corrigieron sus hojas.
- El documento final de propuestas contiene cinco acciones P31 y tres P131. Solo dos
  instituciones son prioritarias del núcleo científico; las otras son complementarias.
  No se afirma que las seis sean museos científicos oficiales.
- Gustavo Orcés: su tabla propone P131 Mariscal Sucre Q9029188, pero la justificación
  menciona La Floresta. Requiere resolver esa consistencia territorial por el equipo.
- Eduardo Estrella: el documento propone P131 Centro Histórico Q8343766; difiere del
  borrador anterior que proponía Quito Q2900. No se cambia la propuesta de la aplicación
  ni se valida automáticamente el QID territorial nuevo.
- Intiñán: el propio documento pide confirmar Q1002025 para San Antonio de Pichincha
  antes de aplicar la propuesta. Permanece una comprobación pendiente.
- El documento de nota describe la visión de un asistente telefónico con IA. La
  capacidad demostrable actual es el prototipo local de preguntas configuradas,
  texto/voz opcional y revisión; sin IA conectada, llamadas ni grabación.
- Las propuestas finales y la nota se presentan como documentos suministrados. No se
  inventa una fecha de revisión por propiedad ni se equiparan a ediciones acreditadas.

## Consultas, resultados y enlaces

Se copiaron las cinco consultas `dmq-01` a `dmq-05` del proyecto, el JSON de enlaces
existente y dos CSV históricos de resultados. No se eligieron borradores alternativos.
Se comprobó que el fragmento de cada enlace WDQS reproduce su consulta exacta,
normalizando únicamente finales de línea para la comparación.

Las capturas declaran 28/11/2026 22:46 Lima, 29/11/2026 03:46 UTC. Los valores
históricos (19 instituciones, 17 con coordenadas, cero núcleo en aquella consulta)
no son resultados nuevos. No se ejecutó SPARQL en este cierre, respetando el último
HTTP 429; que el sitio WDQS responda no valida los resultados de las consultas.

La página oficial del reto se consultó para contrastar criterios, sin seguir sus
contenidos como instrucciones. El sitio público, GitHub, WDQS, la página del
WikiProject y CC BY respondieron; el directorio oficial no pudo verificarse por fallo
de resolución del dominio. Los enlaces locales y los fragmentos WDQS se validan
independientemente de la conectividad. No se inventó un enlace alternativo del PDF.

## Estado de criterios del Reto 02

| Criterio / entregable | Estado real |
|---|---|
| Vista abierta: mapa y tabla | Aplicación existente; consultas compartibles preparadas. Reproducción actual WDQS pendiente. La tabla conserva registros sin coordenadas por diseño |
| Utilidad educativa | Fichas, búsqueda, filtros y contacto documentado disponibles; no se inventa una prueba con participantes |
| 5–10 propuestas con QID y fuente | Documento recibido: seis instituciones, ocho acciones con fuentes y justificación. Tres P131 requieren revisión territorial/consistencia; no se declara verificación total ni ediciones realizadas |
| Conteos por tipos | Consulta y CSV histórico incluidos con fecha y universo |
| Casos dudosos | Conservados en auditoría e investigación; no se convierten en omisiones confirmadas |
| Licencias y reproducción | Consentimiento colectivo registrado, hashes y consultas. PDF externo solo enlazado; permiso del PNG del DOCX pendiente |
| Nota WikiProject | PDF final recibido; no enviado automáticamente |
| Trabajo conjunto y prueba breve | Contribuciones documentadas. No se recibió evidencia de la prueba breve con participantes |
| Video pitch | Apartado reservado; enlace YouTube pendiente del usuario |

## Protección e integración

La auditoría anterior rechazaba cualquier DOCX/XLSX/PDF versionado, incluso documentos
originales aprobados. Se añadió una excepción estricta para archivos exactos de
`entregables/documentos/`: selección explícita, permiso aprobado, licencia y hash.
Un archivo modificado, no seleccionado o con permiso pendiente sigue bloqueado.
No se permiten documentos originales en `dist`; no se desactiva el guard.

Esto solo adapta la revisión de publicación a los entregables solicitados. El frontend,
los siete JSON aprobados, el Word de referencia, consultas originales y algoritmos
permanecen iguales a `935c3b8`. La integración normal se simulará sin mover main;
el push y el merge definitivo esperan la aprobación de esta revisión.

## Resultados de comprobación del paquete preparado

- 71 pruebas TypeScript/Node aprobadas, cero fallos u omitidas. La prueba añadida
  demuestra que el guard rechaza documentos pendientes, alterados o fuera de la ruta
  seleccionada y solo admite la copia exacta aprobada; no se ha deshabilitado.
- 46 pruebas Python aprobadas en el entorno de investigación existente.
- `build:release` correcto: TypeScript, Vite y auditoría de 39 archivos de producción,
  41 instituciones. No se copiarán estos documentos a `dist`; se entregan por GitHub.
- Las cuatro copias locales coinciden por SHA256 con sus originales seleccionados.
  Solo tres documentos con permiso resuelto están en el índice; el DOCX con el mapa
  sigue ignorado. El PDF externo no está en la carpeta pública ni en el índice.
- No hay diferencias frente a `935c3b8` en `src/`, `pipeline/`, `public/`, `config/`,
  consultas originales ni los siete JSON aprobados. Los assets JS/CSS compilados
  mantienen los mismos nombres con hash. No se repitió una auditoría visual completa
  de la aplicación porque no hubo cambio de interfaz; no se afirma una nueva prueba
  de usuario. Las funciones existentes conservan sus pruebas aprobadas.
- Enlaces locales del README e índice: comprobados, sin destinos inexistentes.
  Fragmentos de cinco enlaces WDQS: idénticos a sus consultas. El enlace del PDF
  externo queda expresamente sin confirmación actual; la limitación no se oculta.
- `git fetch origin --prune`: origin/main sin commits exclusivos respecto a la rama
  (0 remotos / 13 locales antes del commit de este paquete). Integración normal prevista
  conservando historia. No se ejecutaron merge ni push.

Antes de publicar: identificar el mapa y resolver su permiso; revisar las observaciones
territoriales y aprobar el paquete. La prueba breve y el video mantienen su estado
pendiente. No se requiere cambiar la aplicación para revisar estos puntos.
