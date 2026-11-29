# Integración final de Zona 9

Commit de implementación validada: **ae82b00**. Aporte original de Jokabel:
f44ecc2, conservado localmente como e911b40. La documentación se guarda en un
commit separado de esta misma rama; main continúa en 3d56294.

Trabajo realizado el 28–29 de noviembre de 2026, America/Guayaquil. Rama de
integración: `codex/zona9-final-data`. No se publica, fusiona con main, llama a
instituciones ni edita Wikidata automáticamente.

## Repositorio, respaldo y colaboración

Estado inicial comprobado: main limpio en `3d56294`, igual que origin/main y
feature/zona9-final. Se creó una rama independiente y se ejecutó
`git fetch origin --prune`. Apareció origin/jokabel/zona9-auditoria, con base común
3d56294 y un solo commit nuevo: **f44ecc2**, autor Jokabel Rojas. No hubo cambios
nuevos en main. Se comprobó el [PR 1](https://github.com/xXDestroyer/Coafina-reto-2/pull/1),
abierto hacia feature/zona9-final y sin fusionar.

Se incorporó ese commit aditivo mediante cherry-pick **e911b40**, conservando
autoría, consultas, matriz, datos y generador históricos. No fue necesario recurrir
al repositorio independiente. El frontend propio, su paleta, taxonomía, máscaras,
tipografías autorizadas y pruebas no se sustituyeron. La auditoría previa está en
[zona9-final-preintegration-audit.md](zona9-final-preintegration-audit.md).

Respaldo anterior a los cambios:

- `.integration-local/final-data/before-integration.zip`: 385 archivos, incluyendo
  investigación excluida de Git, CRC comprobado. SHA256
  `5c28ad6ce4da721250e351477902bd482f2aa6407b82f0d5a29426d345ad11cc`.
- `.integration-local/final-data/history.bundle`: historial Git completo de las
  referencias anteriores a fetch. Los respaldos anteriores permanecen intactos.
- node_modules, .venv y dist se excluyen por ser reconstruibles; lockfiles y código
  se conservan. El Word original no se modifica y se copia por hash en word-originals.

Respaldo adicional posterior: `.integration-local/final-data/after-research.zip`,
68 archivos con investigación, capturas y versiones, CRC comprobado; SHA256
`24d4b37aafc6a658c635127589456c6bfc15dc02744209b85c72016c40caab92`.
Es un respaldo privado, no un paquete autorizado de redistribución.

## Aportes de Jokabel y su adaptación

El aporte añade 17 archivos: cinco consultas DMQ, conciliación de 61 registros,
completitud, conteos, diez borradores, enlaces WDQS, matriz Excel, página de entrega
y generador. No añade pruebas ni modifica nuestro frontend. Los generadores necesitan
inv.json, word.json y wd_live.json, no incluidos: se preservan como generadores
históricos, sin afirmar reproducción completa de aquella extracción.

Su selección y métricas se basaban en el inventario anterior. Sus resultados se
conservan como captura aportada, no como datos obtenidos nuevamente por esta
integración. La página independiente no reemplaza Eternal Horizon. Los borradores
se adaptan al contrato existente, conservando contribuciones y valores originales.
Alternativas textuales o creaciones no reciben un QID de clase técnico inventado;
su valor queda pendiente y la descripción original sigue visible.

Las propuestas disponen de filtros por mejora de ficha, posible creación, corrección
de identidad y caso dudoso/modelado. No se eleva pending-review a verificado por
importar un archivo que tiene nombre de revisor. source_content_checked era false
en los diez borradores de Jokabel.

Recuento completo reproducido con el mismo flujo de carga que la interfaz:
**15 borradores anteriores + 1 candidato histórico del Observatorio reactivado +
10 de Jokabel + 3 candidatos Word P625 − 2 coincidencias exactas fusionadas =
27 borradores únicos**. Hay 23 con QID y 4 sin QID, y **0 verificados**.
Los 15 anteriores se conservan. El candidato JR-MV-06-P31 (Q2581892), que ya
existía en la matriz histórica, vuelve al ámbito local al conservarse ese QID
en el Word. Las dos coincidencias se fusionan manteniendo evidencia y contribuciones.
El recuento de la exportación del navegador coincide con el flujo completo;
una lectura de ec.app.json sin la integración histórica omite candidatos.

Los tres candidatos Word corresponden a P625 ausente en las lecturas API de
Q111164741, Q5334343 y Q111109459. Necesitan fuente independiente específica de la
coordenada: la bibliografía de ficha no se presenta como prueba individual. Ninguno
cuenta todavía como mejora oficial verificada.

## Documento importado y selección actual

Archivo: `DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx`.
SHA256: `77ba7aacffbc5f13ebc780df7717ffd28075dd7352cda487f33c42efc42b43cd`.

| Resultado ejecutado | Cantidad |
|---|---:|
| Registros históricos conservados | 61 |
| Instituciones educativas activas | 41 |
| Excluidas del alcance educativo actual | 20 |
| Fichas ES / EN | 41 / 41 |
| Instituciones con coordenadas explícitas válidas | 41 |
| Sin coordenadas en esta selección Word | 0 |
| Coordenadas exteriores al DMQ | 0 |
| Hechos extraídos | 1474 |
| Hechos no conflictivos incorporados | 1430 |
| Valores pendientes | 16 |
| Hechos retenidos por conflicto | 28 |
| Alertas documentales | 15 |
| URLs distintas recuperadas de bibliografías | 117 |
| Errores de extracción de formato pendientes | 0 |

Se comprobaron las 83 tablas físicas: una de contexto y 82 fichas. Las tablas
visuales de tres columnas tienen una cuadrícula física de cuatro por las celdas
combinadas de información; horarios y tarifas conservan sus subfilas y destinatarios.
Se conservan saltos de línea, correos múltiples, descripción y exposición separadas,
QID por papel, textos y referencias originales y el anexo, sin convertirlo en museos.

Abya Yala no lleva EC114 en los dos encabezados. Se concilia internamente por nombre
histórico exacto y único, y por el ordinal 22 para la traducción. Se registra esa
decisión; no constituye confirmación de identidad en Wikidata. EC162 tiene un sufijo
PLANETARIO/PLANETARIUM en sus encabezados, admitido por el adaptador.

Se excluyen EC150, EC165, EC169 y EC174, manteniendo originales y motivo de exclusión.
EC154 permanece incluido. La vista educativa usa solo las 41 entidades internas,
no suma sus QID candidatos como museos adicionales. Inventario histórico, archivos
Wikidata y núcleo oficial siguen disponibles como universos distintos. El GeoJSON
privado selected.geojson contiene un punto por institución, sin inventar ubicación.

## QID, identidad y territorio

Estado documental conservado: **21 sin ficha propia localizada, 4 identidades
pendientes y 16 QID conservados**. Son resultados de la investigación recibida,
no prueba absoluta de inexistencia ni 16 identidades verificadas automáticamente.
QID nulo sustituye a NO EXISTE y POR VERIFICAR en el campo técnico.

La API oficial wbgetentities devolvió **92 entidades**, en tres lotes cacheados,
sin missing ni redirects en esas respuestas. Se conservaron respuesta, URL, fecha,
hash, revisión, etiquetas, descripciones, P31, P17, P131 y demás declaraciones.
Esto comprueba existencia y señales; no confirma automáticamente correspondencia.
La completitud actual de los 16 QID conservados usa nueve propiedades separadas:

| Campo | Presente / QID consultados |
|---|---:|
| País | 16 / 16 |
| Etiqueta ES | 16 / 16 |
| Etiqueta EN | 15 / 16 |
| Descripción ES | 8 / 16 |
| Descripción EN | 13 / 16 |
| Entidad territorial | 10 / 16 |
| Dirección | 1 / 16 |
| Coordenadas | 13 / 16 |
| P31 | 16 / 16 |

Las instituciones sin QID no se agregan al denominador como fichas vacías. Los
16 incluyen casos de entidad compartida con observatorio o palacio; sus límites
se muestran y no se afirma una ficha museística independiente.

Diez identificadores se conservan como candidatos anteriores o relacionados, sin
usarlos como identificador institucional activo:
EC114 Q2822134, EC129 Q5495854, EC135 Q3288157, EC141 Q118521782,
EC142 Q386927, EC146 Q5754392, EC162 Q25415290, EC151 Q124433624,
EC153 Q6003394 y EC170 Q116753992. Esta lista no significa diez errores confirmados:
cada entrada conserva la justificación documental y el papel posible de la entidad.

Los cuatro casos pendientes se comprobaron hasta donde permite la evidencia:

- Abya Yala Q2822134 mezcla editorial y museo: se mantiene identidad pendiente,
  frente al confirmado de la matriz de Jokabel.
- Q124433624 describe niñas en la ciencia, no una institución MIC. La búsqueda por
  nombre devolvió museos de otros países; no se asignaron al museo quiteño.
- Q6003394 es una persona, María Augusta Urrutia; no se usa para su casa museo.
  La búsqueda exacta no localizó otra ficha, sin afirmar inexistencia absoluta.
- Q116753992 representa el sitio arqueológico Tulipe; no confirma por sí solo
  la identidad del museo. La búsqueda de museo de sitio no resolvió la duda.

El catálogo privado territories.json centraliza **65 parroquias**, geometría por
código, nombres, alias, fuentes, tipo y revisión. Tiene 13 QID documentados o
candidatos con señales API; los restantes siguen pendientes. Rumipamba y Belisario
Quevedo conservan los candidatos del anexo como candidatos, sin editar propiedades.
San Antonio de Pichincha / SAN ANTONIO se tratan como alias documentados.

Hay **12 discrepancias**: 8 cruces coordenada/parroquia, 3 entre QID Word/Jokabel y
1 de identidad EC129 (Mejía frente a MECN). No se corrige automáticamente ninguna.
Los ocho cruces requieren revisar EC132, EC136, EC143, EC151, EC158, EC159, EC161
y EC170. La geometría municipal es referencia, no una decisión infalible sobre
la dirección. La máscara DMQ y las parroquias reales se mantienen.

## Interfaz, mantenimiento y límites de evidencia

Las 41 fichas se abrieron en navegador y contenían título e información. Se usan
los textos ES/EN recibidos; cambiar idioma no cambia coordenadas ni teléfonos.
La interfaz identifica QID documentado, identidad pendiente y ficha no localizada
con texto e indicadores secundarios; conserva los colores científicos. PL sigue
siendo tipo independiente con CN04; MD no se deduce de múltiples etiquetas.

Se añaden búsqueda por ID/QID documentado, estados de conciliación, discrepancia
territorial, comparación con API, panel de cobertura/completitud/identidad y
exportaciones. Los campos conflictivos se retienen fuera de información aceptada
en ambos idiomas: una fecha española en conflicto no reaparece como fallback inglés.
Los originales, estados e historia permanecen accesibles en investigación.

La bibliografía se muestra a nivel de ficha; no se afirma que cada URL respalde
cada variable. Horarios, tarifas y contactos sin fecha contrastada no se presentan
como vigentes confirmados. El mantenimiento selecciona las 41 instituciones,
usa hechos incorporados y pregunta por información sin confirmación reciente,
histórica o contradictoria. Las simulaciones y la voz siguen separadas de datos
reales; no se hicieron llamadas ni se autorizaron teléfonos por aparecer en Word.

El contenido bilingüe y la navegación funcionan; algunos paneles históricos y
textos auxiliares aún permanecen en español. La voz depende de APIs del navegador;
no se certifica audio real. No hay autenticación o revisión segura multiusuario.

## Entregables oficiales y reproducibilidad

Jokabel aportó cinco consultas y sus enlaces compartibles. Se integran con las
consultas anteriores y se distinguen mapa de inventario, núcleo oficial y mapa
educativo propio. El rectángulo de sus consultas es una preselección: pertenencia
local y discrepancias se evalúan con el polígono, no con el rectángulo.

La reproducción actual de dmq-05-conteos-oficiales.rq devolvió HTTP 429,
Retry-After 1000 segundos, y detuvo el lote. Captura:
`data/research/wdqs-audit/20261129T044034324050Z/`. Se mantuvo el cooldown; no se
evadieron límites. Los resultados de Jokabel se identifican como aportados/históricos,
no como reproducción exitosa actual. API de entidades y WDQS son comprobaciones
distintas con finalidades distintas.

| Entregable | Estado real |
|---|---|
| Mapa / tabla WDQS y consultas visibles | Enlaces preparados e incorporados; reproducción territorial actual pendiente |
| Tabla sin coordenadas | OPTIONAL y captura histórica conservados; Word actual tiene 0 casos sin punto |
| Conteo por tipos | Exportación local y captura de Jokabel; validación remota actual pendiente |
| 5–10 mejoras verificadas | 0 verificadas; 27 borradores del conjunto, sin contarlos como cumplimiento |
| Casos dudosos | Disponibles con estados, procedencia, discrepancias y exportación |
| Nota WikiProject | Borrador final exportable; no publicado ni enviado |
| Ediciones manuales | 0 acreditadas; Jokabel declara no haber editado y no se aportaron diffs comprobados |
| Fuentes y permisos | Word/directorios/matriz solo investigación local; licencias de redistribución pendientes |
| Prueba educativa | Prueba técnica del navegador realizada; prueba con participantes sigue pendiente |

El Word, sus derivados y las parroquias no se copian a public/dist ni se publican
con esta integración. El límite DMQ conserva su atribución municipal CC BY 4.0;
Wikidata es CC0. No se añadieron tipografías restringidas ni imágenes sin licencia.

## Pruebas y archivos

Baseline ejecutado antes de cambios: 57 TypeScript, 32 Python. Después: **60
TypeScript y 38 Python**, sin fallos ni omisiones; build TS/Vite y esquema final
validados. Una prueba simula TimeoutError deliberadamente; no es fallo de la suite.

Nuevas pruebas: documento real de tres columnas, 41/82, exclusiones, conciliación
bilingüe, referencias de ficha, spans y subfilas, P625, QID por papel, duplicados,
repetición byte a byte, fechas conflictivas en ambos idiomas, protección de campos
verificados entre versiones de parser, PL, marcadores únicos, búsqueda ID/QID,
propuestas no verificadas y deduplicación con procedencia.

Navegador: apertura de las **41 fichas**, filtros 4 pendientes / 21 no localizadas /
PL, tabla, estados y filtros de investigación, propuestas, mantenimiento con 41
opciones, entregables y ficha ES/EN. CSV descargado y leído: 41 ID únicos y 16 QID
documentados. Viewport móvil 390×844 sin desbordamiento horizontal, apertura/cierre
de ficha y cambio de idioma. Audio real, lector de pantalla completo y prueba
humana educativa no se declaran aprobados.

Capturas locales en `docs/screenshots/final-data/`, excluidas de Git: mapa de
escritorio/móvil, ficha ES/EN, auditoría y entregables. Registro de apertura de
las fichas en browser-ficha-checks.json. No se publican capturas con investigación
externa sin revisar sus derechos.

Archivos principales: pipeline/word_final.py, finalize_zona9.py,
validate_final_qids.py y adaptación de word_import.py; dominio final-research,
word-research, zona9, catalog y research; UI final-research y adaptación de main,
fichas, propuestas, mantenimiento, estadísticas y marcadores; schema final;
tests/test_word_final.py, final-data.test.ts y regresiones existentes. No se
instalaron dependencias nuevas en esta etapa.

## Ejecución y siguiente revisión

```powershell
cd "C:\Users\Ariel Ramos\Desktop\Coafina reto 2"
npm.cmd run dev
# Abrir el puerto indicado por Vite, normalmente http://127.0.0.1:5173/
```

Para reproducir el proceso con los originales disponibles:

```powershell
# Solo si aún no existe el master histórico:
.\.venv\Scripts\python.exe -X utf8 -m pipeline.zona9 "C:\Users\Ariel Ramos\Downloads\Mapa_Vivo_Zona_9_Quito.xlsx"
.\.venv\Scripts\python.exe -X utf8 -m pipeline.word_import preview "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx"
.\.venv\Scripts\python.exe -X utf8 -m pipeline.validate_final_qids --fetch
.\.venv\Scripts\python.exe -X utf8 -m pipeline.finalize_zona9 "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx"
# Revisar final-preview.json antes de aplicar:
.\.venv\Scripts\python.exe -X utf8 -m pipeline.finalize_zona9 "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx" --apply
npm.cmd test
npm.cmd run build
.\.venv\Scripts\python.exe -X utf8 -m unittest discover -s tests -p "test_*.py"
```

Las aplicaciones repetidas preservan bytes de master, investigación e integración;
conservan versiones por hash y no crean duplicados. Las fuentes y consultas API
cacheadas no se presentan como recién consultadas al repetir el comando.

Antes de la entrega: Cynthia y el equipo deben resolver fechas, contactos y ocho
cruces parroquiales; Jokabel y Cynthia deben revisar identidad y evidencias de las
propuestas científicas prioritarias; Vicky debe validar el protocolo y la prueba
voluntaria de mantenimiento. Confirmar permisos de publicación, reproducir WDQS
cuando el servicio lo permita y registrar decisiones humanas/diffs si se edita
manualmente. Publicación y merge permanecen sujetos a aprobación del usuario.
