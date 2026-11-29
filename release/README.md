> Actualización: [consentimiento colectivo registrado](../docs/publication-rights-review.md). Los aportes originales de los cuatro integrantes están autorizados bajo CC BY 4.0, atribución Mapa Vivo — Eternal Horizon; conservación de los cinco archivos históricos aprobada. Las notas anteriores de falta de permiso de integrantes quedan superadas. Se mantienen las licencias de terceros y la espera de documentos finales/aprobación del push.

> Actualización de referencia: [restauración del Word definitivo](../docs/institutional-restoration-report.md). El equipo confirmó autoría y publicación CC BY 4.0 de sus descripciones/exposiciones. Se conservan literalmente 1.458 valores no vacíos, incluidos contactos y operación; las exclusiones generales del perfil mínimo descritas abajo son históricas.

# Paquete público factual aprobado para compilación

Estado 29/11/2026: los siete JSON y su manifiesto están revisados para el perfil
`factual-minimum-v1`. Los documentos originales permanecen internos. La autorización
del usuario para los textos nuevos es CC BY 4.0, con atribución a Mapa Vivo — Eternal Horizon.
La revisión de contenido y privacidad es técnica; no representa permiso de terceros,
verificación humana de museos ni autorización para push o despliegue.

`npm run build:release` verifica archivos, hashes, selección, atribuciones e índice
Git. El manifiesto identifica por archivo el fundamento de uso. No cambiar permisos
ni booleanos para publicar un paquete diferente. Tras modificar datos se debe preparar
y revisar una nueva versión de forma explícita; el generador no sobrescribe un paquete
aprobado. `pipeline.release_review` deja constancia del actor y la evidencia reales.

Se versiona únicamente este derivado factual. No copiar Word, Excel, PDF, contactos,
previsualizaciones, historiales privados ni párrafos de terceros.

- `build:release` y `build`: única salida pública `dist`.
- `build:review`: `dist-review`, investigación privada, nunca desplegar.
- `build:candidate`: `dist-candidate`, candidato bloqueado, nunca desplegar.
- `build:archive`: archivo histórico, no usar como versión educativa definitiva.

Véanse [derechos](../docs/public-release-rights.md), [política](../config/publication-policy.json)
y [despliegue](../docs/deploy-public.md). La retirada de originales del árbol actual
no los elimina del historial anterior. No hubo reescritura ni publicación remota.
