# Recorte DMQ y parroquias

Consulta y preparación: 28 de noviembre de 2026. El límite es del Distrito
Metropolitano completo, PUGS 2024, no una silueta de Quito urbano.

Fuente municipal:
[Límite DMQ PUGS 2024](https://geoquito.quito.gob.ec/server/rest/services/Hosted/limite_dmq_pugs_a_2024/FeatureServer/0).
El [Observatorio del Hábitat](https://geoquito.quito.gob.ec/observatorio_habitat/Descargas.html)
lista este servicio y declara CC BY 4.0 en su sección de licencia y cita. Se conserva
la atribución al Municipio/Observatorio, enlace y modificaciones en
`public/geography/dmq.metadata.json`. La licencia del item REST está vacía: la
evidencia es la página de publicación del Observatorio, archivada localmente.

Se conserva la captura exacta localmente y una copia simplificada a 0.00001 grados
para visualización. No es cartografía catastral; puntos en el borde requieren revisión.
Los SVG de Leaflet quedan excluidos de la regla global de iconos de 24px.

La máscara SVG usa evenodd con un anillo exterior mundial y todos los anillos del
Polygon/MultiPolygon, incluidos interiores. El exterior opaco #FFF9DF oculta
carreteras y etiquetas; modo atenuado .78, contexto completo transparente.
Borde #335C67. Marcadores y controles permanecen por encima. Se ajusta encuadre a
la geometría, se limita desplazamiento al entorno y se mantiene atribución OSM.
Los límites rectangulares sirven solo para navegación.

Validación por punto en polígono, con anillos interiores: la captura de 20 QID
contiene 18 registros con coordenadas interiores y 2 sin coordenadas; ninguno
exterior en este conjunto. Registros exteriores o mixtos futuros se conservan,
se señalan y se pueden filtrar; clip/dim no dibuja sus puntos exteriores.
Los registros externos sin identidad conciliada no heredan coordenadas de un QID
candidato ni se cuentan como instituciones fusionadas.

## Parroquias

Fuente: [Parroquias_DMQ municipal](https://geoquito.quito.gob.ec/server/rest/services/Hosted/Parroquias_DMQ/FeatureServer/0),
item `2d321dd2dc5b49548c1307c273611a76`. La captura reúne 65 entidades con códigos
DPA distintos: 32 urbanas y 33 rurales, clasificadas por sufijos DPA 01–49 / 51–99.
Se conservan códigos y nombres originales; el tipo urban/rural es una derivación
documentada de esos códigos, no un atributo inventado del servicio.

Su item y servicio no aportan licencia explícita y no figura la misma evidencia
de publicación del límite PUGS. La capa se mantiene **solo en desarrollo local**,
con toggles, leyenda, selección desde polígonos y selectores, conteos y reset.
No se redistribuye en public ni dist. Las identidades no conciliadas permanecen
como registros de fuente, por lo que no se suman como censo institucional único.
Sin coordenadas ni parroquia documentada: sin asignación, sin inventar ubicación.

```powershell
# Capturar solo si falta el archivo; no descarga teselas.
.\.venv\Scripts\python.exe -m pipeline.zona9_geography --fetch
.\.venv\Scripts\python.exe -m pipeline.refine_geography --fetch-parishes
```

El primer comando conserva compatibilidad con la antigua capa rural; ejecutar
después el segundo para preparar la capa de 65 parroquias. No sobrescribe capturas
exactas existentes. Revisar fuentes si cambia la cantidad esperada.
