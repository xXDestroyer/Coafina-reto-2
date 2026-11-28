# Rediseño Eternal Horizon

Implementación local sobre Vite, TypeScript y Leaflet. No se modificaron las
consultas SPARQL, capturas de instituciones, algoritmos de comparación ni taxonomía
CN/CS/CA/CF/PL/MD. No se publicó el sitio ni se editó Wikimedia.

## Diseño e interacción

`src/horizon.css` centraliza la paleta general: petróleo `#335C67`, crema
`#FFF3B0`, dorado `#E09F3E`, terracota `#9E2A2B` y borgoña `#540B0E`.
La taxonomía conserva sus colores originales. El inicio incorpora una navegación
propia, la firma caligráfica de Eternal Horizon, selector Ecuador–Perú–Venezuela,
siluetas vectoriales y tarjetas con elevación y escala 1.045 durante 280 ms.

La escritura del encabezado espera 420 ms y avanza a 95 ms por carácter, una vez
por entrada. El texto accesible completo permanece en el h1 y la reserva invisible
del título mantiene su espacio. La versión animada queda fuera del árbol accesible.
No hay sonido. Se cancela al abandonar el inicio. La preferencia de movimiento
reducido muestra directamente el texto y elimina transiciones, cursor y animaciones.

Las secciones aparecen al entrar en el área visible. El salto desde la flecha
utiliza desplazamiento suave, con alternativa inmediata para movimiento reducido.
Los botones nativos permiten teclado y toque. No se animan cifras desde cero:
los números se muestran directamente para no confundir resultados parciales con datos.

La identidad se extendió al explorador, fichas, formularios, auditoría, propuestas
y revisión. Se corrigió la superposición preexistente de controles cartográficos
sobre la tabla: solo se muestran al consultar el mapa. La tabla tiene su contador propio.

## Tipografías y geometrías

Los ZIP originales de Descargas permanecen intactos y no se incorporaron al repositorio:

- Sang Ratu: ZIP con OTF y TTF, sin una licencia explícita. Permiso de distribución
  y uso web no confirmado; no instalada ni incluida.
- Pixel Gamer: PDF adjunto con restricciones de uso personal y comercial.
  No se confirmó permiso de redistribución como webfont; no instalada ni incluida.
- Alternativas autorizadas: **Dancing Script** solo para Eternal Horizon y
  **Press Start 2P** solo para el encabezado. Ambas se descargaron sin modificación
  del repositorio oficial Google Fonts, junto a sus licencias SIL OFL 1.1:
  [Dancing Script](https://raw.githubusercontent.com/google/fonts/main/ofl/dancingscript/OFL.txt),
  [Press Start 2P](https://raw.githubusercontent.com/google/fonts/main/ofl/pressstart2p/OFL.txt).
  Sus archivos están en `public/fonts/`, servidos localmente. Los demás textos
  conservan las familias modernas del proyecto y alternativas de sistema.

Siluetas derivadas de **Natural Earth Admin 0, 1:50m**, dominio público según
[sus términos](https://www.naturalearthdata.com/about/terms-of-use/). Se usa la
geometría completa de ECU/PER/VEN, incluyendo sus partes insulares, con proyección
equirrectangular local y escala uniforme. No se estiran ejes para llenar tarjetas.
Por ello Ecuador se representa con Galápagos y su continente aparece más pequeño.
Son mapas de referencia, no delimitaciones legales o catastrales.

`scripts/prepare_brand_assets.py` documenta la transformación y permite actualizar
explícitamente fuentes y siluetas. `public/design-assets.json` conserva URLs,
fechas y SHA256; el GeoJSON original público se conserva en `data/raw/design/`.

## Estadísticas y fuentes

Los totales se calculan con `homeSummary` y `countrySummary` en
`src/domain/home.ts`. Se deduplica por QID dentro del inventario y entre países.
No se suman las filas externas a las instituciones únicas. Con las capturas
actuales: **300 QID**, **23 del alcance oficial**, **229 con coordenadas** y
**71 sin coordenadas**, para tres países con captura. Son resultados descargados,
no un censo completo ni una auditoría verificada de tres países.

Los 323 registros de directorios y la selección externa de 12 se muestran solo
cuando el espacio de investigación local está disponible. Las dos posibles
omisiones corresponden a candidatos de la consulta científica; no se afirma que
esas instituciones estén ausentes de todo Wikidata. Cero mejoras verificadas en
la base inicial. Las decisiones locales se recalculan al regresar al inicio.
Si una captura falla, se muestra indisponibilidad; una captura retenida se identifica.

La distribución educativa utiliza el inventario de QID y especifica su universo.
Los conjuntos temáticos se solapan y no se suman. Las categorías sin evidencia
permanecen sin asignar; las fuentes externas pendientes no se convierten en ciencia confirmada.

`config/sources.json` centraliza fuentes y notas. Se comprobaron ocho enlaces
con HTTP 200, incluido el repositorio real configurado en Git y el reto oficial.
`public/source-links-validation.json` conserva respuestas y fecha. Para repetir:
`python scripts/validate_source_links.py`.
No se inventó una URL para el PDF nacional local, directorios no importados ni
un recurso adicional de Wiki Art & Heritage no utilizado. El proyecto patrimonial
existente sí está enlazado. Las imágenes de Commons siguen sujetas a su licencia individual.

## Equipo, archivos y ejecución

`config/team.json` contiene nombre, evento, reto, repositorio y `members`.
Cada integrante futuro tendrá `name`, `role` y `contribution`. La lista está vacía
porque no se proporcionaron identidades ni atribuciones individuales confirmadas.

Archivos nuevos: `src/ui/home.ts`, `src/domain/home.ts`, `src/horizon.css`,
`config/team.json`, `config/sources.json`, `tests/home.test.ts`, los dos scripts,
fuentes OFL, siluetas SVG, manifiestos públicos, GeoJSON y este informe.
Modificados: `src/main.ts`, `index.html`, `package.json` y `.gitattributes`.
Los recursos conservan sus bytes originales en Git para mantener sus hashes
entre sistemas operativos; también se comprobaron los ocho blobs del repositorio.
No se instalaron paquetes npm o Python adicionales.

```powershell
cd 'C:\Users\Ariel Ramos\Desktop\Coafina reto 2'
npm.cmd run dev
```

Usar la dirección impresa por Vite. El directorio externo sigue disponible
solo en desarrollo local; `build` no publica los documentos restringidos.

## Pruebas y límites

Base anterior: 33 pruebas TypeScript aprobadas. Después: 37 TypeScript,
16 Python y compilación correctas. Las pruebas nuevas verifican deduplicación,
partición de coordenadas, indisponibilidad frente a cero, separación de registros
externos, ausencia de verificación automática y hashes/licencias de recursos.

Se revisaron en navegador escritorio 1280 px, tablet 768×1024 y móvil 390×844,
además de la navegación de 320 px. Se comprobaron entrada de país con Enter,
escritura del título y reserva de altura constante (49,52 px en escritorio),
desplazamiento, fuentes locales, clustering, PL, ficha desde marcador, cambio de
país, auditoría, propuestas, contribuciones y Home. La tabla móvil de Ecuador
conserva 13 registros filtrados sin coordenadas.

Capturas en `output/screenshots/`: `eternal-horizon-inicio-completo.jpg`,
`eternal-horizon-inicio-movil.jpg`, `eternal-horizon-mapa.jpg` y
`eternal-horizon-tabla-movil.jpg`.

Quedan pendientes las identidades/roles del equipo, revisión humana de propuestas,
permisos de los directorios externos y permiso web de las tipografías originales
si se desea sustituir las alternativas. No se hizo una prueba con participantes
ni una auditoría exhaustiva con lectores de pantalla. La rama de movimiento
reducido está implementada; el navegador de prueba usa movimiento normal.
