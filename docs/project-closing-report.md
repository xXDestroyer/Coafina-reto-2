> Actualización de referencia: [restauración del Word definitivo](institutional-restoration-report.md). El equipo confirmó autoría y publicación CC BY 4.0 de sus descripciones/exposiciones. Se conservan literalmente 1.458 valores no vacíos, incluidos contactos y operación; las exclusiones generales del perfil mínimo descritas abajo son históricas.

# Cierre de Mapa Vivo — Eternal Horizon

29/11/2026. Rama `codex/zona9-final-data`, base `dc03f3a`. Sin push, merge a main,
despliegue, cambios de Vercel, llamadas ni ediciones en Wikidata. PR #1 ya estaba
integrado como `e911b40`; no se duplicó ni se cerró remotamente.

## Producción y licencias

`npm run build:release` pasa con el perfil `factual-minimum-v1`. Se resolvieron las
causas del bloqueo: siete derivados minimizados, párrafos importados retirados,
textos introductorios ES/EN nuevos y autorización expresa del usuario CC BY 4.0 con
atribución **Mapa Vivo — Eternal Horizon**. No se transfieren derechos de Word,
directorios ni obras de las compañeras. Datos Wikidata CC0, límite municipal CC BY,
fuentes abiertas OFL y atribuciones se conservan por separado. No hay fotos no autorizadas.

El registro exacto de los siete archivos, procedencia y alternativas está en
[public-release-rights.md](public-release-rights.md). La revisión técnica y sus hashes
están en `release/research/manifest.json`; no significan revisión humana de museos
ni autorización de despliegue. El bloqueo permanece activo y rechaza cambios de hash.

El perfil conserva las 41 instituciones, coordenadas documentadas, QID/estados,
clasificaciones, introducciones originales, fuentes, comparación, auditoría, propuestas,
consultas y prototipo. No incluye contactos, horarios, tarifas, exposiciones o párrafos
del documento original. No presenta introducciones genéricas como actividades probadas
ni atribuye estas redacciones a la revisión de Cynthia.

Cinco originales dejaron de estar versionados en la punta actual y siguen locales:
matriz XLSX, conciliación CSV, propuestas JSON/CSV y página original de resultados en
`deliverables/zona9/`. Se mantienen ignorados y respaldados. Word, Excel, capturas API
originales y datos internos permanecen fuera del paquete. El respaldo adicional está en
`.integration-local/closing-20261129/`; incluye la cohorte previa de 26 candidatos.

**Límite histórico:** commits anteriores y el PR remoto ya contienen originales.
Retirarlos del índice no borra esos objetos. No se reescribió historial ni se certifica
todo el pasado del repositorio. El usuario debe decidir separadamente si solicita una
limpieza histórica antes de la publicación definitiva. No se detectaron firmas de
secretos en el paquete actual revisado; esto no es una garantía sobre cada objeto antiguo.

## Investigación final

Se leyó `Mapa_Vivo_Propuestas_Wikidata.docx` de Descargas: siete tablas, seis
instituciones y ocho acciones. SHA256:
`206180f11924a9cd31a3068d2e6fa52f8bfe98ed51f2acc15307569f796c7703`.
No se copió su texto extenso al perfil ni se modificó el original.

Se consultaron 13 entidades mediante API oficial de Wikidata el 29/11/2026 a las
14:48 UTC y se leyeron las páginas institucionales referenciadas. No se utilizó WDQS
para esa comprobación ni se realizaron nuevas solicitudes WDQS durante este cierre.

| Institución | Acciones documentadas | Estado |
|---|---|---|
| Gustavo Orcés · EC130 · Q6034022 | P31 + Q1970365; P131 + Q2900 | Respaldo documental; revisión humana pendiente |
| Eduardo Estrella · EC159 · Q5334343 | P31 + Q3329663; P131 + Q2900 | Respaldo documental; conservar tipo nacional existente |
| Casa del Alabado · EC127 · Q6033890 | P31 + Q3329412 | Complementaria; conservar clases existentes |
| Museo de la Ciudad · EC133 · Q19896440 | P31 + Q16735822 | Complementaria; revisión humana pendiente |
| Casa Sucre · EC122 · Q18416972 | P31 + Q16735822 | Complementaria; revisión humana pendiente |
| Intiñán · EC173 · Q21869596 | P131 + Q1002025 | Necesita confirmación inequívoca del QID territorial |

La evidencia municipal de Intiñán documenta San Antonio de Pichincha, pero no basta
por sí sola para acreditar el identificador territorial propuesto. La ausencia de
etiqueta ES/EN del QID tampoco prueba que sea incorrecto. No se forzó la decisión.

La tabla completa de valores actuales/propuestos, evidencias, impacto y fechas está
en [closing-proposals.csv](closing-proposals.csv). Siete acciones sobre cinco
instituciones están respaldadas documentalmente, **0 verificadas por el equipo y
0 editadas**. Las dos primeras instituciones son prioridad científica; las otras
tres pertenecen al alcance complementario. No se afirma que las cinco cumplan por
igual el núcleo científico oficial. Hace falta revisión humana para el entregable final.

Se resolvieron equivalencias textuales de P131 mediante el QID explícito Q2900 del
documento final. Dos borradores equivalentes de Gustavo Orcés convergen conservando
IDs y fuentes; cuatro acciones complementarias son nuevas. Resultado: **29 candidatos
únicos: 20 mejoras de fichas, 4 creaciones y 5 casos dudosos**, ninguno verificado.
La cohorte previa de **26: 17 mejoras, 4 creaciones, 5 casos dudosos** se conserva como
metadatos y respaldo; no se suma al total actual. La consolidación es idempotente.

No cambia la conciliación del inventario: **41 seleccionadas, 16 QID documentados,
4 identidades pendientes, 21 sin ficha propia localizada**. Se mantienen 61 registros
históricos y 20 exclusiones. Las 41 coordenadas documentadas quedan dentro del DMQ
según la validación del pipeline; eso no certifica cada ubicación de forma independiente.

## Interfaz y entregables

Nueva entrada al jurado: cinco instituciones/siete acciones, las ocho investigaciones,
valores API/propuestos, enlaces de evidencia, estado, exportación y accesos a mapa,
tabla, auditoría, propuestas, metodología, licencias, repositorio y mantenimiento.
Se preservó Eternal Horizon y la corrección del panel lateral y barra sin distancia.

| Entregable | Estado real |
|---|---|
| Mapa educativo y tabla | Funcionan con el perfil público de 41 instituciones |
| Cinco consultas y enlaces WDQS | Conservados; resultados históricos, última reproducción HTTP 429 |
| Conteos por tipos | Disponibles con universo/fecha; no se presentan como ejecución actual |
| 5–10 propuestas finales verificadas | Pendiente: cinco instituciones documentadas, cero aprobaciones humanas |
| Casos dudosos y creaciones | Conservados y distinguibles |
| Fuentes, metodología y licencias | Documentadas y accesibles en producción |
| Nota WikiProject Heritage institutions de Vicky | Pendiente; borrador técnico no la sustituye |
| Prueba educativa con participantes | Protocolo disponible; resultados pendientes, ninguno inventado |
| Publicación | Preparada; no ejecutada |

El asistente es demostración local por preguntas configuradas, no IA conectada ni
telefonía real. Se probó inicio y descarte por texto sin escribir datos reales.
Voz/micrófono no se probaron en esta revisión; dependen de navegador y permisos.
No hay autenticación, persistencia multiusuario ni capa completa de parroquias públicas.

## Pruebas ejecutadas

- TypeScript/Node: **70 aprobadas, cero fallos, cero omitidas**, incluye deduplicación
  idempotente, cohortes y distinción de respaldo técnico/verificación humana.
- Python: **42 aprobadas**, incluye revisión pública negativa y contratos públicos.
  El TimeoutError de consola pertenece al test sintético de red, no a una extracción real.
- JSON Schema: maestro público, integración final, contrato público reducido y las
  18 entradas de propuestas de la integración final/documento pasan. Las 29 propuestas
  consolidadas además pasan validadores de dominio durante pruebas y carga.
- `build:release`: TypeScript + Vite + auditoría del índice Git y `dist` correctos;
  39 archivos de producción y 41 instituciones. No se usó build:review como producción.
- Portabilidad: exportación limpia de Git, instalación `npm ci --offline --ignore-scripts`
  desde caché y `build:release` correctos, sin Word, Python, datos privados ni rutas
  de Descargas. Un primer intento detectó conversión CRLF; se fijó LF en los JSON
  revisados mediante `.gitattributes` y la repetición completa pasó. No se anuló el
  control de hashes. La copia de comprobación está en
  `.integration-local/production-portability-lf/`, sin publicar.
- Navegador sobre `dist` servido por preview: 1366 × 768 y teléfono 390 × 844;
  ES/EN, 41 resultados/16 QID, tabla, mapa recortado, filtros OR/AND (10 y 1 resultados
  en combinación CN/CA), reset, ficha EN, 29 propuestas, entregables y simulación.
  Sin errores de consola observados; ancho móvil coincide con el documento (390px).
  No se realizó una auditoría formal completa WCAG ni una prueba con participantes.

Capturas locales: [mapa escritorio](screenshots/production-final/map-desktop.jpg),
[entregables escritorio](screenshots/production-final/deliverables-desktop.jpg),
[mapa móvil](screenshots/production-final/map-mobile.jpg),
[listado móvil](screenshots/production-final/list-mobile.jpg) y
[entregables móvil](screenshots/production-final/deliverables-mobile.jpg).

## Publicación y pendientes concretos

La web anterior responde HTTP 200. Su repositorio conectado, rama de producción y SHA
siguen sin confirmarse; no hay vínculo local Vercel ni deployments públicos de GitHub.
Alternativas A/B, comandos y configuración exacta: [deploy-public.md](deploy-public.md).
Vite, raíz `.`, Node 22.x, `npm ci`, `npm run build:release`, salida `dist`, sin variables
obligatorias ni Python en alojamiento. Una cuenta nueva no garantiza el mismo subdominio.

Pendientes del equipo: revisión de las siete acciones y del QID territorial de Intiñán;
nota y resultados de prueba de Vicky; decisión sobre originales ya existentes en el
historial; aprobación explícita del push y despliegue. Ya no hace falta otra elección
de licencia para los textos nuevos. Configuración de Vercel solo es necesaria para
conservar el proyecto existente; la alternativa propia está documentada.

Hechos y guion para cuatro minutos: [pitch-facts.md](pitch-facts.md). No añadir
funcionalidades secundarias antes de resolver revisión y publicación.
