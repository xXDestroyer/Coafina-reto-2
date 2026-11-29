# Investigación bilingüe Word: previsualizar y revisar

## Actualización con la investigación final

Se recibió `DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx`, que sustituye la selección
preliminar como referencia actual. El adaptador `pipeline.word_final` se selecciona
desde `pipeline.word_import preview`: reconoce tres columnas visuales, información
con celdas combinadas y subfilas, 41 instituciones / 82 fichas, fuentes debajo de
las tablas españolas y anexo separado. Conserva datos generales y saltos de línea.
NO EXISTE / POR VERIFICAR son estados, no QID. Bibliografía de ficha y fuente de
variable son propiedades diferentes; `source_context_urls` no verifica el dato.

```powershell
.\.venv\Scripts\python.exe -X utf8 -m pipeline.word_import preview "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx"
.\.venv\Scripts\python.exe -X utf8 -m pipeline.validate_final_qids --fetch
.\.venv\Scripts\python.exe -X utf8 -m pipeline.finalize_zona9 "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx"
# Revisar data/research/zona9/final-preview.json antes de la aplicación:
.\.venv\Scripts\python.exe -X utf8 -m pipeline.finalize_zona9 "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx" --apply
```

La aplicación de cambios no conflictivos está autorizada por Ariel. Esa autorización
de incorporación no se presenta como verificación humana del contenido. Se
conservan hechos y versiones por hash; datos nuevos no sobrescriben campos
verificados sin decisión explícita, incluso si cambia la clave semántica del parser.
Se retienen fuera de la vista aceptada los hechos conflictivos y sus traducciones;
siguen en previsualización e historial. Master, word-research y final-integration
son estables byte a byte al repetir la misma importación con el mismo estado de
fuentes. Cambiar el documento, el parser o las comprobaciones produce una nueva
previsualización trazable.

Resultados, 12 discrepancias y 15 alertas: [informe final](zona9-final-integration-report.md).
Las instrucciones siguientes documentan el importador preliminar y su API genérica;
la ausencia del archivo preliminar indicada abajo ya no describe el Word definitivo.

Implementado el 28 de noviembre de 2026. Responsable de la investigación prevista:
Cynthia; implementación del adaptador y pruebas: asistencia de desarrollo con Codex.
El archivo `DATOS_MUSEOS_ZONA9_BILINGUE_45.docx` no fue localizado en Downloads,
adjuntos ni archivos del proyecto y respaldos revisados. No se importaron 45 fichas
ni se atribuyeron resultados de prueba a instituciones reales.

## Ejecución en PowerShell

Desde la raíz del proyecto, con las dependencias instaladas:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-lock.txt
.\.venv\Scripts\python.exe -m pipeline.word_import preview "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_BILINGUE_45.docx"
npm.cmd run dev
```

En **Actualizar**, la previsualización muestra los cambios y permite seleccionar
datos y exportar decisiones. Reiniciar/recargar la aplicación después de importar.
Una exportación de decisiones no aplica cambios. Para aplicarlas explícitamente:

```powershell
.\.venv\Scripts\python.exe -m pipeline.word_import apply data/research/zona9/word-preview.json --decisions "C:\Users\Ariel Ramos\Downloads\word-decisions.json"
```

No modifica el Excel, Word, master original ni Wikidata. Conserva Word original por
SHA256, previsualización inmutable, hechos aceptados, versiones y decisiones en
`data/research/zona9/`, excluido de Git y de producción. Importaciones del mismo
archivo producen el mismo previewId y aplicar el mismo hecho dos veces no lo duplica.

## Contratos y conciliación

Cada institución necesita su identificador `ECnnn` en encabezado o fila de ID.
La ficha ES y EN se reconcilia por ese identificador; un QID de fundador, edificio,
clase o administrador no se toma como QID institucional. Nunca se confirma una
identidad solamente por nombre. Se admite `--mapping mapa.json`, con objeto
`{"encabezado exacto de la ficha":"EC154"}`, revisado por una persona.
Encabezados no conciliados reciben `unmapped:…` y no se aplican al master.

Se conservan celdas físicas, spans horizontales, continuaciones verticales, tabla,
fila, encabezado, nombre y hash del documento. Las referencias numéricas están
separadas por institución e idioma. Se resuelven referencias explícitas y listas
OOXML decimales simples, con estilos heredados y reinicios/startOverride.
Numeración multinivel o no decimal se reporta, sin adivinar URL. Revisar también
referencias en notas al pie, cuadros de texto y tablas anidadas: aún no se extraen.
Latitud y longitud separadas se conservan como hechos individuales; su combinación
en coordenada de mapa requiere revisión. No se extraen coordenadas de enlaces.

`word-preview.json`: documento, instituciones, hechos por campo/idioma, referencias,
contradicciones, errores y reporte. `word-research.json`: hechos incorporados e
historial; cada hecho conserva semantic_key, procedencia y decisión del revisor.
Campos nuevos desconocidos se retienen como `additional:…`.

Las decisiones contienen previewId, reviewer y accept[] con factId y justification.
Para resolver contradicciones: `resolveConflict:true`, después de estudiar ambas
versiones. Para reemplazar información previamente verificada se exige además
`replaceVerified:true`; la anterior permanece en historial como supersededBy.
La interfaz conserva los valores por defecto conservadores `historical:true`,
`evidenceChecked:false`; un revisor puede documentar en JSON consultedAt (ISO),
historical:false y evidenceChecked:true después de consultar la fuente.
Esto permite planificar mantenimiento, pero no verifica automáticamente la ficha.

Una investigación aceptada recibe `documented-not-verified`. Un estado previamente
verificado solo es admitido por el frontend con revisión independiente documentada
en verificationReview (revisor, fecha, justificación, URL y confirmación de fuente).

## Pendientes para probar el documento definitivo

- Recibir el DOCX real y comprobar sus 45 instituciones, identificadores y bilingüismo.
- Revisar contradicciones de formato frente a contradicciones factuales.
- Identificar fecha de consulta y evidencia por campo; no usar fecha de importación
  como fecha de consulta institucional.
- Verificar permisos de texto y fotos antes de habilitar su distribución pública.
- Contrastar selección educativa con propuestas de Jokabel sin convertir disciplinas
  internas en P31 ni asumir la identidad de entidades homónimas.

Los tests generados con python-docx son sintéticos y temporales. No son fichas
investigadas por Cynthia y no se guardan entre los datos públicos.
