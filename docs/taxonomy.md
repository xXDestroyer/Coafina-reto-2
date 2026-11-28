# Taxonomía educativa de Mapa Vivo

La configuración central es `src/domain/taxonomy.ts`: CN, CS, CA, CF, sus 28
disciplinas, PL, MD, nombres, colores, SVG y reglas documentadas de correspondencia.
Son identificadores propios; no son QID ni una taxonomía oficial de UNESCO o Wikimedia.
No se instalaron dependencias nuevas. Los SVG propios mantienen el estilo de
contorno redondeado de la interfaz existente; las disciplinas heredan el icono de su rama.

## Procedencia y asignación

`Institution.educational` es una anotación opcional y separada de `types`,
`external_theme` y las propuestas de Wikidata. El contrato permite rama y disciplina
principales nulas, varias ramas/disciplinas, etiquetas, tipo PL y atributo MD.
`evidence` conserva códigos respaldados, origen, referencia y valor documental.
Las etiquetas específicas requieren evidencia con código `tag:<etiqueta>`.

Si no hay anotación, la proyección educativa utiliza solo términos explícitos de
las clases declaradas o de la temática externa con fuente enlazada. No examina el
nombre del museo para adivinar colecciones. Las clases originales no se modifican.
La evidencia de Wikidata remite a P31; una temática externa continúa pendiente
de revisión, aunque tenga correspondencia educativa. Esta proyección no certifica
la fuente externa ni confirma la identidad de sus registros.

Una única rama/disciplina respaldada se presenta como principal; cuando varias
disciplinas están documentadas no se presume predominio. Una categoría amplia
puede asignar una rama sin asignar ninguna disciplina. Paleontología no añade
automáticamente biología o geología. MD requiere evidencia específica y no se
infiere contando disciplinas. PL requiere astronomía y evidencia institucional.
Los casos pendientes usan marcador neutral y texto explícito.

No se incorporaron instituciones ficticias ni anotaciones MD reales no verificadas.
Los casos multidisciplinarios de las pruebas son fixtures sintéticos identificados.
Para una anotación curada se usa el contrato `EducationalClassification`, validado
por `validateClassification`; aún no hay un editor específico de esta taxonomía.

## Filtros y representación

Las ramas se expanden con `details/summary`, navegables por teclado. OR exige al
menos una selección; AND exige todas. Seleccionar CN significa pertenecer a CN,
no abarcar CN01–CN08. PL y MD son restricciones adicionales. Sin selecciones se
acepta cualquier clasificación. Los demás filtros existentes siguen combinándose.
La leyenda comparte el mismo estado que los controles y muestra conteos por rama.
Los conjuntos se solapan: sus conteos no deben sumarse.

Al seleccionar categorías complementarias se abre el inventario general, salvo
si está seleccionado explícitamente «Alcance oficial del reto». Ese filtro exige
un QID y pertenencia a las raíces de la captura de Wikidata; no añade los casos
externos. Los metadatos, conteos oficiales, SPARQL y enlaces WDQS permanecen intactos.

Los filtros, modo y complementos se conservan en el enlace (`disciplines`, `match`,
`planetarium`, `multidisciplinary`). Cambiar de país los reinicia. El CSV conserva
las columnas originales y añade columnas educativas y su evidencia JSON.

Cada QID o identificador externo aparece una vez por conjunto. Un registro con
varias coordenadas usa la primera coordenada disponible para su único marcador;
la ficha y el CSV conservan todas las ubicaciones. No se crean coordenadas.
Los registros externos de identidad incierta se mantienen separados: el contador
indica registros y QID, sin afirmar que todos sean instituciones distintas.

## Validación de este bloque

- Base previa: 21 pruebas TypeScript aprobadas.
- Después: 33 pruebas TypeScript y 16 Python aprobadas; build correcto.
- Incluye colores, 28 IDs únicos, OR/AND, ramas completas, evidencia, primarias
  incompatibles, MD, PL, conteos únicos, ubicación ausente y un marcador por registro.
- Navegador: Ecuador CN04 OR CN07 = 9 registros, AND = 0, rama CN = 11;
  Perú PL = 2 QID y 2 marcadores; apertura de Morro Solar mediante Enter;
  móvil 390×844, filtro CN07 en Venezuela = 3 instituciones, tabla con sus
  3 filas (una sin coordenadas), selección mediante Space y reinicio al cambiar país.
- Se corrigió la superposición de la leyenda y los controles de procedencia.
- Texto oscuro sobre blanco en etiquetas; los colores identifican bordes/iconos.
  Iconos y marcadores superan 3:1 frente a blanco; no se usa el color como único indicador.
  Esto no constituye una certificación WCAG ni una prueba completa con lectores de pantalla.
- Capturas en `output/screenshots/taxonomia-escritorio.jpg` y `taxonomia-movil.jpg`.

Ejecución: `npm.cmd run dev`. Pruebas: `npm.cmd test`,
`.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"`,
`npm.cmd run build`. Los datos externos siguen restringidos al entorno local de investigación.

## Archivos del cambio

Nuevos: `src/domain/taxonomy.ts`, `src/ui/taxonomy.ts`, `src/taxonomy.css`,
`tests/taxonomy.test.ts` y este documento.
Modificados: `src/main.ts`, `src/domain/types.ts`, `src/domain/catalog.ts`,
`src/ui/institution-detail.ts`, `package.json` y `tsconfig.json`.
Los originales de investigación, las capturas de los tres países y las propuestas
existentes no se modificaron. La nueva configuración TypeScript admite extensiones
`.ts` en imports con `noEmit`, para compartir el dominio entre Vite y las pruebas Node.
