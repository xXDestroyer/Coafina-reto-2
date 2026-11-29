# Comprobación previa de la integración final

Estado observado al comenzar: main limpio en 3d56294; feature/zona9-final y
origin/main también apuntaban a ese commit. Se preservó main y se creó
codex/zona9-final-data. Respaldo de archivos privados y código en
.integration-local/final-data/before-integration.zip, 385 archivos, CRC comprobado;
historial completo en history.bundle. Dependencias reconstruibles excluidas,
lockfiles conservados. Los respaldos anteriores permanecen intactos.

Después de git fetch origin --prune:

- Origen oficial: rama jokabel/zona9-auditoria, commit
  f44ecc2b74fb7f1fe9825172380049d968498234, autor Jokabel Rojas.
- PR público número 1, abierto hacia feature/zona9-final, no fusionado:
  https://github.com/xXDestroyer/Coafina-reto-2/pull/1
- Base común exacta: 3d56294. No hay commits nuevos en origin/main.
- No es necesario recuperar el repositorio independiente: estos cambios están
  en el repositorio oficial y se distingue su autoría del código heredado.

| Componente nuevo | Aporte | Solapamiento y conflicto | Integración prevista |
|---|---|---|---|
| queries/zona9/dmq-01…05 | Cinco consultas, coordenadas y territorio como entradas alternativas | Existen consultas locales con otra estrategia; bbox no demuestra pertenencia al DMQ | Conservar ambas, usar polígono para control local, registrar validación remota real |
| deliverables/zona9/conciliacion-qid-dmq.csv | 61 correspondencias, estados y notas | Basado en selección anterior de 44; algunos QID son sedes y otros contradicen Word | Adaptar por ECnnn, conservar fuentes y discrepancias, no promover probable a identidad confirmada |
| completitud-fichas-dmq.csv, conteos-y-completitud.csv | Captura y estadísticas de 22 fichas | Métricas agrupadas de siete campos y universo distinto de las 41 seleccionadas | Mantener histórico y recalcular nueve propiedades con denominadores explícitos |
| propuestas-zona9.json/csv | Diez borradores, ocho QID y dos creaciones | source_content_checked=false; algunas propuestas son alternativas; una usa EC150 para MECN | Adaptar, deduplicar por entidad/propiedad/valor, conservar bloqueos e identidad pendiente |
| wdqs-links.json | Enlaces reproducibles | Enlace existente no equivale a ejecución comprobada | Integrar en entregables con procedencia y estado histórico |
| Matriz_Auditoria_Zona9_DMQ.xlsx | Matriz de entrega de la colaboradora | Fuentes externas y permisos requieren revisión antes de publicar | Conservar aporte original local, no publicar automáticamente |
| pipeline/zona9_jokabel/build_z9.py | Generador de matriz y página | Faltan inv.json, word.json y wd_live.json; valores/selección anteriores | Preservar como generador histórico; adaptar datos mediante pipeline actual |
| wdqs-captura-2026-11-28.json | Resumen de resultados con fecha | No es respuesta SPARQL cruda ni historial de ediciones | Etiquetar captura histórica aportada por Jokabel y contrastar con APIs oficiales |
| pagina/index.html y page_template.html | Presentación independiente del entregable | Duplica navegación/estilo y contiene cifras anteriores | Conservar original como aporte; no reemplazar frontend Eternal Horizon |

Los 17 archivos son adiciones nuevas respecto a nuestra base. La auditoría, filtros,
exportaciones, mapas, clasificación múltiple y revisión ya existían; no se atribuyen
como funcionalidades nuevas de este commit. No hay nuevas pruebas en el aporte.
La documentación declara que no hubo ediciones manuales en Wikidata; no se atribuirán
sin URL de revisión e historial comprobado.

Estrategia: incorporar el único commit aditivo identificado en esta rama mediante
cherry-pick para preservar autoría, sin merge indiscriminado ni cambios de main.
Después adaptar sus datos al sistema real y al Word final. El documento adjunto se
trata como investigación: 83 tablas físicas, una de contexto y 82 fichas previstas;
anexo y contradicciones se conservan sin contarlos como museos. Antes de aplicar,
validar 41 identificadores únicos y exclusiones EC150/165/169/174, ejecutar preview,
retener conflictos importantes y no sobrescribir hechos verificados.
