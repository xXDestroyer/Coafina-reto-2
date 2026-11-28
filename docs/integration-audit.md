# Auditoría de integración de Mapa Vivo

28 de noviembre de 2026 · Auditoría previa; NO se ha ejecutado integración.

## Decisión recomendada

Usar nuestra última versión local `f0d0f95` como base e incorporar selectivamente
los aportes de investigación y mejoras de interacción del repositorio de Jokabel.
No hacer merge con historiales no relacionados ni sustituir `src/` en bloque.
La aplicación local tiene Eternal Horizon, contratos de revisión exigentes,
clasificación múltiple y estadísticas reproducibles que la copia alternativa no conserva.

## Respaldo y estado seguro

- Estado inicial limpio; main en `f0d0f95f50f0035f1aa6bc3098b042b7c47cee37`.
- Oficial remoto consultado: `a0c2fc28b18597b4f099b1d8edbb184ad9be205c`;
  cuatro commits locales posteriores. No se hizo push ni se actualizó main.
- Rama actual independiente: `integration/audit-jokabel-20261128`.
- Copia completa previa: `.integration-local/backup-20261128-102544.zip`,
  91.111.854 bytes, 8.268 archivos. Incluye .git, datos ignorados, originales locales,
  resultados, evidencias, dependencias y entorno virtual. CRC de todo el ZIP aprobado.
- Inventario del respaldo: `.integration-local/backup-manifest.json`.
- Repositorio separado: `.integration-local/jokabel/`, commit auditado
  `78f53ab58e90a471de9d0f9c87d7f2ba66705751`.
- Toda `.integration-local/` se excluye mediante `.git/info/exclude`, sin cambiar
  el .gitignore del producto. El respaldo es privado: NO subirlo, contiene también
  cualquier archivo sensible que ya existiera localmente.
- El navegador del usuario en 5173 no se alteró. Servidores temporales 5177/5178 cerrados.

## Historia y atribución

Jokabel publicó un único commit, `first commit`. `git merge-base` no encuentra
ancestro común; no permite identificar formalmente su base mediante Git.
La comparación de contenido normaliza solo CRLF/LF, no espacios ni lógica.
El candidato de base más sólido es `a0c2fc2`: 199 archivos idénticos, 7 modificados,
29 añadidos y ningún archivo base eliminado. Esto es evidencia fuerte de copia
sobre esa etapa, no prueba de quién escribió cada línea. Frente a `d44e8bb`,
la copia coincide menos y contiene otra implementación de taxonomía.

No se atribuyen a Jokabel los importadores, matching, revisión local, clustering,
participación, consultas originales ni las capturas heredadas. Se atribuyen aquí
al *commit de su repositorio* los deltas identificados, sin asegurar autoría individual
no documentada. Los archivos originales de public/data de Ecuador, Perú y Venezuela
son iguales; no son nuevas extracciones de esa copia.

## Aportes realmente nuevos y duplicaciones

Nuevos respecto a nuestra versión: seis SPARQL de auditoría y una búsqueda CirrusSearch
documentada; matriz XLSX de 85 filas de investigación (no censo); diez borradores;
30 posibles omisiones; 28 overrides educativos; 32 grupos de vínculos con fuentes;
cinco fichas fuera de la consulta; siete observaciones; scripts de clasificación y
matriz; configuración JSON de taxonomía con correspondencias por QID e iconos por disciplina;
interacción de selección parcial de ramas, filtro de pendientes, leyenda por visibilidad
independiente y estadísticas por disciplina.

Duplicados o soluciones alternativas: las cuatro ramas, 28 disciplinas, PL/MD,
OR/AND, único marcador, filtros compartibles, fichas, chips y ocultación de controles
en tabla ya están implementados localmente. Dos QID de sus propuestas (`Q6034022`,
`Q5334343`) ya figuran en nuestros candidatos; son aportes complementarios de evidencia,
no diez mejoras independientes adicionales. Nuestros diez candidatos son por propiedad
sobre tres QID; sus diez entradas agrupan varias propiedades por institución. No sumarlos.

## Revisión científica y reproducibilidad

Se inspeccionaron las ocho hojas del XLSX: Resumen, Matriz, Propuestas, Omisiones,
Consultas SPARQL, Nota WikiProject, Taxonomía Mapa Vivo y Fuentes y método. La Matriz tiene 85
filas de datos, Omisiones 30 y Propuestas 10; celdas de revisor y edición están vacías.
No hay caracteres de sustitución U+FFFD: los acentos impresos extraños en consola
son un problema de representación, no corrupción probada del Excel.

La API oficial `wbgetentities` se consultó realmente: 13 entidades, capturadas en
`.integration-local/validation/entities.json`. Confirma los P31 genéricos indicados
para Humboldt, Gustavo Orcés, medicina, Cerebro, Víctor Baca, Electricidad y Juan Ormea;
Ite no tiene P31; Yavarí tiene P31 barco museo y P279 museo marítimo; Quito sigue como
observatorio. Esto valida el estado de Wikidata, NO la propuesta externa completa.
Los QID de museo médico `Q3329663` y `Q26958986` tienen etiqueta similar y P279 ciencia;
resolver el identificador canónico/modelado antes de adoptar la diferencia.

Se intentaron las seis consultas .rq. Todas devolvieron HTTP 429 con aviso de limitación
por incidencia de WDQS. Se conservan los errores y fecha en
`.integration-local/validation/requests.json`. No se interpretaron como cero resultados;
los 21 resultados genéricos y demás cifras del informe de Jokabel NO se reprodujeron
independientemente en este bloque. No seguir lanzando peticiones durante la limitación.

Limitaciones y correcciones necesarias:

1. «Sin ficha tras búsqueda» no demuestra ausencia global de Wikidata. Las 30 entradas
   deben quedar como correspondencia no encontrada, con términos, fecha, resultados y
   revisión. No autorizan crear fichas automáticamente ni cuentan como mejoras verificadas.
2. Sus diez propuestas llevan `draft-ready-for-manual-edit`; no tienen el contrato
   `ResearchProposal`, historial, revisor ni confirmaciones de identidad/independencia.
   Convertirlas a pendiente de investigación/necesita evidencia, una propiedad por fila.
   Cuatro URLs de fuente están vacías; conservar la cita impresa y obtener documento/página.
3. El directorio de Perú (385 fichas) y Venezuela (48 de tres estados) se declaran en
   documentación, pero sus originales no vienen en el clon ni existen en las rutas de
   Descargas comprobadas. No pude verificar íntegramente esos recuentos o regenerar la
   matriz desde origen. Existen intermediarios privados no versionados necesarios.
4. `build_classification.py` contiene fichas y coordenadas codificadas con revisión
   nula; incorporar las capturas oficiales con revisiones/fechas, no presentar esos
   valores como nueva extracción automática verificada.
5. `curated.py` documenta decisiones, pero `reviewed_on` sin identidad y sin registro de
   decisión no equivale a verificación por el equipo. Algunas secundarias (p. ej.
   CN05 para una cita solo «historia natural») exceden la evidencia mostrada.
6. El clasificador infiere MD por >=2 ramas y >=3 disciplinas y elige como principal
   la primera regla. Nuestra política exige evidencia explícita de MD y predominio.
   Conservar nuestros validadores; no importar esas inferencias.
7. PL puede activarse mediante `proposed_class.includes('Q148319')`: una clase propuesta
   no es un tipo oficial. Mostrarlo como propuesta documentada, separado del P31 actual.
8. La consulta 03 exige P17 para seleccionar: no puede auditar ausencia de país. P131,
   dirección y coordenadas múltiples pueden multiplicar filas. Contar entidades únicas,
   agregar valores y distinguir valor ausente de declaración sin valor.
9. Las consultas 01/02/04/05/07 usan P17; no reemplazan nuestro recorrido territorial.
   La consulta 01 busca palabras en nombres/descripciones: es detección de candidatos.
   La 05 detecta P279, no demuestra por sí sola que sea un error de modelado.
10. Los scripts carecen de manifiestos de extracción/reintentos comparables al pipeline
    existente; `build_matrix.py` usa listas de QID constantes y mezcla snapshots del 27
    con hallazgos del 28. Necesita versionar universos y fechas. `extract_sci.py` lee
    primera hoja y encabezado fijo, sin mapeo reutilizable; conservar nuestro importador.
11. La copia publica extractos externos y la matriz sin prueba de licencia de esos
    directorios. Que el repositorio sea público no acredita permiso de redistribución.
    Mantener como investigación local hasta resolver permisos y revisión de contenido.
12. No se inspeccionó toda fuente enlazada ni cada página PDF independiente: no certificar
    las diez mejoras ni las treinta ausencias por el mero hecho de figurar en la matriz.

## Contratos y conflictos de interfaz

Nuestra anotación es `educational`, con `ClassificationEvidence` y validación;
la otra es `mv_classification`/overrides con `{source,detail}`. Hace falta un adaptador
que conserve ambas procedencias y no debilite la revisión. Hay dos JSON de propuestas
que actualmente no alimentan el mismo panel de revisión: adaptar, no mantener dos verdades.

Los enlaces locales usan `disciplines`, `match`, `planetarium`, `multidisciplinary`;
los alternativos usan `tx`, `txm`, `lh`. Mantener los enlaces existentes y admitir
lectura compatible de los nuevos con pruebas. Su OR incluye PL/MD como alternativas;
el nuestro los combina como restricciones adicionales. No cambiar la semántica sin
explicitarla en interfaz y pruebas. Verificar deduplicación de registros externos por
fuente/ID y correspondencia humana; compartir nombre no autoriza fusionar.

Lucide es la única dependencia nueva. Tiene valor por los iconos de disciplinas,
pero importar la biblioteca aumenta módulos procesados (35 frente a 2166) y el JS
principal (254,21 kB frente a 272,43 kB en builds de esta auditoría). Evaluar imports
selectivos y licencia antes de adoptarlo; no arrastrar package-lock completo.

## Pruebas ejecutadas

| Comprobación | Nuestra copia | Jokabel aislada |
|---|---|---|
| npm test | 37 aprobadas | 33 aprobadas |
| npm run build | Correcto | Correcto |
| Python unittest | 16 aprobadas | 16 ejecutadas: 13 aprobadas, 3 omitidas por originales ausentes |
| npm ci --ignore-scripts | Dependencias existentes | Correcto; 0 vulnerabilidades reportadas |
| API oficial | 13 entidades capturadas para contrastar propuestas | Estado básico contrastado |
| SPARQL de auditoría | Sin sustituir consultas existentes | 6 intentos: 429; validación pendiente |
| Navegador escritorio | Eternal Horizon visible, entrada Perú y cambio a Venezuela | Mapa Venezuela, 7 oficiales, filtros y leyenda cargados |
| Móvil actual | Intento de viewport no se aplicó: permaneció en 1280 px; no declarar aprobado | No validado de nuevo |

La prueba visual confirma que copiar su frontend entero restauraría la identidad
verde anterior y perdería Eternal Horizon. Captura local en
`.integration-local/local-desktop.jpg`. La prueba móvil y el recorrido completo de
exportación, comparación, auditoría y propuestas de una versión *integrada* quedan
pendientes: todavía no existe esa integración. Los tests heredados pasan, pero no
prueban las fuentes o revisiones humanas. No se ejecutaron generadores que sobrescriben datos.

## Plan concreto tras autorización

1. Conservar como base f0d0f95 y todo el rediseño: horizon.css, home.ts, fuentes OFL,
   siluetas/manifiestos, configuración del equipo/fuentes, estadísticas, accesibilidad.
2. Incorporar queries/audit como consultas complementarias, documentando prefijos
   WDQS y país declarado/territorial; capturar respuestas con política de backoff
   cuando el servicio se recupere. Validar conteos por QID y enlaces mapa/tabla.
3. Recibir originales Perú/Venezuela y sus permisos; importar con mapeos y hashes
   propios. Conservar matriz original como evidencia local inmutable, no publicar aún.
4. Adaptar curated/classification.json a anotaciones educativas y propuestas internas.
   Registrar origen Jokabel/commit/ruta por decisión. Separar identidad, evidencia y
   aprobación. Resolver dos solapamientos y ambigüedades de clase sin borrar evidencia.
5. Trasladar configuración a JSON único mediante adaptador compatible con nuestros
   exports; validar 28 disciplinas y colores. Adoptar iconos/filtro de pendientes y
   selección parcial, manteniendo contratos/evidencia, MD explícito, PL y marcadores únicos.
6. Integrar fichas fuera de consulta como capa de investigación; evitar fusionar
   observatorio con su museo o instituciones homónimas. Conservar conteos oficiales.
7. Regenerar matriz y nota a partir de registros normalizados y revisados; mantener
   casos dudosos. Preparar 5–10 mejoras solo después de decisiones humanas documentadas.
8. Ejecutar ambos conjuntos de tests (portar, no reemplazar tests/taxonomy.test.ts),
   build, tests Python, export/import JSON/CSV, enlaces antiguos/nuevos, OR/AND,
   coordenadas ausentes, 3 países, fallos de red y QA real escritorio/móvil.
9. Entregar diff revisable y capturas. Solicitar autorización independiente para
   merge a main o publicación; este bloque no la presupone.

## Tabla de decisiones por archivo o componente

Estado «solo local» significa ausente en la copia alternativa, no una eliminación
atribuible a Jokabel respecto de la base que probablemente recibió.

| Archivo/componente | Nuestra versión | Jokabel | Diferencia/aporte | Conflicto | Recomendada | Acción | Justificación |
|---|---|---|---|---|---|---|---|
| `.gitattributes` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `README.md` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `config/sources.json` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `config/taxonomy.json` | Taxonomía con evidencia | Implementación alternativa | JSON, iconos, facetas/procedencia | MD/PL, esquemas y filtros distintos | Local + adaptador | Portar selectivamente | Conservar reglas de rigor y aprovechar interacción |
| `config/team.json` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `data/raw/design/ne_50m_admin_0_countries.geojson` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `deliverables/matriz/Matriz_comparativa_Mapa_Vivo.xlsx` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `docs/eternal-horizon.md` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `docs/screenshots/01-peru-mapa-filtros.png` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/screenshots/02-venezuela-ficha-planetario.png` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/screenshots/03-ecuador-tabla.png` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/screenshots/04-movil-mapa.png` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/screenshots/05-movil-filtros.png` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/stage-3-classification-report.md` | Documentación propia | Informe/capturas nuevos | Evidencia del trabajo alternativo | Afirmaciones pendientes de validar | Ambas | Conservar con contexto | No asumir autoría heredada ni validación humana |
| `docs/taxonomy.md` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `index.html` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `package-lock.json` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `package.json` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `pipeline/classification_review/README.md` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/build_classification.py` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/build_matrix.py` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/curated.py` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/export_classes.mjs` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/extract_sci.py` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `pipeline/classification_review/nota_wikiproject.txt` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `public/data/classification.json` | Pipeline/revisión propios | Material nuevo | Matriz/curación/omisiones | Licencia y contratos/validadores | Ambas | Adaptar; conservar original local | No convertir borradores en verificados |
| `public/design-assets.json` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/fonts/DancingScript.ttf` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/fonts/PressStart2P-Regular.ttf` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/fonts/dancingscript-OFL.txt` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/fonts/pressstart2p-OFL.txt` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/geography/ec.svg` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/geography/pe.svg` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/geography/ve.svg` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `public/source-links-validation.json` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `queries/audit/01-museos-genericos-con-senales-cientificas.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/02-alcance-oficial-sin-coordenadas.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/03-completitud-marco-estermann.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/04-planetarios-y-observatorios-fuera-del-alcance.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/05-instancias-modeladas-como-clase.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/06-fichas-sin-instancia-de.md` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `queries/audit/07-alcance-oficial-con-planetarios-mapa.rq` | No existe | Nueva consulta/búsqueda | Detección complementaria | P17 y reproducibilidad | Jokabel adaptada | Incorporar tras validar | Aporta investigación, no resultados certificados |
| `scripts/prepare_brand_assets.py` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `scripts/validate_source_links.py` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `src/domain/catalog.ts` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `src/domain/home.ts` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `src/domain/taxonomy-config.ts` | Taxonomía con evidencia | Implementación alternativa | JSON, iconos, facetas/procedencia | MD/PL, esquemas y filtros distintos | Local + adaptador | Portar selectivamente | Conservar reglas de rigor y aprovechar interacción |
| `src/domain/taxonomy.ts` | Taxonomía con evidencia | Implementación alternativa | JSON, iconos, facetas/procedencia | MD/PL, esquemas y filtros distintos | Local + adaptador | Portar selectivamente | Conservar reglas de rigor y aprovechar interacción |
| `src/domain/types.ts` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `src/horizon.css` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `src/main.ts` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `src/repositories/classification.ts` | Taxonomía con evidencia | Implementación alternativa | JSON, iconos, facetas/procedencia | MD/PL, esquemas y filtros distintos | Local + adaptador | Portar selectivamente | Conservar reglas de rigor y aprovechar interacción |
| `src/taxonomy.css` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `src/ui/home.ts` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `src/ui/institution-detail.ts` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |
| `src/ui/taxonomy-ui.ts` | Taxonomía con evidencia | Implementación alternativa | JSON, iconos, facetas/procedencia | MD/PL, esquemas y filtros distintos | Local + adaptador | Portar selectivamente | Conservar reglas de rigor y aprovechar interacción |
| `src/ui/taxonomy.ts` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `tests/home.test.ts` | Presente | Ausente | Trabajo local posterior | Pérdida al sustituir | Local | Conservar | Protege rediseño y trazabilidad |
| `tests/taxonomy.test.ts` | 12 tests de taxonomía + otros | 12 tests alternativos | Más cobertura de facetas/URL | Expectativas distintas | Ambas | Portar como suites separadas | No sobrescribir cobertura previa |
| `tsconfig.json` | Actual y probado | Divergente respecto a base | Ver diferencias del inventario | Rediseño/API/dependencias | Local | Aplicar solo hunks necesarios | Evitar regresiones y reemplazos masivos |

## Inventario completo de comparación

Conteos: {'modified': 13, 'equal': 196, 'local-only': 21, 'new-jokabel': 26}. 196 archivos coinciden; el pipeline existente, consultas originales, schemas y capturas nacionales permanecen heredados.

| Archivo | Comparación de contenido |
|---|---|
| `.gitattributes` | modified |
| `.gitignore` | equal |
| `README.md` | modified |
| `config/countries.json` | equal |
| `config/imports/ecuador.json` | equal |
| `config/scope.json` | equal |
| `config/sources.json` | local-only |
| `config/taxonomy.json` | new-jokabel |
| `config/team.json` | local-only |
| `data/external/README.md` | equal |
| `data/manifests/external-inspection.json` | equal |
| `data/manifests/identifier-verification.json` | equal |
| `data/manifests/research-summary.json` | equal |
| `data/normalized/ec-20261127T213541870635Z.json` | equal |
| `data/normalized/pe-20261127T213615643531Z.json` | equal |
| `data/normalized/ve-20261127T213604578390Z.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/ec-map.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/ec-table.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/manifest.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/pe-map.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/pe-table.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/ve-map.json` | equal |
| `data/raw/deliverable-validation/20261127T232110638860Z/ve-table.json` | equal |
| `data/raw/design/ne_50m_admin_0_countries.geojson` | local-only |
| `data/raw/identifiers/20261127T214140428614Z/identifiers.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/entities-000.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/manifest.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/related-000.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-00.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-01.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-02.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-03.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-04.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-05.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-06.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-07.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-08.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-09.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-10.json` | equal |
| `data/raw/research-search/20261127T230854316094Z/search-11.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/entities-000.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/manifest.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/related-000.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-00.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-01.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-02.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-03.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-04.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-05.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-06.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-07.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-08-without-acronym.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-08.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-09.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-10.json` | equal |
| `data/raw/research-search/20261127T231726568738Z/search-11.json` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/generic-museums.json` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/generic-museums.rq` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/manifest.json` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/museum-inventory.json` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/scientific-table.json` | equal |
| `data/raw/wikidata/ec/20261127T212644304697Z/scientific-table.rq` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/generic-museums.json` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/generic-museums.rq` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/manifest.json` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/museum-inventory.json` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/scientific-table.json` | equal |
| `data/raw/wikidata/ec/20261127T213414187837Z/scientific-table.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/classifications.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/classifications.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/counts-by-type.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/generic-museums.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/generic-museums.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/institutions-000.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/institutions-001.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/manifest.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/museum-inventory.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/related-000.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/scientific-map.rq` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/scientific-table.json` | equal |
| `data/raw/wikidata/ec/20261127T213541870635Z/scientific-table.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/classifications.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/classifications.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/counts-by-type.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/generic-museums.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/generic-museums.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/institutions-000.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/institutions-001.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/institutions-002.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/institutions-003.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/institutions-004.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/manifest.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/museum-inventory.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/related-000.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/related-001.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/related-002.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/related-003.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/related-004.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/scientific-map.rq` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/scientific-table.json` | equal |
| `data/raw/wikidata/pe/20261127T213615643531Z/scientific-table.rq` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/generic-museums.json` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/generic-museums.rq` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/museum-inventory.json` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/scientific-table.json` | equal |
| `data/raw/wikidata/ve/20261127T213117494097Z/scientific-table.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/classifications.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/classifications.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/counts-by-type.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/counts-by-type.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/generic-museums.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/generic-museums.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/institutions-000.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/institutions-001.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/manifest.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/museum-inventory.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/museum-inventory.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/related-000.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/related-001.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/scientific-map.rq` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/scientific-table.json` | equal |
| `data/raw/wikidata/ve/20261127T213604578390Z/scientific-table.rq` | equal |
| `deliverables/README.md` | equal |
| `deliverables/ec/counts.csv` | equal |
| `deliverables/ec/map.rq` | equal |
| `deliverables/ec/table.rq` | equal |
| `deliverables/ec/wdqs-links.json` | equal |
| `deliverables/matriz/Matriz_comparativa_Mapa_Vivo.xlsx` | new-jokabel |
| `deliverables/pe/counts.csv` | equal |
| `deliverables/pe/map.rq` | equal |
| `deliverables/pe/table.rq` | equal |
| `deliverables/pe/wdqs-links.json` | equal |
| `deliverables/ve/counts.csv` | equal |
| `deliverables/ve/map.rq` | equal |
| `deliverables/ve/table.rq` | equal |
| `deliverables/ve/wdqs-links.json` | equal |
| `docs/data-contracts.md` | equal |
| `docs/eternal-horizon.md` | local-only |
| `docs/implementation-report.md` | equal |
| `docs/methodology.md` | equal |
| `docs/qa.md` | equal |
| `docs/screenshots/01-peru-mapa-filtros.png` | new-jokabel |
| `docs/screenshots/02-venezuela-ficha-planetario.png` | new-jokabel |
| `docs/screenshots/03-ecuador-tabla.png` | new-jokabel |
| `docs/screenshots/04-movil-mapa.png` | new-jokabel |
| `docs/screenshots/05-movil-filtros.png` | new-jokabel |
| `docs/sources-and-licenses.md` | equal |
| `docs/stage-2-methodology.md` | equal |
| `docs/stage-2-report.md` | equal |
| `docs/stage-3-classification-report.md` | new-jokabel |
| `docs/taxonomy.md` | local-only |
| `index.html` | modified |
| `package-lock.json` | modified |
| `package.json` | modified |
| `pipeline/__init__.py` | equal |
| `pipeline/classification_review/README.md` | new-jokabel |
| `pipeline/classification_review/build_classification.py` | new-jokabel |
| `pipeline/classification_review/build_matrix.py` | new-jokabel |
| `pipeline/classification_review/curated.py` | new-jokabel |
| `pipeline/classification_review/export_classes.mjs` | new-jokabel |
| `pipeline/classification_review/extract_sci.py` | new-jokabel |
| `pipeline/classification_review/nota_wikiproject.txt` | new-jokabel |
| `pipeline/discover.py` | equal |
| `pipeline/export_research.py` | equal |
| `pipeline/extract.py` | equal |
| `pipeline/importers.py` | equal |
| `pipeline/inspect_sources.py` | equal |
| `pipeline/matching.py` | equal |
| `pipeline/normalize.py` | equal |
| `pipeline/research.py` | equal |
| `pipeline/validate_deliverables.py` | equal |
| `pipeline/verify_identifiers.py` | equal |
| `public/data/classification.json` | new-jokabel |
| `public/data/deliverables-validation.json` | equal |
| `public/data/ec.geojson` | equal |
| `public/data/ec.json` | equal |
| `public/data/ec.status.json` | equal |
| `public/data/ec.supplemental.json` | equal |
| `public/data/pe.geojson` | equal |
| `public/data/pe.json` | equal |
| `public/data/pe.status.json` | equal |
| `public/data/ve.geojson` | equal |
| `public/data/ve.json` | equal |
| `public/data/ve.status.json` | equal |
| `public/design-assets.json` | local-only |
| `public/fonts/DancingScript.ttf` | local-only |
| `public/fonts/PressStart2P-Regular.ttf` | local-only |
| `public/fonts/dancingscript-OFL.txt` | local-only |
| `public/fonts/pressstart2p-OFL.txt` | local-only |
| `public/geography/ec.svg` | local-only |
| `public/geography/pe.svg` | local-only |
| `public/geography/ve.svg` | local-only |
| `public/source-links-validation.json` | local-only |
| `pyproject.toml` | equal |
| `queries/audit/01-museos-genericos-con-senales-cientificas.rq` | new-jokabel |
| `queries/audit/02-alcance-oficial-sin-coordenadas.rq` | new-jokabel |
| `queries/audit/03-completitud-marco-estermann.rq` | new-jokabel |
| `queries/audit/04-planetarios-y-observatorios-fuera-del-alcance.rq` | new-jokabel |
| `queries/audit/05-instancias-modeladas-como-clase.rq` | new-jokabel |
| `queries/audit/06-fichas-sin-instancia-de.md` | new-jokabel |
| `queries/audit/07-alcance-oficial-con-planetarios-mapa.rq` | new-jokabel |
| `queries/classifications.rq` | equal |
| `queries/counts-by-type.rq` | equal |
| `queries/generic-museums.rq` | equal |
| `queries/museum-inventory.rq` | equal |
| `queries/scientific-table.rq` | equal |
| `requirements-lock.txt` | equal |
| `schemas/dataset.schema.json` | equal |
| `schemas/institution.schema.json` | equal |
| `schemas/proposal.schema.json` | equal |
| `schemas/source-record.schema.json` | equal |
| `scripts/check_exports.mjs` | equal |
| `scripts/check_local.py` | equal |
| `scripts/prepare_brand_assets.py` | local-only |
| `scripts/validate_source_links.py` | local-only |
| `src/domain/catalog.ts` | modified |
| `src/domain/external-catalog.ts` | equal |
| `src/domain/home.ts` | local-only |
| `src/domain/research.ts` | equal |
| `src/domain/taxonomy-config.ts` | new-jokabel |
| `src/domain/taxonomy.ts` | modified |
| `src/domain/types.ts` | modified |
| `src/horizon.css` | local-only |
| `src/main.ts` | modified |
| `src/repositories/classification.ts` | new-jokabel |
| `src/repositories/commons.ts` | equal |
| `src/repositories/research.ts` | equal |
| `src/repositories/wikidata.ts` | equal |
| `src/research.css` | equal |
| `src/styles.css` | equal |
| `src/taxonomy.css` | modified |
| `src/ui/home.ts` | local-only |
| `src/ui/institution-detail.ts` | modified |
| `src/ui/research-panel.ts` | equal |
| `src/ui/taxonomy-ui.ts` | new-jokabel |
| `src/ui/taxonomy.ts` | local-only |
| `src/ui/utils.ts` | equal |
| `src/vite-env.d.ts` | equal |
| `tests/domain.test.ts` | equal |
| `tests/home.test.ts` | local-only |
| `tests/research.test.ts` | equal |
| `tests/taxonomy.test.ts` | modified |
| `tests/test_pipeline.py` | equal |
| `tests/test_research.py` | equal |
| `tsconfig.json` | modified |
| `vite.config.ts` | equal |
