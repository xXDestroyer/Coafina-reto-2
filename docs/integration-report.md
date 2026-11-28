# Integración selectiva de los aportes de Jokabel

28 de noviembre de 2026. Rama `integration/audit-jokabel-20261128`.
Base: f0d0f95, con auditoría 701ef7e. No se fusionó main ni se publicó en GitHub.
El respaldo `.integration-local/backup-20261128-102544.zip` permanece intacto.

## Aportes incorporados

- Matriz de Jokabel Rojas (commit 78f53ab), adaptada desde su XLSX original.
  Cada fila conserva campos originales, ID, QID, hoja, fila y SHA256 del libro.
- 30 candidatos sin correspondencia encontrada: son investigación pendiente,
  no prueba de inexistencia de una institución o de una ficha en todo Wikidata.
- Diez borradores originales, separados en 24 acciones por propiedad. Las
  instrucciones compuestas completas se conservan en `contributions.original`.
  Valores individuales no inequívocos permanecen nulos hasta investigación.
- Seis consultas SPARQL complementarias y la búsqueda CirrusSearch documentada,
  atribuidas en `queries/audit/`. Las consultas originales permanecen intactas.
- Filtro de clasificación pendiente y selección parcial de rama (indeterminate),
  manteniendo nuestra semántica OR/AND, PL/MD y evidencia explícita de MD.
- Procedencia de Jokabel visible en fichas, auditoría, borradores, exportación y equipo.

## Funcionalidad real

La ruta DEV `/research/integration.json` carga datos de investigación para los tres
países. En Auditoría, la pestaña Matriz Jokabel muestra la comparación con Wikidata;
el panel Oportunidades permite buscar, ordenar, filtrar estados/hallazgos, consultar
las columnas originales, distribución educativa y abrir fichas. Las fichas conservan
nuestros tipos educativos y añaden comparación y fuentes propuestas sin homologarlas.

El filtro «Oportunidades de mejora en Wikidata» del explorador incorpora fichas fuera
de consulta y candidatos sin QID. Conserva un único marcador por ID, con anillo
discontinuo adicional que no reemplaza los colores científicos. No se geocodifican
los candidatos externos; tabla y listado conservan los registros sin coordenadas.
El filtro oficial sigue excluyendo fuentes externas y clasificaciones propuestas.

Los borradores se revisan en Propuestas/Revisión local con los validadores existentes.
JSON y CSV conservan contribuciones y evidencia pendiente. La matriz exporta JSON
con procedencia e historial local de decisiones. No hay autenticación multiusuario.
Los casos pueden registrar revisor, estado, URL, evidencia y justificación local;
un caso con QID no puede confirmarse como ausente de todo Wikidata. Marcar un caso
no verifica una propuesta: esa acción exige el flujo de revisión de propiedades.

Los estados disponibles distinguen coincidencia posible, investigación pendiente,
identidad confirmada, clasificación insuficiente, información faltante, omisión
confirmada, propuesta pendiente/verificada, caso descartado y dudoso. Los estados
humanos no se generan a partir del nombre, una puntuación o una coincidencia de catálogo.

## Conteos después de adaptar y deduplicar

| Universo | Ecuador | Perú | Venezuela | Total |
|---|---:|---:|---:|---:|
| Filas originales de matriz | 19 | 50 | 16 | 85 |
| QID diferentes en matriz | 7 | 35 | 13 | 55 |
| Candidatos sin QID confirmado | 12 | 15 | 3 | 30 |
| Acciones de propuesta combinadas con las anteriores | 12 | 17 | 1 | 30 |
| Acciones todavía sin URL | 1 | 7 | 0 | 8 |
| Propuestas verificadas por el equipo | 0 | 0 | 0 | 0 |
| Omisiones confirmadas mediante decisión humana | 0 | 0 | 0 | 0 |

Las 85 claves son distintas: no se asegura que sean 85 instituciones físicas únicas
porque 30 identidades aún están por contrastar. Se deduplica por QID y, en registros
externos, por ID del mismo directorio, nunca solo por nombre. Las representaciones
externas antiguas se conservan en su fuente; no se fusionan con QID por hipótesis.
No se suman 85 a las 300 instituciones de las capturas: hay solapamientos amplios.
Hay 11 QID distintos entre las propuestas combinadas; la unidad de revisión es la propiedad.

Las dos instituciones ecuatorianas solapadas se resolvieron por QID/propiedad/valor:
las acciones iguales o entrantes sin valor individual se adjuntan a la acción
existente, conservando su valor y ambas evidencias. Las dos clases diferentes de
museo médico (Q26958986/Q3329663) quedan como alternativas pendientes, no se elige
una por etiqueta. No se borran decisiones locales guardadas por los revisores.

Ocho acciones sin URL corresponden a los cuatro borradores originales sin enlace.
Las citas impresas y páginas se conservan; faltan los documentos y URL verificable.
Una URL presente no significa contenido o independencia comprobados. Todos los
borradores siguen necesitando revisión humana de identidad, fuente, vigencia y valor.

## Aportes no adoptados directamente

No se reemplazaron nuestros frontend, CSS, home, fuentes ni contratos por los de Jokabel.
Se conserva Eternal Horizon, las 28 disciplinas, PL/MD, marcadores, accesibilidad,
filtros y enlaces previos. `config/taxonomy.jokabel-reference.json` es referencia
atribuida para revisión, no una segunda taxonomía activa. La configuración activa
sigue centralizada en `src/domain/taxonomy.ts`.

No se adoptan MD inferido por cantidad de etiquetas, principal elegida por primera
regla, PL activado por una clase meramente propuesta ni estado ready-for-manual-edit
como verificación. Los overrides originales permanecen en el archivo de investigación
para consulta; no se aplican sin cumplir nuestros requisitos de evidencia.
No se incorporó Lucide completo ni un segundo sistema de propuestas. Los scripts
alternativos que dependen de intermediarios ausentes no sustituyen al importador configurable.

## WDQS y límites

Nuevo ejecutor: `python -m pipeline.audit_wdqs --limit 1`. Una instancia por lock,
peticiones secuenciales, capturas inmutables, caché por hash, cooldown persistente,
backoff exponencial y Retry-After numérico/HTTP-date. Un 429 corta el lote completo.
Un Retry-After largo se conserva para la siguiente ejecución explícita, sin evasión.
No se llama al servicio desde el navegador.

En este bloque se intentó una consulta y hubo timeout: ningún resultado complementario
nuevo se cuenta como reproducido. En la auditoría anterior seis intentos devolvieron
429. Las seis consultas permanecen pendientes de validación; el resto no se relanzó
para evitar peticiones innecesarias. Estado en `data/research/wdqs-audit/state.json`.
La interfaz Metodología muestra textos descargables, fecha, error y estado separados
de los enlaces WDQS originales validados históricamente.

Las consultas complementarias usan P17, mientras nuestras consultas también consideran
pertenencia territorial. La consulta 03 no prueba ausencia de P17; múltiples valores
pueden multiplicar filas. Las consultas textuales son detectores, no certificaciones.
Los datos de entidades y fuentes de la auditoría previa se conservaron sin presentarlos
como una nueva extracción de Wikidata en este bloque.

## Fuentes pendientes y licencias

Se buscaron los originales en el proyecto, el manifiesto del respaldo completo y
los nombres pertinentes en Descargas. No se encontraron:

1. `museos_peru_2023.xlsx` (385 fichas declaradas) y su fuente PDF
   **Guía de Museos e Instituciones Museales del Perú 2023**, con páginas citadas.
2. `museos_venezuela_ICOM.xlsx` (48 entradas declaradas) y los documentos originales
   de los directorios de **Falcón, Carabobo y Guárico**, incluidas páginas y edición.
3. Registro de búsquedas y decisiones que respalde «sin ficha», y permisos/licencias
   de redistribución de los documentos y extractos. El intermediario
   `sci_candidates.json` también falta; debería regenerarse desde los tres originales.

El libro original se conserva localmente en `data/research/jokabel/`, con hash;
que ya estuviera en un repositorio público no acredita una licencia. No se copia
a `public/`, Git ni dist. El dataset integrado también queda solo en desarrollo local.
No se publicaron documentos completos, fotos o fuentes restringidas. Las tipografías
OFL y siluetas de dominio público existentes permanecen con sus licencias/manifiestos.

## Pruebas y estado de entregables

- 41 pruebas TypeScript aprobadas, conservando las 37 previas.
- 19 pruebas Python aprobadas: reintentos, contratos JSON Schema, importación y matching.
  `jsonschema==4.25.1` se añadió como dependencia opcional de desarrollo; sin nuevos paquetes npm.
- JSON Schema valida el contrato integrado y las 24 acciones adaptadas; validadores
  de runtime conservan decisiones humanas y rechazan verificación sin requisitos.
- Build Vite/TypeScript aprobado. Los tests usan explícitamente fixtures sintéticos
  para decisiones; no se guardaron revisores o verificaciones ficticias en la investigación.
- Endpoint local 200 con 85 filas; acceso directo al archivo privado: 403.
- Navegador: búsqueda Cerebro devuelve una ficha; apertura desde auditoría conserva
  comparación y contexto; Perú muestra 50 registros/35 QID y 27 sin coordenadas.
  Propuestas de Perú: 17 borradores, cero verificadas.
- Móvil real **390×844**, confirmado mediante innerWidth/innerHeight: búsqueda Humboldt,
  apertura/cancelación del formulario de decisión y tabla Venezuela con 16 filas.
  Se corrigió un alcance científico residual al cambiar de país con oportunidades activas.
- Exportación CSV probada por round-trip de propuestas reales con contribuciones.
  Exportación JSON de matriz/historial implementada; recepción nativa de descarga
  no automatizada en este bloque. Persistencia de una decisión humana real pendiente
  del equipo; las reglas se probaron con fixtures y no se fabricó una aprobación.
- Capturas: `output/screenshots/integracion-escritorio.jpg`, `integracion-movil.jpg`
  e `integracion-auditoria-movil.jpg`. El rediseño no se sustituyó.

| Entregable | Estado real |
|---|---|
| Mapa y tabla WDQS | Enlaces originales conservados; validación histórica, no nueva reproducción en este bloque |
| Conteos por tipo | Capturas originales conservadas; conteos nuevos de auditoría pendientes de WDQS |
| 5–10 mejoras verificadas | Pendiente: cero verificadas; 30 acciones de borrador combinadas |
| Casos dudosos | Consultables/filtrables y exportables; identidades aún pendientes |
| Nota WikiProject | Borrador integrado exportable desde Metodología; no enviado ni aprobado |
| Metodología, fechas, atribuciones | Documentadas; falta completar permisos y fuentes originales |
| Prueba con docentes/estudiantes | Pendiente; no se inventaron participantes |

## Archivos y reproducción

Nuevos módulos: `pipeline/integrate_jokabel.py`, `audit_wdqs.py`, `src/repositories/integration.ts`,
`src/ui/integration.ts`, `src/domain/investigation.ts`, consultas audit, schema y pruebas.
Se ampliaron main, repositorio de investigación, panel de revisión, contratos y CSV,
controles temáticos, configuración del equipo/fuentes, estilos, Vite y README.
La integración se acredita a Jokabel en su material original y a Eternal Horizon
en la adaptación; no se inventan roles de otros integrantes.

```powershell
.\.venv\Scripts\python.exe -m pipeline.integrate_jokabel --source .integration-local/jokabel
npm.cmd run dev
npm.cmd test
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
npm.cmd run build
```

El clon original y el respaldo no se versionan ni publican. En otra máquina se
necesita obtener el commit de Jokabel o proporcionar su XLSX/JSON; el frontend
funciona con las capturas públicas aunque no estén disponibles esos datos locales.
No se presenta la investigación completa como reproducible mientras falten sus fuentes.
