# Paquete de datos para el proyecto Vercel existente

Los derivados de investigación NO tienen aún autorización de redistribución
documentada por archivo. No se incluyen aquí. No copiar Word, Excel, PDF,
capturas originales, teléfonos personales, revisores ni datos privados.

`npm.cmd run build:review` genera `dist-review` **solo para revisión local**:
incluye datos privados de investigación. Nunca subir esa carpeta ni desplegarla.
`npm.cmd run preview:review` permite comprobar la compilación real en navegador.
No incluye el Word original, su previsualización, ni las parroquias de licencia pendiente.
La máscara municipal pública sí se conserva.

Para habilitar una publicación, preparar derivados revisados bajo
`release/research/` con las siete rutas de `scripts/release-data.mjs`. El manifiesto
`release/research/manifest.json` debe tener `version: 1`, `reviewer`, `reviewed_at`,
`distribution_approved: true`, y un objeto `files` indexado por esas rutas.
Cada entrada debe indicar `sha256` del archivo exacto, `license`, `rights_evidence`
(permiso o fundamento documentado de reutilización) y `privacy_reviewed: true`.
Esto requiere revisión humana: no cambiar un booleano para eludirla.

`npm.cmd run build:release` se detiene si falta el paquete o su aprobación.
Al aprobar el contenido se podrá incorporar ese paquete a Git, con autorización
del usuario; Vercel podrá construir sin Python, rutas personales ni secretos.
El build habitual también exige `build:release`, para impedir que un despliegue
automático publique silenciosamente el archivo anterior de 20 QID. Para diagnóstico
del archivo existe `build:archive`; no usarlo para actualizar el sitio definitivo.


## Candidato reducido, todavía sin autorización

`python -m pipeline.prepare_public_candidate` genera un paquete concreto en
`release/research/` (ignorado por Git) y un manifiesto sin aprobar. Conserva las
41 instituciones, hechos de localización y referencias; sustituye párrafos por
presentaciones editoriales originales ES/EN, elimina contactos, horarios, tarifas,
hojas originales e historiales privados. No adjudica una licencia a esos hechos.
No sobrescribe un paquete cuyo manifiesto ya haya sido aprobado.

`npm.cmd run build:candidate` / `npm.cmd run preview:candidate` permiten revisar
ese derivado con compilación optimizada en `dist-candidate`. Es **solo local**,
lleva PUBLICATION-BLOCKED.txt y no debe desplegarse. No sustituye build:release.
La aprobación del manifiesto requiere decisiones reales del equipo sobre los
archivos exactos y sus hashes; no usar licencias inventadas ni aprobación técnica
como si fuese una autorización de los autores. Véase docs/redistribution-register.md.
