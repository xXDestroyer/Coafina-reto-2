# Mapa Vivo

Explorador local de museos científicos, sus subclases y planetarios de Ecuador,
Venezuela y Perú. Prototipo del Reto 02 de CoAfina, fases 1–3.

## Inicio rápido (Windows / PowerShell)

Requisitos: Node 22.17 o superior compatible con Vite 6; Python 3.11 o superior
(probado con 3.13.5). No se necesitan claves privadas ni servicios de pago.

Desde la carpeta del proyecto:

```powershell
npm.cmd ci
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-lock.txt
.\.venv\Scripts\python.exe -m pip install --no-deps -e .
npm.cmd run dev
```

Abrir http://127.0.0.1:5173/. Las capturas reales están incluidas: el navegador
no consulta SPARQL por cada visita. La cartografía OSM y las fuentes tipográficas
requieren conexión; la interfaz tiene tipografías de respaldo. No se precargan
teselas. Si falla el mapa base, el catálogo y la tabla siguen siendo utilizables.

La instalación editable es opcional para ejecutar `python -m pipeline.extract`
desde esta carpeta. Alternativa de instalación flexible: `pip install -e .`;
para reproducir las versiones comprobadas, usar `requirements-lock.txt`.

## Datos reales y actualización explícita

```powershell
# Reutilizar las capturas publicadas sin peticiones remotas
.\.venv\Scripts\python.exe -m pipeline.extract
# Obtener nuevas capturas de los tres países
.\.venv\Scripts\python.exe -m pipeline.extract --refresh
# Actualizar un país
.\.venv\Scripts\python.exe -m pipeline.extract --country ec --refresh
# Comprobar clases, países y propiedades con la API oficial
.\.venv\Scripts\python.exe -m pipeline.verify_identifiers
```

Cada ejecución guarda consultas exactas, respuestas originales, fechas UTC y
hashes SHA-256 en `data/raw/wikidata/<país>/<ejecución>/`. Los resultados
normalizados tienen versiones en `data/normalized/` y se sirven desde
`public/data/`. Un error conserva la última captura válida y genera un estado
de error separado. Sin captura válida se muestra indisponibilidad, nunca un
conteo de cero inferido del fallo. Una captura existente solo se reutiliza;
para comprobar su integridad ejecutar las pruebas.

Los valores de países se configuran en `config/countries.json`; las clases y
el proveedor cartográfico en `config/scope.json`. Tras añadir un país se debe
ejecutar la extracción. La cobertura depende del modelado en Wikidata.

## Investigación original (sin publicación)

```powershell
.\.venv\Scripts\python.exe -m pipeline.inspect_sources --directory 'C:/Users/Ariel Ramos/Downloads' --copy
```

La inspección es de solo lectura. `--copy` copia los dos originales a
`data/external/` y comprueba sus hashes; rehúsa sobrescribir un archivo distinto.
Los originales se excluyen de Git y de la web. El informe de estructura está en
`data/manifests/external-inspection.json`. No se ha implementado la importación
normalizada del directorio ni se ha validado la extracción contra el PDF.

## Verificación y versión de producción

```powershell
npm.cmd test
.\.venv\Scripts\python.exe -m unittest discover -s tests -p 'test_*.py' -v
npm.cmd run build
npm.cmd run preview
```

Preview sirve `dist/`, normalmente en http://127.0.0.1:4173/.
Después de actualizar capturas, recargar el navegador y volver a compilar si se
usa preview: el catálogo se conserva en memoria durante una visita.

## Módulos

- `src/domain/`: contratos, validación, búsqueda, filtros y exportación segura.
- `src/repositories/`: acceso a capturas y estados de extracción.
- `src/main.ts`: navegación, mapa Leaflet, tabla, fichas y secciones.
- `pipeline/`: extracción, normalización e inspección de originales.
- `queries/`: plantillas SPARQL; los archivos ejecutables con parámetros
  sustituidos se conservan en cada captura.
- `schemas/`: contratos JSON Schema, complementarios a TypeScript.
- `deliverables/<país>/`: consultas renderizadas, enlaces WDQS y conteos.
- `docs/`: metodología, contratos, licencias, QA e informe del bloque.

## Alcance de esta versión

Selección de tres países, mapa, búsqueda por nombres/alias/QID, filtros,
clasificaciones múltiples, fichas, tabla con registros sin coordenadas, CSV,
capturas JSON/GeoJSON, diagnóstico de completitud y enlaces WDQS.

El inventario ampliado incluye museos fuera del alcance científico y se etiqueta
como investigación. Los hallazgos automáticos no son propuestas verificadas.
Participación, comparación externa, revisión experta y persistencia son secciones
pendientes. No hay formulario que simule un envío. No se edita Wikidata.

No se ha configurado un remoto Git, publicado un sitio ni elegido una licencia
para el código en nombre del equipo. Los datos estructurados de Wikidata son CC0;
el directorio y las fotografías conservan sus condiciones independientes.
