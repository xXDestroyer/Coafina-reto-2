# Mapa Vivo — Eternal Horizon

**Descubrir. Conectar. Actualizar.**

Aplicación de exploración, investigación y mantenimiento de espacios educativos del
Distrito Metropolitano de Quito — Zona 9, para el Reto 02 del hackatón CoAfina.
Combina mapa y tabla, fichas bilingües, procedencia, clasificación educativa, auditoría
y propuestas de mejora de Wikidata. La aplicación complementa las vistas oficiales WDQS.

## Versión de referencia

Base funcional aprobada: **`6d733f0`**, rama **`codex/zona9-final-data`**. Los commits
posteriores de este bloque solo preparan documentación y la recepción de entregables.
No modifican funciones, datos del inventario ni investigaciones.

El Word `DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx` es la fuente principal y definitiva:
41 instituciones, 82 fichas lingüísticas y 41 coordenadas documentadas. La comparación
conserva literalmente **1.458 valores no vacíos de 1.474 campos extraídos**; 16 campos
pendientes/vacíos no se completaron. Nombres, contactos institucionales, horarios,
tarifas, direcciones, fundadores, fechas, descripciones, exposiciones y referencias
permanecen disponibles según el documento. Se conserva cada idioma y el fallback
identificado cuando falta un campo localizado.

El inventario histórico de 61 registros, la selección educativa de 41 y el núcleo
científico oficial de Wikidata son universos diferentes. Hay 16 QID documentados,
4 identidades pendientes y 21 instituciones sin ficha propia localizada; esto no
prueba su inexistencia en Wikidata. Se mantienen 29 candidatos únicos a mejora,
separados de propuestas verificadas y de ediciones efectivamente realizadas.
La revisión manual de la investigación institucional no acredita una edición en Wikidata.

## Ejecutar y comprobar

Requiere Node.js 22.x y npm. Desde la raíz del proyecto:

```powershell
npm.cmd ci
npm.cmd run build:release
npm.cmd run preview -- --port 4188 --strictPort
```

Abrir http://127.0.0.1:4188/?country=zona9 . `dist` es el único paquete preparado para
producción. Los siete JSON aprobados están versionados: no hacen falta Word, archivos
de Descargas, Python ni claves para compilar la web pública. El mapa base necesita
conexión al proveedor y conserva atribución.

```powershell
npm.cmd test
```

Para las pruebas del pipeline en el entorno de investigación existente:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
```

Las dependencias Python se describen en `pyproject.toml` y `requirements-dev.txt`. Algunas pruebas de investigación requieren sus fuentes locales;
no publicar esos documentos para hacer pasar pruebas en otro equipo.

`npm.cmd run dev` sirve el entorno de desarrollo, que puede acceder a investigación
privada local. `build:review`/`dist-review` y `build:candidate`/`dist-candidate` no deben
publicarse. `build:release` verifica permisos, hashes y recursos; no desactivar su protección.

## Datos, licencias y límites

Los cuatro integrantes acordaron publicar todas sus aportaciones originales bajo
**CC BY 4.0**, atribución **Mapa Vivo — Eternal Horizon**. Ariel comunicó el consentimiento
colectivo, que cubre investigaciones, matrices, propuestas, documentos, metodología,
textos y demás aportaciones originales. Está registrado en [LICENSE.md](LICENSE.md) y
[publication-policy.json](config/publication-policy.json). Incluye las descripciones y
exposiciones ES/EN del Word y los aportes originales históricos de Jokabel.

Las obras de terceros conservan sus licencias. La autorización no cubre automáticamente
fotografías o documentos institucionales ajenos. Wikidata aporta datos estructurados
CC0; no se atribuye CC0 al inventario completo.

Los contactos institucionales documentados no autorizan llamadas automatizadas.
El asistente es un prototipo local con preguntas configuradas y revisión humana;
telefonía real y grabación están deshabilitadas. No hay modelo de IA conectado ni
administración multiusuario segura. Las discrepancias y los datos históricos o sin
confirmación de vigencia se identifican sin reemplazar los valores del Word.

Se conservan los avisos de OpenStreetMap, Leaflet, las fuentes OFL y el límite municipal
DMQ CC BY 4.0. Sang Ratu y Pixel Gamer no se distribuyen sin permiso acreditado.
Las aportaciones originales del equipo están cubiertas por el consentimiento colectivo;
las dependencias y recursos de terceros conservan sus licencias, derechos y créditos.

Se aprueba conservar los cinco archivos históricos de Jokabel y realizar una integración
normal preservando commits y autores. Los permisos de integrantes están resueltos; las
condiciones de terceros y los documentos finales pendientes se detallan en
[publication-rights-review.md](docs/publication-rights-review.md).

## Entregables oficiales

La carpeta [entregables/](entregables/README.md) está preparada, **sin documentos finales
seleccionados**. Ariel los proporcionará personalmente y aprobará la selección. No se
adoptan documentos antiguos, borradores ni archivos de `deliverables/` por iniciativa
del desarrollo. Su [manifiesto](entregables/manifest.json) permanece sin aprobar y vacío.

`deliverables/` y los informes anteriores conservan materiales técnicos/históricos;
no representan por sí solos la entrega definitiva. Las cinco consultas DMQ y enlaces
WDQS se mantienen con sus fechas y la limitación de reproducción HTTP 429, sin nuevas
solicitudes en este cierre. No se inventan verificaciones, pruebas con participantes,
nota comunitaria ni ediciones de Wikidata. Los documentos finales podrán actualizar
la descripción del cumplimiento cuando el usuario los apruebe.

## Publicación pendiente

Repositorio oficial: https://github.com/xXDestroyer/Coafina-reto-2 .
Dirección pública que se desea conservar: https://mapa-vivo-sitio.vercel.app/ .
La versión local preparada aún no se ha publicado ni se ha confirmado la configuración
privada del proyecto Vercel. El push definitivo espera los documentos y su aprobación.
No se ha fusionado main ni modificado Vercel.

La [guía de preparación](docs/publication-preparation.md) describe la simulación de
integración, permisos pendientes y comandos futuros. Vercel: framework Vite, raíz `.`,
Node 22.x, `npm ci`, `npm run build:release`, salida `dist`, sin variables obligatorias.
Después del push y merge autorizados se comprobará si el enlace existente se actualiza;
no se presupone que esté conectado a la rama o repositorio correctos.

## Equipo y documentación

Eternal Horizon: Ariel (arquitectura, desarrollo e integración), Cynthia (investigación
documental bilingüe), Jokabel (datos, SPARQL, conciliación y auditoría) y Vicky
(mantenimiento e inclusión lingüística). La contribución del PR #1 está integrada
como `e911b40`, conservando autoría. Las responsabilidades detalladas se mantienen en
[la guía de colaboración](docs/collaboration-zona9.md); no se atribuyen resultados
no incorporados. La implementación contó con asistencia de Codex.

- [Restauración y comparación del Word](docs/institutional-restoration-report.md).
- [Auditoría campo por campo](docs/definitive-word-field-audit.csv).
- [Consentimiento colectivo y permisos de terceros](docs/publication-rights-review.md).
- [Preparación de main y publicación](docs/publication-preparation.md).
- [Prototipo de mantenimiento](docs/maintenance-prototype.md).
- [Fuentes y avisos de terceros](public/DATA_SOURCES_AND_LICENSES.md).

El README anterior se conserva como [documentación histórica](docs/history/README-before-publication-preparation.md);
las instrucciones y cifras de etapas anteriores no sustituyen esta referencia vigente.
