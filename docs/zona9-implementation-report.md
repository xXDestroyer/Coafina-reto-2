# Mapa Vivo — Zona 9: informe de implementación

28 de noviembre de 2026. Rama `feature/zona9-final`. No hay merge a main ni push.

## Estado inicial y preservación

Base limpia `56f1da9`, integración de Jokabel ya realizada. Se revisaron
integration-audit.md, integration-report.md, contratos, pipeline y pruebas.
Pasaban 41 pruebas TypeScript y 19 Python. Se conservaron todas las consultas,
capturas nacionales, investigación, taxonomía y fuentes de diseño anteriores.

Respaldo completo privado: `.integration-local/backup-zona9-20261128-133725.zip`,
8.567 archivos, CRC correcto. SHA256:
`5031322879c196597f5d486df25f9372ba2ba368addf9c2c8400a0c736b1e36c`.
El respaldo anterior de la auditoría también permanece intacto.

## Decisiones y alcance

Se adapta el descriptor territorial existente sin cambiar Vite/TypeScript/Leaflet
ni introducir framework o backend externo. `config/territory.json` centraliza DMQ,
QID, centro, raíces oficiales y países archivados. El país de los registros sigue
siendo Q736; el territorio analizado es Q2466472. Quito urbano Q2900 es una relación
alternativa explícita, no reemplaza a las parroquias rurales.

Identidad territorial comprobada mediante la API oficial de Wikimedia enlazando
el artículo eswiki Distrito metropolitano de Quito. La geometría procede del
[servicio municipal PUGS 2024](https://geoquito.quito.gob.ec/server/rest/services/Hosted/limite_dmq_pugs_a_2024/FeatureServer/0).
Se conserva exacta para selección y se simplifica una copia para presentación.
La [capa municipal de parroquias rurales](https://geoquito.quito.gob.ec/server/rest/services/web_reference_dmot/division_politica_administrativa/MapServer/0)
contiene 33 polígonos. Falta una capa urbana comprobada. Ninguna parroquia se deduce
del nombre. El cruce espacial de un punto capturado no certifica exactitud del punto.

Geometrías y Excel permanecen en investigación local: no se atribuye CC0 a esos
documentos ni se incluyen en dist. El subconjunto de datos estructurados de
Wikidata sí conserva CC0. Sin investigación privada, el build permite explorar el
inventario territorial público y señala la falta de directorio/geometría.

## Funciones reutilizadas, modificadas y nuevas

| Área | Resultado |
|---|---|
| Diseño | Eternal Horizon, paleta, OFL, máquina de escribir, pop-out y movimiento reducido conservados |
| Inicio | Explorar, Investigar y Actualizar; lema y silueta DMQ real |
| Archivo | Ecuador, Perú y Venezuela accesibles sin borrar datos ni algoritmos |
| Exploración | Tres alcances, filtros combinados, búsqueda, clustering, mapa/tabla, fichas y enlaces |
| Clasificación | 28 disciplinas, CN/CS/CA/CF, PL/MD, OR/AND; etnografía/folklore como especialidades relacionadas |
| Integración territorial | Master normalizado, originales, QID candidatos y fuentes separadas |
| Auditoría | Nueve propiedades sobre QID evaluados; denominadores, captura y filtros |
| Comparador | Captura Wikidata candidata junto a directorio; fuentes actuales pendientes y capa local revisada separada |
| Propuestas | Estados adicionales, historial y exportación selectiva JSON/CSV/Markdown |
| Mantenimiento | Texto y voz opcional, protocolo importable, consentimiento, resumen, cola, revisión y exportación |
| Telefonía | Adaptador deshabilitado, sin SDK, grabación, llamadas ni credenciales |
| Lenguas | Contrato por servicio y territorio separado; importación validada, filtro y fichas |
| Entregables | Consultas visibles/copiar/enlaces, conteos locales, borrador de nota y simulación antes/después |

Las disciplinas del Excel son candidatas del equipo y se identifican como tales.
No cambian P31 ni generan MD/PL por cantidad de etiquetas o una clase propuesta.
El filtro oficial solo utiliza raíces capturadas, nunca las banderas preliminares
del Excel. Una propuesta de lengua territorial no acredita servicio institucional.

## Datos procesados y conciliación

| Universo | Resultado |
|---|---:|
| Archivo nacional en el libro | 175 filas |
| Inventario DMQ del libro | 61 IDs distintos |
| Inclusión educativa provisional | 44 |
| Exclusión provisional | 17 (9 arte, 8 foco religioso por revisar) |
| QID candidatos en el libro | 15, identidad no confirmada automáticamente |
| Filas del libro sin QID candidato | 46, no omisiones confirmadas |
| QID diferentes de captura territorial conservada | 20 |
| QID con/sin coordenadas | 18 / 2 |
| QID con únicamente P31 museo genérico fuera del núcleo | 12, suficiencia temática pendiente |
| Núcleo técnico en esa captura | 0, no prueba ausencia en el DMQ |
| Filas de matriz de Jokabel retenidas para DMQ | 10 |
| Candidatos sin correspondencia de Jokabel retenidos | 6 |
| Acciones de propuesta combinadas | 15 |
| QID distintos entre acciones que tienen QID | 2 |
| Acciones sin URL | 1 |
| Propuestas verificadas / omisiones confirmadas | 0 / 0 |

Se preservan las 11 hojas del libro y nueve borradores originales. La hoja
«Núcleo oficial» contiene 15 candidatos preliminares, no resultados de la consulta
oficial. El inventario maestro tiene cero IDs duplicados y cero coordenadas
inválidas detectadas; se detectan también nombres y QID candidatos repetidos
sin eliminarlos. Todos los contactos históricos siguen sin verificación actual.

La interfaz ampliada muestra 54 registros de fuente (44 históricos y 10 QID
candidatos relacionados) y el inventario muestra 81 (61+20). **No son 54/81 museos
físicos confirmados.** Las identidades candidatas se mantienen separadas. No se
asignan al registro externo las coordenadas de una entidad aún no conciliada.
La tabla territorial conserva 63 registros sin coordenadas.

No se suman 85/30/10 de la etapa nacional a los resultados DMQ. La matriz y todos
los resultados fuera del recorte permanecen en el archivo original. Se reconoce
el trabajo de Jokabel y se adaptan sus contratos mediante el repositorio existente.
Hay valores alternativos de P31/P131 pendientes; no se resolvieron por simple etiqueta.

## Fuentes y requisitos

Se leyeron los tres PDF adjuntos y el Excel, y se revisó visualmente la página 6
del marco de orientación. Se distinguen:

- Entregables oficiales: mapa/tabla WDQS, tipos, 5–10 mejoras documentadas, casos
  dudosos, nota, fuentes/licencias y prueba educativa.
- Orientación de Beat Estermann: siete áreas de publicación y mantenimiento de
  datos; actividades propuestas, no un nuevo checklist obligatorio para el jurado.
- Funciones del equipo: alcance educativo ampliado, asistente y servicios lingüísticos.

eCH-0205 1.0 declara CC BY 4.0 en página 2; se reconoce a eCH y autor principal
Beat Estermann. El manifiesto de eventos orienta APIs, formatos y licencias; no
convierte toda la base de museos en datos de eventos ni otorga CC0 a sus documentos.
La licencia del Excel, marco de orientación, manifiesto y geometrías sigue sin
confirmar para redistribución. Sang Ratu/Pixel Gamer no se publican: continúan
Dancing Script y Press Start 2P con OFL, y licencias individuales de Commons.

## Consultas y disponibilidad

Se prepararon table, map, generic, counts, quality y classes en queries/zona9.
P17 no es requisito y P131 es transitivo; P276/P131 aporta otra relación territorial.
Si faltan todas esas relaciones se requiere investigación por QID y coordenadas:
la consulta no certifica exhaustividad. P279 no se añade automáticamente a museos.

Un intento real de table.rq terminó en timeout. No se reprodujo un nuevo resultado
WDQS en este bloque. Las seis consultas DMQ siguen pendientes de validación remota.
El runner conserva consultas, errores, fechas, caché, backoff, Retry-After y cooldown;
un 429 detiene todo el lote. Se probó esa conducta con mock sin nuevas solicitudes.
No se borraron capturas ni se sustituyó una captura válida por un error.

La app carga datos locales aunque WDQS no responda. No es una PWA que funcione sin
servidor; las teselas y fotografías remotas requieren red. No se descargan masivamente.

## Validaciones ejecutadas

- Compilación Vite/TypeScript aprobada.
- 49 pruebas TypeScript y 24 Python aprobadas; sin omitir las anteriores.
- JSON Schema del master real y las 20 entidades públicas; validador de propuestas.
- XLSX, conservación de originales, IDs duplicados, polígono con huecos, sintaxis
  de teléfono histórico, HTTP429/cooldown, filtros existentes OR/AND y marcador único.
- Simulación separada, consentimiento, datos estructurados, rechazo de telefonía,
  decisiones humanas y capa local que excluye toda simulación.
- Lenguas territoriales no implican servicios de una institución; preview no muta capturas.
- Se corrigió una alerta genérica demasiado amplia: otra clase P31 declarada impide
  etiquetar una institución como «únicamente museo genérico»; no se altera el núcleo oficial.
- Navegador: búsqueda Gustavo, dos registros aún no conciliados y un solo marcador,
  apertura de comparador, auditoría y propuestas. Tabla 81/63 sin coordenadas.
- Móvil 390×844 confirmado con innerWidth/innerHeight; sin desbordamiento de página,
  navegación y tabla sin coordenadas. Leyenda contraída inicialmente en móvil.
- Ruta completa de texto del asistente: bloqueo sin consentimiento, resumen y
  guardado de tres campos ficticios con ID demo:museo, sin aprobación real.

Límites de pruebas: no se efectuaron llamadas, grabaciones, reconocimiento de voz
real ni prueba educativa con participantes; no se certifica recepción de descarga
nativa en todos los navegadores. Movimiento reducido está implementado en CSS y
en la máquina de escribir; no se cambió la preferencia del sistema para probarla.
Pruebas de unidad no equivalen a validación documental de una propuesta.

## Estado de entregables y pendientes del equipo

| Entregable | Estado |
|---|---|
| Mapa/tabla WDQS DMQ | Enlaces y consultas preparados, validación remota pendiente |
| Conteos | Reproducibles para 20 QID locales; consulta DMQ pendiente |
| 5–10 mejoras verificadas | Pendiente: cero verificadas, 15 acciones candidatas |
| Casos dudosos | Comparador, matriz y estados/exportación disponibles |
| Nota WikiProject | Borrador exportable, no aprobado ni enviado |
| Fuentes, metodología y licencias | Documentadas; permisos externos pendientes |
| Prueba educativa | Protocolo y plantilla; sin resultados inventados |
| Mantenimiento | Prototipo local demostrable; backend/telefonía no conectados |

Cynthia: identidad, vigencia, parroquias, teléfonos institucionales y fuentes
independientes actuales. Vicky: servicios lingüísticos por institución, protocolo
revisado y prueba educativa real. Jokabel: reproducción SPARQL, conciliación por QID,
semántica de clases y matriz territorial verificada. Ariel: endurecer persistencia,
autenticación, aprobación de identidad/inclusión del master y eventual backend.
Los originales de Perú/Venezuela pendientes de la etapa anterior siguen faltando;
no bloquean el piloto DMQ ni se presentan como investigación reproducida.

No hay autenticación multiusuario, sincronización entre equipos ni backend seguro.
La aprobación local añade una capa de mantenimiento sin modificar originales.
Falta integrar aprobaciones de identidad e inclusión como cambios del master.
No se declara conformidad legal de telefonía: véase maintenance-prototype.md.

## Archivos, ejecución y capturas

Archivos principales: config/territory.json, imports/zona9.json, maintenance.json,
language-services.example.json, team.json y sources.json; pipeline/zona9.py,
zona9_geography.py, zona9_collaborate.py y audit_wdqs.py; src/domain/zona9.ts,
maintenance.ts y languages.ts; repositorio y UI Zona 9, UI mantenimiento, main,
home y panel de propuestas; schemas, queries/zona9, tests y documentación.
public/data/zona9.json contiene únicamente el subconjunto estructurado CC0.
Los 3 países previos y sus archivos permanecen intactos.
Lista exhaustiva del bloque: `docs/zona9-changed-files.txt`.
Commits funcionales: `4aba48a` (datos/territorio) y `01f2d71` (aplicación/mantenimiento).

```powershell
npm.cmd run dev
# Reimportar una nueva versión sin editar componentes:
.\.venv\Scripts\python.exe -m pipeline.zona9 "RUTA\Mapa_Vivo_Zona_9_Quito.xlsx"
# Solo si faltan geometrías; permisos de redistribución siguen pendientes:
.\.venv\Scripts\python.exe -m pipeline.zona9_geography --fetch
npm.cmd test
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
npm.cmd run build
```

La terminal indica el puerto disponible, normalmente http://127.0.0.1:5173/.
Para demostrar el asistente, seguir README o maintenance-prototype.md. No hacen
falta claves ni nuevas dependencias; jsonschema ya está en requirements-dev.txt.

Capturas locales en output/screenshots: zona9-inicio-escritorio.jpg,
zona9-inicio-movil.jpg, zona9-mapa-escritorio.jpg, zona9-mapa-movil.jpg,
zona9-asistente-escritorio.jpg y zona9-asistente-movil.jpg. No se versionan.

Siguiente prioridad: verificar identidad y evidencia de las acciones de Q6034022
y Q5334343, reintentar WDQS de forma explícita respetando sus límites, completar
la capa urbana y realizar la prueba educativa. Ninguna aprobación técnica de este
bloque sustituye la revisión científica del equipo ni autoriza main/publicación.
