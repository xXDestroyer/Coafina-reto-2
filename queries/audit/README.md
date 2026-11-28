# Consultas complementarias de Jokabel Rojas

Procedencia: commit 78f53ab, repositorio JokabelRojas/Coafina-reto-2.
Las consultas originales del proyecto permanecen en el directorio superior.

- 01: candidatos genéricos por señales textuales, no ciencia confirmada.
- 02: coordenadas ausentes en el alcance por país declarado.
- 03: completitud de propiedades; no detecta ausencia de P17 porque lo exige.
- 04: planetarios/observatorios fuera del alcance; identidad por investigar.
- 05: P279 sospechoso; requiere revisar si el objeto es una institución o clase.
- 06: búsqueda CirrusSearch documentada, no prueba exhaustiva de ausencia.
- 07: inventario científico con coordenadas opcionales, mapa y tabla.

WDQS suministra prefijos estándar. Estas consultas usan P17 y no sustituyen la
pertenencia territorial de nuestras consultas. No sumes filas como instituciones:
valores múltiples pueden producir varias filas por QID.

Ejecutar explícitamente `python -m pipeline.audit_wdqs --limit 1`.
Una sola instancia; caché por hash, capturas fechadas, Retry-After numérico/HTTP-date,
backoff y cooldown persistente. Un 429 detiene todo el lote. No se consulta WDQS
desde el navegador. Los fallos no se convierten en resultados vacíos.
