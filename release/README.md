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
`release/research/` con las seis rutas de `scripts/release-data.mjs`. El manifiesto
`release/research/manifest.json` debe tener `version: 1`, `reviewer`, `reviewed_at`,
`distribution_approved: true`, y un objeto `files` indexado por esas rutas.
Cada entrada debe indicar `sha256` del archivo exacto, `license`, `rights_evidence`
(permiso o fundamento documentado de reutilización) y `privacy_reviewed: true`.
Esto requiere revisión humana: no cambiar un booleano para eludirla.

`npm.cmd run build:release` se detiene si falta el paquete o su aprobación.
Al aprobar el contenido se podrá incorporar ese paquete a Git, con autorización
del usuario; Vercel podrá construir sin Python, rutas personales ni secretos.
Hasta entonces el build habitual es solo el archivo público anterior y NO
contiene el inventario final de 41 instituciones.
