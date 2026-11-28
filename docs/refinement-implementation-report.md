# Refinamiento DMQ y mantenimiento · resultados

28 de noviembre de 2026, America/Guayaquil. Rama `feature/zona9-final`, base
`6f5d364`. Sin merge, push, despliegue, llamadas o ediciones en Wikidata. Se
conservan los respaldos anteriores en `.integration-local`.

## Implementación

| Componente | Resultado real | Pendiente |
|---|---|---|
| DMQ | Máscara SVG invertida evenodd, clip por defecto, dim y full; exterior crema y borde petróleo | Geometría simplificada para visualización; puntos de borde requieren exacto |
| Navegación | Encuadre territorial, recentrar, límites razonables y zoom | No se decide pertenencia por rectángulo |
| Coordenadas | Polygon/MultiPolygon, agujeros y borde; filtro y aviso de discrepancia | 18 QID interiores, 2 sin coordenadas, 0 exteriores en captura actual |
| Parroquias | 65 municipales: 32 urbanas, 33 rurales; toggle, selección, reset y conteos | Licencia pendiente: solo desarrollo local |
| Inicio | Nombres del equipo sin descripciones individuales | Créditos y roles siguen documentados |
| EC154 | Inclusión provisional CS06, patrimonio/arte y MD provisional | Sin QID/coordenadas; tipo institucional por validar; información histórica |
| Inventario | 61 históricos, 45 incluidos y 16 excluidos, derivados del master | Correspondencias nominales sin confirmar; no es censo actual |
| Word | Preview/apply, bilingüismo por ID, fuentes por ficha/idioma, decisiones e historial | Archivo real no encontrado; no se importaron 45 fichas |
| Fichas | Secciones condicionales, ES/EN, fallback y datos históricos identificados | Traducciones factuales definitivas pendientes; UI secundaria parcialmente en español |
| Fotografías | Commons con licencia/autor/enlaces/atribución/consulta, lazy y async | No se añadieron imágenes sin permiso ni fotos desde Word |
| Actualizar | Institución real, datos disponibles, fuentes, preguntas dinámicas y resumen estructurado | Herramienta local sin autenticación multiusuario |
| Voz | Turnos es-EC, síntesis, interrupción y texto, sin claves ni contratación | Navegador de prueba sin APIs de reconocimiento/síntesis; audio real pendiente |
| Propuestas | Se mantienen 15 acciones candidatas; Word puede producir borradores P6375/P856/P625 | 0 nuevas verificaciones humanas; no convertir disciplinas educativas en P31 |

EC154 cambia por una decisión explícita del equipo, sin promoverlo al núcleo
oficial de Wikidata. El año 2002 no se interpreta como fundación/inauguración.
Los originales Excel/Word y las clasificaciones originales se conservan.

## Fuentes y licencias

Límite municipal PUGS 2024, item `8ffea4a9a5e54ea7a33ca572b294c112`. La página
del Observatorio lista el servicio y declara CC BY 4.0; el item REST no tiene
licencia propia. La evidencia de publicación, atribución, hash y simplificación
de 0.00001 grados se documentan en public/geography/dmq.metadata.json. No es
cartografía catastral. Ver [procedencia completa](refinement-geography.md).

Parroquias: servicio municipal Hosted/Parroquias_DMQ, item
`2d321dd2dc5b49548c1307c273611a76`; códigos/nombres DPA originales conservados.
Clasificación urbana/rural derivada de los sufijos 01–49 / 51–99. Licencia sin
confirmar: no se incluye la capa en public/dist. Directorios y Word siguen privados.
Tipografías abiertas existentes Dancing Script y Press Start 2P, OFL, sin cambios.
No se integran fuentes tipográficas restringidas.

## Consultas y entregables oficiales

Map/table/counts/generic/quality ahora acotan primero el conjunto territorial en
una subconsulta antes de evaluar P31/P279 y campos opcionales. Se añade
known-qids.rq para auditar únicamente los QID capturados; no demuestra exhaustividad.
La tabla conserva OPTIONAL de coordenadas y los enlaces compartibles existentes.

- **Reproducida:** known-qids.rq, 21:49:05 UTC, 28 filas, **20 QID únicos**.
  SHA256 consulta: `473dc2302f6c2f4337e31691f0bbf37d1b34ac3a9345696e34e4053e69090467`.
  Captura: `data/research/wdqs-audit/20261128T214905829263Z/`.
- **Pendiente:** table.rq optimizada, 21:50:27 UTC: HTTP 429, Retry-After 1000 s.
  El proceso se detuvo y aplicó cooldown. Captura: `20261128T215027304231Z`.
- Map/counts/generic/quality optimizadas: no reproducidas remotamente en este bloque.
  No se sustituyeron capturas históricas por resultados inexistentes.

| Entregable | Estado |
|---|---|
| Mapa y tabla WDQS | Enlaces preparados; validación territorial remota pendiente |
| Conteos por tipo | Exportación local, universo histórico identificado |
| 5–10 mejoras verificadas | Pendiente; 15 candidatas, 0 verificaciones nuevas |
| Casos dudosos | Se conservan; no se promueven a errores confirmados |
| Nota WikiProject | Borrador exportable, revisión pendiente, no enviado |
| Método/licencias/fechas | Documentados; derechos de parroquias/fuentes externas pendientes |
| Prueba educativa | Protocolo existente conservado; sin participantes inventados |

## Pruebas ejecutadas

Baseline: 49 TypeScript, 24 Python y build aprobados antes de cambios.
Después: **57 TypeScript y 32 Python, sin fallos ni pruebas omitidas**, además de
TS y Vite build. TimeoutError TEST ONLY en la salida es una prueba deliberada.

Ocho tests Word con DOCX temporales sintéticos: bilingüismo, referencias por ficha,
subfilas verticales/spans horizontales, numeración heredada/startOverride,
coordenadas inválidas, contradicciones, preview alterado, conservación de datos
verificados e idempotencia. No son fichas investigadas por Cynthia.

Geografía: anillos reales válidos, agujeros, MultiPolygon disjunto, borde,
coordenadas ausentes/mixtas, 65 códigos únicos y distribución 32/33, EC154 y conteos.
Mantenimiento: preguntas históricas/faltantes, omisión de campos recientes,
consentimiento/revisión y simulación excluida de datos reales.

Navegador: escritorio 1280×720 y teléfono **390×844**, máscara visible, modos
clip/dim/full, selección/reset parroquial desde selector, tabla, EC154 sin ubicación,
apertura/cierre de ficha móvil, ES/EN/ES, conversación escrita sin guardar datos
como reales. Sin errores de consola observados. Navegación Perú/Venezuela y regreso al DMQ comprobados. Se corrigieron un estilo global
que reducía SVG Leaflet a 24px y un listado móvil que ocultaba la ficha.

No se consideran probados: clic directo sobre parroquia en teléfono, lector de
pantalla completo, audio real, Word definitivo, alojamiento público o pérdida de
teselas OSM. La localización secundaria sigue parcial y la investigación necesita
revisión humana. La demo no es una IA general ni un sistema de telefonía real.

Capturas locales excluidas de Git: `docs/screenshots/refinement/`, archivos
dmq-desktop.jpg, dmq-mobile.jpg, ec154-en.jpg, ec154-mobile.jpg, home-mobile.jpg,
maintenance-desktop.jpg y parishes-desktop.jpg. No se publican extractos de investigación por incluirlos
en una captura.

## Archivos y dependencias

- Config: territory.json y territory-overrides.json.
- Pipeline: zona9.py, refine_geography.py, word_import.py; dependencia aprobada
  python-docx 1.2.0 y transitivas lxml 6.2.0, typing_extensions 4.16.0.
- Consultas: cinco territoriales optimizadas y known-qids.rq.
- Dominio: geography, word-research, maintenance-plan, maintenance y zona9.
- UI: territory-map, word-preview, research-detail, i18n, maintenance, home y zona9.
- Integración: main.ts, repositorios zona9/commons, Vite whitelist, estilos, package.
- Pruebas: refinement.test.ts, test_word_import.py y expectativas Zona9.
- Docs: README, colaboración, mantenimiento, este informe, word-import,
  refinement-geography y deployment-readiness.

## Qué necesitamos y siguiente paso

**Cynthia:** DOCX real, identificadores ECnnn, campos ES/EN, referencias completas,
fechas por fuente, vigencia de horarios/tarifas, conciliación de contradicciones y
derechos de textos/fotos. **Vicky:** protocolo revisado, intervalos, consentimiento
y prueba con participantes voluntarios, sin llamadas a museos durante desarrollo.
**Jokabel:** QID/identidad, propiedad, valores, evidencia independiente, URL,
revisor, fecha y justificación de las 15 acciones. No se verifican automáticamente.

Recomendación: recibir el DOCX y ejecutar preview, revisar primero fichas
representativas con ambas lenguas y celdas combinadas, aprobar hechos seleccionados
y repetir la importación completa. Comandos en [word-import.md](word-import.md).
Ejecutar aplicación: `npm.cmd run dev`, abrir el puerto que indique Vite.
La preparación pública y limitaciones de backend están en
[deployment-readiness.md](deployment-readiness.md); todavía no se despliega.

Respaldo adicional de investigación: `.integration-local/refinement-research-20261128.zip`, 25 archivos, CRC comprobado, SHA256 `240d5393d464bbd07e674639c4ed81fa1767dd9629145cd75226cb471b89885a`. Los respaldos completos anteriores no fueron sustituidos.
