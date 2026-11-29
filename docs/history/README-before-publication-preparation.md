> Actualización de referencia: [restauración del Word definitivo](docs/institutional-restoration-report.md). El equipo confirmó autoría y publicación CC BY 4.0 de sus descripciones/exposiciones. Se conservan literalmente 1.458 valores no vacíos, incluidos contactos y operación; las exclusiones generales del perfil mínimo descritas abajo son históricas.

> Estado vigente de cierre (29/11/2026): [informe](docs/project-closing-report.md), [hechos para el pitch](docs/pitch-facts.md), [derechos del perfil público](docs/public-release-rights.md) y [despliegue A/B](docs/deploy-public.md). **41 instituciones, 29 candidatos únicos, 0 verificados por el equipo.** Cinco instituciones reúnen siete acciones con respaldo documental; una octava acción requiere evidencia territorial. El perfil factual público pasa `build:release`; los documentos originales siguen internos. No se ha publicado ni desplegado este cierre.

# Mapa Vivo

## Estado actual de Zona 9

Integración local del 29/11/2026 en `codex/zona9-final-data`, sin push ni merge.
El Word definitivo ya está importado: **41 instituciones, 82 fichas ES/EN y 41
coordenadas documentadas**. Se conservan 61 registros históricos y 20 exclusiones.
Conciliación documental: 21 sin ficha propia localizada, 4 identidades pendientes
y 16 QID conservados, sin confundir existencia del QID con identidad verificada.

Jokabel publicó sus nuevos aportes en el repositorio oficial, rama
`jokabel/zona9-auditoria`, commit `f44ecc2`, [PR 1](https://github.com/xXDestroyer/Coafina-reto-2/pull/1).
Se preservó su autoría mediante cherry-pick y se adaptaron los borradores, matriz,
consultas y enlaces a la aplicación. Se conservan 27 borradores de entrada y la cohorte consolidada anterior de 26; la integración documental final produce 29 candidatos únicos, **0
verificados**, con identidades, fuentes y modelado pendientes de revisión humana.

```powershell
npm.cmd run dev
# Abrir la URL que indique Vite; normalmente http://127.0.0.1:5173/
```

La investigación completa se sirve únicamente en desarrollo local. El perfil público
contiene hechos seleccionados, referencias e introducciones originales ES/EN bajo CC BY 4.0;
no contiene Word ni párrafos importados. Consulte el
[informe final](docs/zona9-final-integration-report.md) y la
[auditoría previa](docs/zona9-final-preintegration-audit.md) para datos, conflictos,
commits, pruebas, limitaciones y reproducción del pipeline. Los informes anteriores
describen estados históricos del proyecto.

Plataforma de exploración, investigación y mantenimiento de museos y planetarios
del **Distrito Metropolitano de Quito — Zona 9**, para CoAfina 2026, Reto 02.
Eternal Horizon: **Descubrir. Conectar. Actualizar.**

La página inicial abre Explorar, Investigar y Actualizar. Núcleo oficial de Wikidata,
alcance educativo ampliado e inventario territorial son conjuntos distintos.
Las bases de Ecuador, Perú y Venezuela, y la integración de Jokabel, se conservan
como archivo para expansión; no se presentan como resultados exclusivos del DMQ.

Equipo: Ariel (arquitectura, desarrollo e integración), Cynthia (fuentes y validación),
Vicky (mantenimiento, lenguas y pruebas) y Jokabel (datos, SPARQL y auditoría).
Roles declarados por el equipo; verificaciones y pruebas con usuarios pendientes
no se presentan como realizadas.

Consulte [informe Zona 9](docs/zona9-implementation-report.md),
[guía de colaboración](docs/collaboration-zona9.md) y
[asistente y preparación de telefonía](docs/maintenance-prototype.md).

### Importar el recurso local Zona 9

Con dependencias instaladas, desde esta carpeta:

```powershell
.\.venv\Scripts\python.exe -m pipeline.zona9_geography --fetch
.\.venv\Scripts\python.exe -m pipeline.zona9 "C:\Users\Ariel Ramos\Downloads\Mapa_Vivo_Zona_9_Quito.xlsx"
npm.cmd run dev
```

`--fetch` solo obtiene las dos geometrías municipales cuando faltan sus capturas
exactas. No consulta repetitivamente el servicio. Originales, geometrías y extractos
externos quedan en `data/research/zona9/`, ignorados por Git y fuera de dist.
El Excel no se modifica. CSV y JSON con columnas equivalentes también se admiten;
el mapeo está en `config/imports/zona9.json`.

La captura CC0 territorial incluida contiene 20 QID; la importación privada añade
61 filas históricas, de las cuales 44 tienen inclusión preliminar. No se suman
como identidades confirmadas. Cero propuestas verificadas: se requiere revisión
humana. Sin importación privada, se puede consultar el inventario Wikidata.

### Demostración del asistente

Abra **Actualizar**, autorice la simulación, pulse Comenzar y después
**Cargar ejemplo ficticio para demostración**. Revise y confirme el resumen:
el borrador aparece como SIMULADO en la cola local. No pertenece a un museo real
ni cambia el inventario. El modo de voz requiere capacidades del navegador y
tiene alternativa escrita. Telefonía real y grabación están deshabilitadas.

```powershell
npm.cmd test
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
npm.cmd run build
# Ejecución remota explícita, un intento; respeta caché y cooldown:
.\.venv\Scripts\python.exe -m pipeline.audit_wdqs --query-dir queries/zona9 --query-name table.rq --limit 1
```

WDQS puede no responder; no bloquea la consulta de capturas locales. La aplicación
no es una PWA offline: requiere el servidor local; la cartografía necesita red.
No hay backend compartido, autenticación ni llamadas reales. Las revisiones se
guardan en el navegador y se intercambian por archivos.

## Inicio rápido (Windows / PowerShell)

Requisitos: Node 22.17 o superior compatible con Vite 6; Python 3.11 o superior
(probado con 3.13.5). No se necesitan claves privadas ni servicios de pago.

Desde la carpeta del proyecto:

```powershell
npm.cmd ci
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-lock.txt
.\.venv\Scripts\python.exe -m pip install --no-deps -e .
npm.cmd run dev
```

Abrir http://127.0.0.1:5173/. Las capturas reales están incluidas: el navegador
no consulta SPARQL por cada visita. La cartografía OSM requiere conexión; las fuentes
tipográficas abiertas se alojan localmente y tienen alternativas de respaldo. No se precargan
teselas. Si falla el mapa base, el catálogo y la tabla siguen siendo utilizables.

La instalación editable es opcional para ejecutar `python -m pipeline.extract`
desde esta carpeta. Alternativa de instalación flexible: `pip install -e .`;
para reproducir las versiones comprobadas, usar `requirements-lock.txt`.

## Datos reales y actualización explícita

```powershell
# Reutilizar las capturas publicadas sin peticiones remotas
.\.venv\Scripts\python.exe -m pipeline.extract
# Obtener nuevas capturas de los tres países
.\.venv\Scripts\python.exe -m pipeline.extract --refresh
# Actualizar un país
.\.venv\Scripts\python.exe -m pipeline.extract --country ec --refresh
# Comprobar clases, países y propiedades con la API oficial
.\.venv\Scripts\python.exe -m pipeline.verify_identifiers
```

Cada ejecución guarda consultas exactas, respuestas originales, fechas UTC y
hashes SHA-256 en `data/raw/wikidata/<país>/<ejecución>/`. Los resultados
normalizados tienen versiones en `data/normalized/` y se sirven desde
`public/data/`. Un error conserva la última captura válida y genera un estado
de error separado. Sin captura válida se muestra indisponibilidad, nunca un
conteo de cero inferido del fallo. Una captura existente solo se reutiliza;
para comprobar su integridad ejecutar las pruebas.

Los valores de países se configuran en `config/countries.json`; las clases y
el proveedor cartográfico en `config/scope.json`. Tras añadir un país se debe
ejecutar la extracción. La cobertura depende del modelado en Wikidata.

## Investigación original (sin publicación)

```powershell
.\.venv\Scripts\python.exe -m pipeline.inspect_sources --directory 'C:/Users/Ariel Ramos/Downloads' --copy
```

La inspección es de solo lectura. `--copy` copia los dos originales a
`data/external/` y comprueba sus hashes; rehúsa sobrescribir un archivo distinto.
Los originales se excluyen de Git y de la web. El informe de estructura está en
`data/manifests/external-inspection.json`. Todavía no se ha validado el contenido
completo contra el PDF. La importación normalizada está implementada en esta etapa.

## Investigación y propuestas (segunda etapa)

```powershell
# Importar los cuatro Excel reales mediante el mapeo configurado
.\.venv\Scripts\python.exe -m pipeline.research --directory 'C:/Users/Ariel Ramos/Downloads'
# Búsqueda acotada fuera del inventario inicial (requiere red, no confirma identidades)
.\.venv\Scripts\python.exe -m pipeline.discover
# Recalcular candidatos con los elementos descubiertos
.\.venv\Scripts\python.exe -m pipeline.research --directory 'C:/Users/Ariel Ramos/Downloads'
# Preparar archivos para trabajar sin programar
.\.venv\Scripts\python.exe -m pipeline.export_research
# Volver a ejecutar y validar los enlaces compartibles
.\.venv\Scripts\python.exe -m pipeline.validate_deliverables
npm.cmd run dev
```

El mapeo está en `config/imports/ecuador.json`. `pipeline.importers` admite XLSX,
CSV y JSON. Los originales íntegros, normalizados, informes y candidatos quedan
en `data/research/`, excluido de Git y de `dist/`. El servidor local de Vite sirve
solo una proyección con campos permitidos en `/research/ec.json`; no incluye
los campos originales de contacto del RMI. Los directorios completos no se publican.

**Para usar la investigación y revisión con los datos externos, ejecutar `dev`.**
`build` y `preview` conservan el explorador público de Wikidata, pero excluyen
los contenidos externos cuya licencia sigue pendiente. No hay backend ni auth.
El endpoint local no debe exponerse a una red pública.

`output/research/` contiene candidatos JSON/CSV, casos dudosos, informes, nota
borrador y plantillas de prueba educativa y contribuciones. Son archivos locales,
excluidos de Git. Las propuestas se pueden importar y exportar desde la aplicación.
Las decisiones se guardan en localStorage, por país, y requieren exportación para
compartirlas. Si el selector de archivos del navegador no responde, se puede
importar pegando JSON o CSV en el panel. No son una publicación ni una edición de Wikidata. Para fotografías
de aportes, el borrador JSON incluye la imagen; las cuotas del navegador pueden
limitar su almacenamiento local.

Los estados verificados requieren identidad confirmada, fuente independiente y
contenido comprobados, revisor, fecha, evidencia, justificación e historial ligado
al valor propuesto. Una institución sin QID no cuenta para las mejoras oficiales.
El formulario ciudadano solo genera un archivo local. No se envía a un servidor.

## Verificación y versión de producción

```powershell
npm.cmd test
.\.venv\Scripts\python.exe -m unittest discover -s tests -p 'test_*.py' -v
npm.cmd run build
npm.cmd run preview
```

Preview sirve `dist/`, normalmente en http://127.0.0.1:4173/.
Después de actualizar capturas, recargar el navegador y volver a compilar si se
usa preview: el catálogo se conserva en memoria durante una visita.

## Módulos

- `src/domain/`: contratos, validación, búsqueda, filtros y exportación segura.
- `src/repositories/`: acceso a capturas y estados de extracción.
- `src/main.ts`: navegación, mapa Leaflet, tabla, fichas y secciones.
- `pipeline/`: extracción, normalización e inspección de originales.
- `queries/`: plantillas SPARQL; los archivos ejecutables con parámetros
  sustituidos se conservan en cada captura.
- `schemas/`: contratos JSON Schema, complementarios a TypeScript.
- `deliverables/<país>/`: consultas renderizadas, enlaces WDQS y conteos.
- `docs/`: metodología, contratos, licencias, QA e informe del bloque.

## Alcance de esta versión

Selección de tres países, mapa con clustering y desagrupación, búsqueda por
nombres/alias/ciudad/temática/QID, capas por procedencia, filtros combinables,
clasificaciones múltiples, fichas, tabla con registros sin coordenadas, CSV,
capturas JSON/GeoJSON, comparación lado a lado, auditoría interactiva,
propuestas, revisión local y enlaces WDQS ejecutados y validados.

El inventario ampliado incluye museos fuera del alcance científico y se etiqueta
como investigación. Los hallazgos automáticos no son propuestas verificadas.
La comparación externa y la revisión funcionan localmente. Participación tiene
exportación de borradores, sin recepción remota. Persistencia compartida,
autenticación y Supabase siguen pendientes. No se edita Wikidata.

Los apartados históricos siguientes conservan el contexto de cada etapa. Existe un remoto
oficial y un despliegue anterior; este cierre no los modifica ni elige una licencia
general para el código en nombre del equipo. Los datos estructurados de Wikidata son CC0;
el directorio y las fotografías conservan sus condiciones independientes.
# Integración local de investigación — Jokabel Rojas

La rama `integration/audit-jokabel-20261128` conserva Eternal Horizon e integra
selectivamente la matriz, borradores y consultas del commit `78f53ab` de
[JokabelRojas/Coafina-reto-2](https://github.com/JokabelRojas/Coafina-reto-2).
No se ha fusionado con main ni publicado el trabajo integrado.

Con el clon de investigación disponible en `.integration-local/jokabel`:

```powershell
.\.venv\Scripts\python.exe -m pipeline.integrate_jokabel
npm.cmd run dev
```

En **Auditoría**, abre **Matriz Jokabel** y **Oportunidades de mejora en Wikidata**.
Puedes buscar, filtrar, ordenar y abrir fichas con los valores originales. En
**Explorar**, activa la capa/filtro del mismo nombre. Los registros sin coordenadas
permanecen en tabla. **Propuestas** y **Revisión local** incluyen los borradores
adaptados, evidencia pendiente y contribuciones, con exportación JSON/CSV.

Los datos derivados externos se sirven únicamente en desarrollo: las licencias
de los directorios no permiten afirmar todavía que sean redistribuibles.
No se distribuyen la matriz ni el payload de investigación en `dist` o Git.
Los contadores oficiales de Wikidata y los estados verificados permanecen separados.

Validación opcional de schemas: instalar `requirements-dev.txt`. Consultas
complementarias: `python -m pipeline.audit_wdqs --limit 1`; respeta cooldown,
Retry-After y detiene el lote ante 429. No se consultan al navegar por la app.

Consulta [el informe de integración](docs/integration-report.md) para resultados,
fuentes pendientes, licencias, limitaciones y estado real de los entregables.

## Refinamiento del DMQ y Word bilingüe

En `feature/zona9-final`: máscara administrativa con tres modos, parroquias locales,
EC154 incluido provisionalmente y 61 registros históricos (45 incluidos, 16 excluidos).
Sin publicación ni merge a main.

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd test
npm.cmd run build
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
.\.venv\Scripts\python.exe -m pipeline.word_import preview "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_BILINGUE_45.docx"
```

Abrir la dirección que indique Vite, normalmente http://127.0.0.1:5173/.
El archivo preliminar no estaba disponible en aquella fase; el Word definitivo de 41 instituciones ya se importó en la etapa actual. En Actualizar
se podrá revisar el preview y exportar decisiones antes de aplicarlas explícitamente.
Las fichas soportan ES/EN con fallback identificado; paneles secundarios aún tienen
localización parcial. La voz depende del navegador y conserva texto; no graba ni llama.

Consultar [resultados](docs/refinement-implementation-report.md),
[importación Word](docs/word-import.md), [geografía](docs/refinement-geography.md)
y [preparación pública](docs/deployment-readiness.md).
Se conservan las responsabilidades de investigación de Cynthia, protocolo de Vicky,
propuestas de Jokabel y coordinación de Ariel en la guía de colaboración. El software
de esta etapa se preparó con asistencia de Codex; requiere revisión del equipo y no
atribuye a las compañeras verificaciones que no hayan documentado.
