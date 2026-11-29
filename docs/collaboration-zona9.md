# Colaboración — Eternal Horizon

Integración final (29/11/2026): Cynthia y el equipo aportaron el Word corregido,
41 instituciones y 82 fichas. Jokabel publicó f44ecc2 en la rama oficial
jokabel/zona9-auditoria y PR 1; se conserva su autoría, evidencia y versiones.
El adaptador, controles de integridad y conexión con interfaz se implementaron con
asistencia de Codex bajo autorización de Ariel. No se atribuyen verificaciones
humanas o ediciones de Wikidata que no estén documentadas. Vicky conserva la
revisión del protocolo de mantenimiento. Ver el [informe final](zona9-final-integration-report.md).

Actualización 28/11/2026: la bienvenida muestra únicamente nombres. Se conservan
los roles documentados. Cynthia: aportar DOCX con ECnnn, ES/EN, fuentes y fechas;
Vicky: revisar protocolo y probar voz con participantes voluntarios; Jokabel:
aportar decisiones verificadas con evidencia para las 15 acciones candidatas.
No se atribuye una revisión humana por el mero hecho de importar un archivo.
Ver [importador Word](word-import.md) e [informe de refinamiento](refinement-implementation-report.md).

La configuración de personas está en `config/team.json`. Los roles fueron
declarados por el equipo; no acreditan automáticamente verificaciones realizadas.

## Cynthia — inventario y evidencia

Actualizar una copia del libro `Mapa_Vivo_Zona_9_Quito.xlsx`. No editar el original
recibido. Mantener los IDs ECnnn y la hoja `Inventario DMQ`; no reutilizar un ID
para otra institución. Columnas obligatorias: ID, Museo, Alcance educativo DMQ,
Cantón. El mapeo completo de columnas vive en `config/imports/zona9.json`.

- Conservar Tipología 2019, página, Fuente directorio y valores históricos.
- Añadir fuente institucional actual en Fuente adicional y describir la evidencia
  concreta en Observación. Distinguir fecha del documento de fecha de consulta.
- Mantener QID candidato hasta confirmar identidad con contexto, ubicación y fuente.
  Un nombre igual no confirma una identidad. No inventar QID ni coordenadas.
- Usar `Incluido — educativo`, `Excluido — arte` o
  `Excluido — religioso (revisar foco)` para decisiones preliminares del libro.
  Son selección operativa del equipo, no clasificación oficial de Wikidata.
- Si se documentan parroquias, añadir la columna `Parroquia`; no sustituirla por
  ciudad o provincia. El importador conserva sus valores y no deduce los ausentes.
- Los teléfonos siguen históricos/no verificados tras importar. Una autorización
  de participación debe registrarse separadamente; nunca habilita llamadas por sí sola.

```powershell
.\.venv\Scripts\python.exe -m pipeline.zona9 "RUTA\nueva-version.xlsx"
```

La importación valida IDs/columnas/QID/coordenadas, conserva todas las hojas y el
original por hash. Si falla, no sustituye el master. El informe está en
`data/research/zona9/master.json`, propiedad `report`. CSV usa las mismas cabeceras;
JSON usa un objeto de hojas `{ "Inventario DMQ": [filas], ... }`.
La configuración de mapeo puede cambiarse sin tocar componentes visuales.

Una versión nueva nunca hereda una aprobación por decir “verificado” en una celda.
Para validar decisiones se usa la revisión local y su exportación de evidencias.
Falta incorporar todavía un flujo de aprobación de identidad/inclusión a nivel
de master; los valores aprobados se conservan en propuestas e historial locales.

## Jokabel — QID, consultas, matrices y propuestas

Las consultas nuevas van en `queries/zona9/`; la configuración territorial está en
`config/territory.json`. Q2466472 es DMQ; Q2900 es Quito urbano. No usar provincia
Pichincha como reemplazo ni exigir P17 para toda detección territorial.

Ejecutar una consulta explícita respetando límites:

```powershell
.\.venv\Scripts\python.exe -m pipeline.audit_wdqs --query-dir queries/zona9 --query-name table.rq --limit 1
```

Estado y capturas inmutables: `data/research/wdqs-audit/`. Un timeout o 429 se registra
como pendiente, nunca como cero museos. No borrar el cooldown para repetir solicitudes.
Las consultas nacionales y de auditoría original se conservan en sus carpetas.

Para propuestas, exportar primero JSON/CSV desde la aplicación y editar esa
estructura, o importar JSON/CSV validado en Propuestas/Revisión. Campos principales:

| Campo | Uso |
|---|---|
| id | Identificador único estable, no el QID de la institución |
| qid | QID de institución o null, nunca QID de la clase propuesta |
| external_id | ID local cuando corresponde, por ejemplo prefijo zona9: más ID |
| property | P31, P131, P625 u otra propiedad documentada; description:es para texto ES |
| current_value / proposed_value | Valor tipado; null cuando no se conoce, no “Pendiente” como coordenada |
| source_urls / evidence / justification | Enlaces HTTP(S), evidencia concreta y razón del cambio |
| source_date / provenance / contributions | Fecha de fuente, origen y aportes previos que no se deben borrar |
| status / review_history | Estado y decisiones humanas documentadas |

Estados: draft, needs-evidence, pending-review, pending-investigation,
automatic-candidate, uncertain, team-verified, rejected, ready-manual,
edited-unchecked y edited-manual. “Verificado” exige revisor, fecha, identidad,
contenido e independencia de fuente comprobados, valor válido e historial coherente.
P17/P31/P131/P279 requieren valores QID; P625 requiere par latitud/longitud válido.
P2936 necesita evidencia institucional específica. La variante edited-unchecked
no cuenta como edición comprobada. No hay ediciones automáticas.

Los 85 registros originales de Jokabel siguen en la integración nacional. El
recorte DMQ de 10 filas es una selección de investigación, no un nuevo censo.

## Vicky — protocolo, lenguas y prueba educativa

Exportar protocolo desde Actualizar; editar introduction, closing, questions y
reviewIntervalsMonths. Cada pregunta tiene field, label y question. Mantener
version 1.0, realCallsEnabled=false y recordingEnabled=false. Importarlo en la
interfaz para la sesión o instalar una versión local persistente:

```powershell
.\.venv\Scripts\python.exe -m pipeline.zona9_collaborate protocol "RUTA\protocolo.json"
```

Para lenguas, partir de `config/language-services.example.json`. territorialLanguages
describe presencia territorial; services describe servicios de una institución.
Cada servicio tiene:

| Campo | Valores |
|---|---|
| institutionId | ID del master (sin prefijo zona9:) |
| language | Nombre documentado de la lengua |
| languageQid | QID contrastado o null; no deducir por etiqueta |
| service | attention, guided-visits, educational-material, signage, activities |
| status | pending o confirmed |
| source | URL pública de evidencia; no la sola distribución provincial de hablantes |
| consultedAt | Fecha ISO de consulta real |
| reviewer | Persona que revisó realmente el servicio |

```powershell
.\.venv\Scripts\python.exe -m pipeline.zona9_collaborate languages "RUTA\lenguas.json"
```

El archivo se valida y guarda en `data/research/zona9/languages.json`; las versiones
anteriores permanecen en `versions/`. Recargar la app. Solo servicios confirmed
con evidencia aparecen como oferta confirmada en filtros y fichas.
No hay servicios lingüísticos confirmados cargados en este bloque.

Usar `docs/user-test-zona9.csv` y el protocolo de la sección siguiente; no llenar
resultados sin participantes reales ni confundir QA técnico con prueba educativa.

## Ariel — integración y demostración

Mantener feature/zona9-final y pruebas antes de integrar nuevas entregas. Nunca
publicar data/research, originales restringidos, respaldos ni secretos. Revisar
el informe de importación, conservar capturas y probar los tres alcances.
No fusionar con main ni hacer push sin autorización.

## Prueba educativa por realizar

1. Entrar a Explorar desde el inicio.
2. Encontrar una institución por disciplina y explicar si la clasificación es candidata.
3. Abrir ficha, comparar fuentes e identificar la fecha histórica.
4. Encontrar una fila sin coordenadas en la tabla.
5. Entender una propuesta y qué evidencia falta para verificarla.
6. Preparar un aporte ciudadano o institucional local, sin enviarlo a un servidor.
7. Ejecutar la demostración simulada del asistente y reconocer que no es una llamada.

Registrar tarea, resultado, dificultades, comentario y mejora propuesta; usar un
código de participante, no datos personales innecesarios. Resultados: pendientes.
