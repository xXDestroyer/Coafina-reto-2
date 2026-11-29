> Actualización de consentimiento colectivo (29/11/2026): Ariel confirmó CC BY 4.0
> para todas las aportaciones originales de los cuatro integrantes y aprobó conservar
> los cinco archivos históricos. Se prepara integración normal, sin reescritura ni
> rama de publicación separada por falta de autorización. Los documentos finales,
> su selección y el push siguen pendientes. Fuente: config/publication-policy.json.

La revisión posterior a ese registro volvió a pasar **70 pruebas TypeScript/Node,
46 Python y build:release**. Los siete JSON de producción permanecen idénticos a
`6d733f0`; las funciones y el contenido del Word no cambiaron. El manifiesto de
entregables sigue vacío. Se actualizaron únicamente permisos y documentación.
El nuevo fetch no encontró commits exclusivos en origin/main (0 remotos / 12 locales
antes de este commit de consentimiento). La simulación de integración normal pasó
sin conflictos; no se movió main. No se ejecutó un push ni se cambió Vercel.

# Preparación de publicación definitiva

29/11/2026, hora de Quito. Base funcional aprobada: `6d733f0`, rama
`codex/zona9-final-data`. Este bloque prepara documentación y recepción de entregables;
no cambia funcionalidades ni investiga museos. No se publica ni despliega.

## Git e integración

Se ejecutó `git fetch origin --prune` sobre el repositorio oficial
`https://github.com/xXDestroyer/Coafina-reto-2.git`.

- `main` local y `origin/main`: `3d562949e27c59a4ebb3bcf9df99e9d7103e2707`.
- Al comenzar, `origin/main...6d733f0`: 0 commits exclusivos remotos / 11 locales.
- Base común: el mismo `3d56294`; la rama funcional ya contiene main.
- Simulación `git merge-tree --write-tree origin/main HEAD`: correcta, sin conflictos;
  árbol resultante `3be60d199e68b4254f45e6b3573ec8a132d7b63c`.
- PR #1: trabajo ya integrado como `e911b40`; no se duplicó ni se modificó el PR remoto.
- No se detectó un avance nuevo de origin/main en esta recuperación de referencias.

No se ejecutó un merge ni se movió main. Los nuevos commits de preparación documental
quedan en la rama actual. Cualquier publicación futura exige otro fetch y revisión de
cambios remotos: el resultado de hoy no garantiza ausencia de conflictos futuros.

## Datos y autorización

El permiso específico registrado en `config/publication-policy.json` confirma que las
descripciones y exposiciones del Word definitivo son originales del equipo y autoriza
su publicación literal bajo **CC BY 4.0**, atribución **Mapa Vivo — Eternal Horizon**.
Ese permiso específico amplía el alcance anterior de textos nuevos; las notas de la
etapa mínima que retiraban toda narrativa/contacto son históricas y no prevalecen.

El Word es la referencia principal: 41 instituciones, 1.474 campos extraídos, 1.458
valores no vacíos conservados y 16 pendientes/vacíos sin inventar. La comparación está
en [definitive-word-field-audit.csv](definitive-word-field-audit.csv). La investigación
institucional revisada no equivale a una edición efectuada o una propuesta final
verificada en Wikidata. No se alteraron valores para conseguir cobertura adicional.

El paquete aprobado conserva sus siete JSON y hashes. Los contactos son institucionales
documentados; las contradicciones permanecen visibles. No se autoriza telefonía automática.
No hace falta ampliar el permiso de los textos del Word para este bloque. La revisión
de otros materiales se detalla en [publication-rights-review.md](publication-rights-review.md).

## Comprobaciones de este bloque

- Siete archivos de datos aprobados: idénticos byte por byte a `6d733f0` y hashes del
  manifiesto correctos. Ningún cambio en `src/`, `pipeline/`, `config/`, `release/`,
  `public/`, scripts, pruebas ni dependencias respecto a esa base funcional.
- TypeScript/Node: 70 pruebas aprobadas, cero fallos y cero omitidas.
- Python: 46 pruebas aprobadas en el entorno de investigación existente.
- `build:release`: correcto; TypeScript, Vite y auditoría de producción pasan.
  El artefacto contiene 39 archivos y 41 instituciones, sin originales restringidos
  ni firmas de secretos detectadas por ese control. No certifica todo el historial.
- `entregables/manifest.json`: lista vacía; ningún documento oficial seleccionado.
- No se repitió la investigación ni se solicitó WDQS. No se hicieron cambios visuales;
  las capturas y validaciones de la versión funcional previa siguen en su informe.

Los logs de pruebas quedan internamente en
`.integration-local/publication-node-tests.txt` y `publication-python-tests.txt`.

## Documentos finales

`entregables/` tiene solo instrucciones y un manifiesto con `files: []`, selección y
publicación sin aprobar. Espera los documentos que Ariel suministrará personalmente.
No se eligieron archivos de `deliverables/` ni borradores anteriores. No se preparó
una nota comunitaria ni resultados de usuarios que suplanten los pendientes del equipo.

Al recibirlos: inventario y hashes, selección explícita del usuario, permisos por
archivo, revisión de privacidad y referencias, enlaces definitivos y diff completo.
Solo entonces se podrá autorizar la publicación de todo el conjunto.

## Compilación y Vercel

Configuración preparada: Vite, Node 22.x, raíz `.`, `npm ci`,
`npm run build:release`, salida `dist`, sin variables obligatorias ni ejecución de
Python en Vercel. Los JSON aprobados se versionan y no requieren archivos de Descargas.
`build:review`, `dist-review` y `dist-candidate` son privados; nunca desplegarlos.

La dirección pública que se desea conservar es https://mapa-vivo-sitio.vercel.app/ .
No se ha confirmado el repositorio/branch de producción ni el SHA desplegado de su
configuración privada. No se cambió ningún proyecto, repositorio conectado o dominio.
No se promete una actualización automática: se comprobará después del push autorizado.

## Secuencia futura — no ejecutada

Una vez incorporados y aprobados los documentos y autorizada la publicación:

```powershell
git switch codex/zona9-final-data
git status --short
git fetch origin --prune
git log --left-right --oneline origin/main...HEAD
npm.cmd test
npm.cmd run build:release
git push -u origin codex/zona9-final-data
```

Abrir un PR desde esa rama hacia main y revisar sus documentos, datos y permisos.
El merge remoto y el despliegue requieren aprobación; no cerrar PR #1 como si sus
aportes faltaran. Si se acuerda integración local y main continúa limpio y sin avances
exclusivos, la secuencia alternativa autorizada sería:

```powershell
git switch main
git pull --ff-only origin main
git merge --ff-only codex/zona9-final-data
git push origin main
```

Si no es fast-forward o aparecen cambios nuevos, detener esa secuencia y revisar la
integración. No usar reset destructivo ni force push. La conservación de los cinco archivos históricos ya fue aprobada, con consentimiento
colectivo CC BY 4.0 sobre las aportaciones originales. No se requiere limpiar el
historial por falta de autorización de integrantes; se conservan los avisos de terceros.

Después, comprobar en Vercel el commit desplegado, build de producción, 41 instituciones,
fichas ES/EN, mapa, tabla y entregables finales en el mismo enlace. Si el proyecto no
está conectado a ese repositorio/branch, hará falta acceso de su propietaria para revisar
la conexión; no reconectarlo ni crear otro proyecto sin autorización.
