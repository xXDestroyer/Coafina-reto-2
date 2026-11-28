# Fase 1 — base territorial y datos

28 de noviembre de 2026. Rama feature/zona9-final, base 56f1da9.
Respaldo completo privado: .integration-local/backup-zona9-20261128-133725.zip.
8.567 archivos, CRC correcto; SHA256 5031322879c196597f5d486df25f9372ba2ba368addf9c2c8400a0c736b1e36c.
No se modificó main ni se publicaron cambios.

Importación efectuada del Excel real: 175 filas nacionales archivadas, 61 DMQ,
44 inclusiones y 17 exclusiones provisionales. 15 QID candidatos, ninguna
identidad confirmada automáticamente. Nueve borradores de propiedad en el libro,
incluida una hipótesis lingüística que no acredita uso institucional de kichwa.
Cero IDs duplicados y cero errores detectados por las reglas de importación.
Se conservan todas las hojas, valores originales, fila, página, fecha y SHA256.

Configuración geográfica central en config/territory.json. Q2466472 comprobado
mediante wbgetentities con el artículo eswiki del Distrito metropolitano de Quito;
Q2900 corresponde al núcleo urbano y es alternativa territorial explícita.
La consulta municipal del límite PUGS 2024 se guarda exacta y simplificada para
visualización; licencia de redistribución pendiente, fuera de Git/public/dist.
Se obtuvo además la capa municipal de 33 parroquias rurales; no hay todavía
una capa urbana comprobada. No se deducen parroquias por el nombre del museo.

El subconjunto CC0 de las capturas conservadas contiene 20 QID, 18 ubicados y
2 sin coordenadas; cero con raíces oficiales capturadas. Es un subconjunto
histórico, no una consulta nueva exhaustiva. No se suma a las 61 filas como
instituciones físicas únicas mientras la conciliación esté pendiente.

Las consultas DMQ no exigen P17 y consideran P131 transitivo y P276/P131.
Un intento remoto de table.rq terminó en timeout. Captura del error guardada por
el ejecutor; seis consultas DMQ pendientes de validación, sin resultados inventados.

Pruebas iniciales: 41 TypeScript y 19 Python previas pasan. Pruebas nuevas:
5 TypeScript y 4 Python pasan, incluida validación JSON Schema del master real.
La compilación frontend con los módulos nuevos pasó; QA visual continúa en fase 2.
