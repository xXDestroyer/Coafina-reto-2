# Publicación preparada, sin ejecutar

29/11/2026. El único artefacto publicable es `dist`, generado mediante
`npm run build:release`. No publicar `dist-review`, `dist-candidate`, documentos
originales ni el servidor de desarrollo. La licencia de textos nuevos es CC BY 4.0,
atribución Mapa Vivo — Eternal Horizon; no se extiende a obras ajenas.

## Configuración reproducible

| Campo | Valor preparado |
|---|---|
| Framework | Vite |
| Raíz | Raíz del repositorio (`.`) |
| Node | 22.x |
| Instalación | `npm ci` |
| Compilación | `npm run build:release` |
| Salida | `dist` |
| Variables obligatorias | Ninguna |
| Python en alojamiento | No requerido; siete JSON públicos aprobados y manifiesto versionados |

No introducir secretos en variables `VITE_*`. El frontend conserva capturas locales;
no depende de rutas de Descargas, Word, entornos Python privados ni de una respuesta
de WDQS para arrancar. Las teselas OSM requieren conexión y conservan atribución.

Prueba local del artefacto definitivo:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build:release
npm.cmd run preview -- --port 4185 --strictPort
```

Abrir http://127.0.0.1:4185/?country=zona9 . Los cambios de datos requieren regenerar
el perfil y revisar nuevamente sus contenidos y hashes; no editar el manifiesto para
eludir el control. Ver `public-release-rights.md` y `../release/README.md`.

## Alternativa A: proyecto existente

La dirección https://mapa-vivo-sitio.vercel.app/ responde HTTP 200, pero no se ha
podido confirmar públicamente su repositorio, rama, SHA ni configuración privada.
No hay vínculo local `.vercel/project.json`; el registro público de deployments de
GitHub consultado no devuelve despliegues. Eso no identifica el origen real.

Después de revisar y autorizar este resultado, publicar la rama y preparar un PR:

```powershell
git switch codex/zona9-final-data
git status --short
git fetch origin --prune
git push -u origin codex/zona9-final-data
```

Abrir un PR desde esa rama a `main`, revisar conflictos y aprobarlo. No duplicar PR #1:
su contribución ya está integrada. Con `main` limpio y sin divergencias, una alternativa
local al PR, únicamente con autorización explícita para integrar/publicar, es:

```powershell
git switch main
git pull --ff-only origin main
git merge --no-ff codex/zona9-final-data
git push origin main
```

Si aparecen cambios nuevos o conflictos, detener esa secuencia y resolverlos sin reset
ni force push. Si Vercel usa el repositorio oficial y `main` como producción, el push
puede desencadenar el despliegue. Confirmar antes con su propietaria los siete campos
de configuración y el SHA desplegado. Si usa otro repositorio, necesita autorización
de su propietaria para reconectarlo; no se ha cambiado ninguna configuración.

Después del despliegue autorizado, comprobar dominio, SHA, 41 instituciones, ficha
bilingüe, mapa/tabla, entregables y controles. Conservar el deployment anterior para
una reversión desde Vercel si hubiera problemas.

## Alternativa B: cuenta propia

Después de autorizar la publicación de la rama y revisar el PR, importar en Vercel
el repositorio oficial desde la cuenta del usuario, seleccionar el commit/branch
aprobado y usar exactamente la tabla de configuración anterior. La instalación GitHub
puede requerir permisos de acceso al repositorio. No hacen falta servicios de pago,
credenciales en frontend ni ejecutar Python. No se creó proyecto alguno durante este
trabajo.

Un proyecto independiente normalmente recibe otro subdominio `vercel.app`: conservar
exactamente el anterior requiere acceso al proyecto original o transferencia autorizada.
No prometer la misma URL con una cuenta nueva ni mover dominios sin permiso.

## Revisión antes del push

La punta actual excluye cinco originales que siguen locales e ignorados. Versiones
anteriores ya están en commits y en el PR remoto. Esta entrega no reescribe ese historial
ni certifica todos sus objetos. Decidir separadamente si hace falta una limpieza histórica;
no ejecutar force push como parte de esta guía. El escaneo automático cubre el índice
actual y `dist`, no sustituye la revisión de derechos de terceros.
