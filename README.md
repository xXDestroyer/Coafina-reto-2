# Mapa Vivo — Eternal Horizon

**Descubrir. Conectar. Actualizar.**

Proyecto del [Reto 02 de CoAfina 2026](https://laa-hecap.github.io/coafina/reto-02.html): descubrir y mejorar espacios educativos dentro
de Wikimedia. Permite explorar museos y planetarios del Distrito Metropolitano de Quito
mediante mapa, tabla, fichas bilingües, clasificación temática y auditoría de datos abiertos.

**Aplicación pública:** https://mapa-vivo-eternal-horizon.vercel.app/ . Es el enlace existente;
la actualización automática de Vercel se comprueba tras el push a main. **Repositorio oficial:**
https://github.com/xXDestroyer/Coafina-reto-2 .

**Video en Youtube**

https://youtu.be/5n0u5evKy1g

## Equipo

**Eternal Horizon:** Ariel (arquitectura, desarrollo e integración), Cynthia
(investigación documental bilingüe), Jokabel (datos, SPARQL, conciliación y auditoría)
y Vicky (mantenimiento, inclusión lingüística y nota comunitaria). Se conservan
commits, autores y contribuciones. La implementación contó con asistencia de Codex.

## Objetivos y metodología

Facilitar el descubrimiento de espacios educativos, identificar clasificación genérica,
campos faltantes e identidades ambiguas, y preparar mejoras con QID, fuentes independientes
y revisión humana. No se realizan ediciones automáticas en Wikidata.

Se combinan el directorio histórico, investigación institucional bilingüe del equipo,
capturas de Wikidata y consultas SPARQL. Se mantienen separados el inventario educativo,
el núcleo científico oficial y las categorías complementarias. La fuente principal de
la aplicación sigue siendo el Word definitivo revisado por el equipo: no se modifica
al incorporar los documentos de entrega. [Metodología y universos](entregables/METODOLOGIA.md).

## Índice oficial de documentos seleccionados

Se utilizan exclusivamente los cinco archivos suministrados por Ariel. No se sustituyen
por versiones antiguas ni se alteran sus contenidos. [Manifiesto y hashes](entregables/manifest.json).

| Documento | Acceso / observación |
|---|---|
| Directorio Nacional de Museos del Ecuador 2019 | [Fuente oficial externa](https://www.turismo.gob.ec/wp-content/uploads/2019/01/Directorio-Nacional-de-Museos-2019.pdf). El PDF completo no se redistribuye sin permiso acreditado; su disponibilidad no pudo confirmarse en este cierre |
| Mapa_Vivo_Zona_9_Quito (1) | [Excel seleccionado](<entregables/documentos/Mapa_Vivo_Zona_9_Quito (1).xlsx>), conservado íntegro; contiene el inventario preliminar de 44 incluidos |
| MUSEOS_DMQ_TABLAS-INFORMACIÓN (2) | [Word seleccionado](<entregables/documentos/MUSEOS_DMQ_TABLAS-INFORMACIÓN (2).docx>), íntegro. Mapa de Uio95, CC BY 4.0; [atribución](entregables/ATRIBUCIONES.md) |
| Nota a wikiproject | [PDF seleccionado](<entregables/documentos/Nota a wikiproject.PDF>), preparado y no enviado automáticamente a Wikimedia |
| PROPUESTAS_DE_MEJORA | [DOCX seleccionado](<entregables/documentos/PROPUESTAS_DE_MEJORA.docx>): seis instituciones y ocho acciones; observaciones territoriales en la revisión final |

[Índice detallado de entregables](entregables/README.md) ·
[Requisitos, permisos y pendientes](docs/final-delivery-review.md).

## Resultados y estadísticas

| Universo | Cifras documentadas |
|---|---|
| Directorio histórico nacional / DMQ | 175 registros / 61 registros |
| Excel seleccionado, fase preliminar | 44 incluidos, 17 excluidos; no es el inventario final |
| Aplicación definitiva | 41 instituciones, 82 fichas lingüísticas y 41 coordenadas documentadas |
| Comparación con Word definitivo de la aplicación | 1.458 valores no vacíos conservados de 1.474 campos extraídos; 16 pendientes/vacíos sin completar |
| Conciliación final | 16 QID documentados, 4 identidades pendientes, 21 sin ficha propia localizada |
| Investigación de mejoras en la aplicación | 29 candidatos únicos; no confundir con ediciones realizadas |
| Documento de propuestas entregado | 6 instituciones / 8 acciones; tres P131 requieren comprobación territorial o consistencia |
| Consulta histórica DMQ | 19 museos/otras clases, 17 con coordenadas; núcleo científico de aquella consulta: 0 |

Las capturas históricas conservan su fecha. El cero de una consulta limitada no demuestra
la ausencia de museos científicos reales. «Sin ficha localizada» tampoco significa
inexistencia definitiva de una entidad. No se presentan propuestas como ediciones efectuadas.

## Consultas SPARQL y vistas WDQS

Cinco consultas existentes, copiadas sin cambios:

1. [Mapa por capas](entregables/consultas/dmq-01-mapa-museos-por-capa.rq).
2. [Tabla con y sin coordenadas](entregables/consultas/dmq-02-tabla-con-y-sin-coordenadas.rq).
3. [Auditoría de completitud](entregables/consultas/dmq-03-completitud-estermann.rq).
4. [Científicos fuera de la consulta](entregables/consultas/dmq-04-cientificos-fuera-de-la-consulta.rq).
5. [Conteos oficiales](entregables/consultas/dmq-05-conteos-oficiales.rq).

[Mapa compartible WDQS](https://query.wikidata.org/#%23defaultView%3AMap%0A%23%20Mapa%20Vivo%20%C2%B7%20Zona%209%20%28DMQ%29%20%C2%B7%20Jokabel%20Rojas%20%C2%B7%20consulta%20verificada%20el%2028-11-2026%0A%23%20Todos%20los%20museos%20y%20planetarios%20de%20Wikidata%20en%20el%20Distrito%20Metropolitano%20de%20Quito%2C%0A%23%20coloreados%20por%20capa%3A%20%C2%ABAlcance%20oficial%C2%BB%20%28museo%20de%20ciencias%20Q588140%20o%20planetario%0A%23%20Q148319%20y%20subclases%29%20o%20%C2%ABMuseo%20gen%C3%A9rico%20%2F%20otra%20clase%C2%BB.%0A%23%20Detecci%C3%B3n%20territorial%20robusta%3A%20P131%20hacia%20Quito%20%28Q2900%29%20o%20DMQ%20%28Q2466472%29%2C%20o%20bien%0A%23%20coordenadas%20dentro%20del%20rect%C3%A1ngulo%20envolvente%20del%20l%C3%ADmite%20DMQ%20%28PUGS%202024%29%3B%20los%20puntos%20se%20comprueban%20despu%C3%A9s%20contra%20el%20pol%C3%ADgono.%20Evita%20P131%2B%20desde%20el%20territorio%2C%20que%0A%23%20agota%20el%20tiempo%20de%20WDQS%20%28504%29.%0ASELECT%20%3Fitem%20%3FitemLabel%20%3Fcoord%20%3Flayer%20%28GROUP_CONCAT%28DISTINCT%20%3FtipoLabel%3B%20separator%3D%22%3B%20%22%29%20AS%20%3Ftipos%29%20WHERE%20%7B%0A%20%20%7B%20%3Fitem%20wdt%3AP17%20wd%3AQ736%20.%20%7D%20UNION%20%7B%20VALUES%20%3Farea%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%20%3Farea%20.%20%7D%0A%20%20%3Fitem%20wdt%3AP31%20%3Ftipo%20.%20VALUES%20%3Fraiz%20%7B%20wd%3AQ33506%20wd%3AQ148319%20wd%3AQ588140%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3Fraiz%20.%0A%20%20%3Fitem%20wdt%3AP625%20%3Fcoord%20.%0A%20%20OPTIONAL%20%7B%20VALUES%20%3Farea2%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%2Fwdt%3AP131%2A%20%3Farea2%20.%20BIND%281%20AS%20%3FenTerritorio%29%20%7D%0A%20%20BIND%28geof%3Alatitude%28%3Fcoord%29%20AS%20%3Flat%29%20BIND%28geof%3Alongitude%28%3Fcoord%29%20AS%20%3Flon%29%0A%20%20FILTER%28BOUND%28%3FenTerritorio%29%20%7C%7C%20%28%3Flat%20%3E%20-0.60%20%26%26%20%3Flat%20%3C%200.28%20%26%26%20%3Flon%20%3E%20-78.95%20%26%26%20%3Flon%20%3C%20-78.16%29%29%0A%20%20OPTIONAL%20%7B%20VALUES%20%3FraizSci%20%7B%20wd%3AQ588140%20wd%3AQ148319%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3FraizSci%20.%20BIND%281%20AS%20%3Fsci%29%20%7D%0A%20%20BIND%28IF%28BOUND%28%3Fsci%29%2C%20%22Alcance%20oficial%20%28ciencia%20o%20planetario%29%22%2C%20%22Museo%20gen%C3%A9rico%20%2F%20otra%20clase%22%29%20AS%20%3Flayer%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22es%2Cen%22.%20%3Fitem%20rdfs%3Alabel%20%3FitemLabel%20.%20%3Ftipo%20rdfs%3Alabel%20%3FtipoLabel%20.%20%7D%0A%7D%0AGROUP%20BY%20%3Fitem%20%3FitemLabel%20%3Fcoord%20%3Flayer%0A) · [Tabla compartible WDQS](https://query.wikidata.org/#%23%20Mapa%20Vivo%20%C2%B7%20Zona%209%20%28DMQ%29%20%C2%B7%20tabla%20compartible%20%C2%B7%20verificada%20el%2028-11-2026%0A%23%20Misma%20detecci%C3%B3n%20que%20el%20mapa%2C%20pero%20las%20coordenadas%20son%20OPCIONALES%3A%20la%20tabla%0A%23%20conserva%20las%20instituciones%20sin%20ubicaci%C3%B3n.%20%C2%ABalcanceOficial%C2%BB%20%3D%201%20si%20pertenece%20a%20la%0A%23%20jerarqu%C3%ADa%20de%20museo%20de%20ciencias%20%28Q588140%29%20o%20planetario%20%28Q148319%29.%0ASELECT%20%3Fitem%20%3FitemLabel%20%3FitemDescription%20%28MAX%28%3FesCiencia%29%20AS%20%3FalcanceOficial%29%20%28SAMPLE%28%3Fcoord%29%20AS%20%3Fcoordenadas%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3FtipoLabel%3B%20separator%3D%22%3B%20%22%29%20AS%20%3Ftipos%29%20WHERE%20%7B%0A%20%20%7B%20%3Fitem%20wdt%3AP17%20wd%3AQ736%20.%20%7D%20UNION%20%7B%20VALUES%20%3Farea%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%20%3Farea%20.%20%7D%0A%20%20%3Fitem%20wdt%3AP31%20%3Ftipo%20.%20VALUES%20%3Fraiz%20%7B%20wd%3AQ33506%20wd%3AQ148319%20wd%3AQ588140%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3Fraiz%20.%0A%20%20OPTIONAL%20%7B%20%3Fitem%20wdt%3AP625%20%3Fcoord%20.%20%7D%0A%20%20OPTIONAL%20%7B%20VALUES%20%3Farea2%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%2Fwdt%3AP131%2A%20%3Farea2%20.%20BIND%281%20AS%20%3FenTerritorio%29%20%7D%0A%20%20BIND%28IF%28BOUND%28%3Fcoord%29%2C%20geof%3Alatitude%28%3Fcoord%29%2C%2099%29%20AS%20%3Flat%29%20BIND%28IF%28BOUND%28%3Fcoord%29%2C%20geof%3Alongitude%28%3Fcoord%29%2C%2099%29%20AS%20%3Flon%29%0A%20%20FILTER%28BOUND%28%3FenTerritorio%29%20%7C%7C%20%28%3Flat%20%3E%20-0.60%20%26%26%20%3Flat%20%3C%200.28%20%26%26%20%3Flon%20%3E%20-78.95%20%26%26%20%3Flon%20%3C%20-78.16%29%29%0A%20%20OPTIONAL%20%7B%20VALUES%20%3FraizSci%20%7B%20wd%3AQ588140%20wd%3AQ148319%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3FraizSci%20.%20BIND%281%20AS%20%3Fsci%29%20%7D%0A%20%20BIND%28COALESCE%28%3Fsci%2C%200%29%20AS%20%3FesCiencia%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22es%2Cen%22.%0A%20%20%20%20%3Fitem%20rdfs%3Alabel%20%3FitemLabel%20%3B%20schema%3Adescription%20%3FitemDescription%20.%20%3Ftipo%20rdfs%3Alabel%20%3FtipoLabel%20.%20%7D%0A%7D%0AGROUP%20BY%20%3Fitem%20%3FitemLabel%20%3FitemDescription%0AORDER%20BY%20DESC%28%3FalcanceOficial%29%20%3FitemLabel%0A).
[Todos los enlaces compartibles](entregables/consultas/README.md) ·
[Conteos históricos](entregables/resultados/conteos-y-completitud.csv) ·
[Completitud histórica por ficha](entregables/resultados/completitud-fichas-dmq.csv).

Fecha histórica declarada: 28/11/2026 22:46 Lima, equivalente a 29/11/2026 03:46 UTC.
El último intento de reproducción recibió HTTP 429. En este cierre se validaron los
archivos y los fragmentos de los enlaces; no se ejecutaron nuevas consultas ni se
presentan estos CSV como resultados actuales.

## Funcionalidades

Mapa Leaflet/OpenStreetMap, máscara administrativa del DMQ y tres modos de contexto;
listado y tabla, búsqueda, clustering, marcadores únicos y enlaces compartibles;
filtros temáticos OR/AND, cuatro ramas y 28 disciplinas, PL y MD; fichas ES/EN con
contactos, horarios, tarifas, descripciones, exposiciones, fuentes y estados;
auditoría, comparación y propuestas; contribuciones y revisión local con exportación.

El mantenimiento institucional es un prototipo local de preguntas configuradas,
texto y voz opcional según navegador. No hay un modelo de IA conectado, telefonía real,
grabación ni administración multiusuario segura. Los datos simulados están separados.

## Licencias y atribuciones

Aportaciones originales de los cuatro integrantes: **CC BY 4.0**, atribución
**Mapa Vivo — Eternal Horizon**, según [LICENSE.md](LICENSE.md) y
[consentimiento colectivo](config/publication-policy.json). El permiso incluye textos,
investigación, matrices, propuestas y documentos originales, no obras ajenas.

Wikidata: datos estructurados CC0. OpenStreetMap, Leaflet, fuentes OFL y límite DMQ
mantienen sus condiciones y atribuciones. No se atribuye CC0 al inventario mixto.
El PDF del directorio se enlaza. El mapa incrustado es de Uio95, CC BY 4.0,
con [atribución y comprobación exacta](entregables/ATRIBUCIONES.md). [Avisos de terceros](public/THIRD_PARTY_NOTICES.txt) y
[registro de derechos](docs/publication-rights-review.md).

## Ejecutar y verificar

Node.js 22.x y npm; no se necesitan archivos de Descargas, Python ni credenciales
para compilar la aplicación pública desde los siete JSON revisados:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build:release
npm.cmd run preview -- --port 4188 --strictPort
```

Abrir http://127.0.0.1:4188/?country=zona9 . Solo `dist` es el paquete de producción.
Para pruebas del pipeline en el entorno de investigación existente:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_*.py"
```

`npm.cmd run dev` puede servir investigación privada local. No publicar `dist-review`,
`dist-candidate` ni documentos de investigación no aprobados. Las protecciones de
`build:release` comprueban permisos y hashes; no deben desactivarse.

## Limitaciones y requisitos pendientes

Pendientes de investigación/documentación: revisión de tres
acciones territoriales P131, comprobación actual de consultas WDQS, evidencia de prueba
breve con usuarios y enlace del video. La nota comunitaria ya fue recibida como documento,
pero no se ha enviado. Los documentos se conservan íntegros: sus discrepancias con fases
previas se explican en [la revisión](docs/final-delivery-review.md), sin alterar la aplicación.

El mapa base necesita red. La capa completa de parroquias públicas y persistencia
multiusuario no están terminadas. Los datos históricos no garantizan vigencia actual.

## Video pitch

**Pendiente: Ariel proporcionará el enlace definitivo de YouTube.** No se añade un enlace
ficticio ni se presenta un video como entregado antes de recibirlo.

## Estado de publicación

Base funcional conservada: **935c3b8**, rama **codex/zona9-final-data**. Integración
normal prevista con main, conservando commits y autores, sin reescritura. El usuario autorizó expresamente el merge normal y el push el 29/11/2026.
No se reescribe el historial ni se cambia la configuración de Vercel. La actualización
automática del sitio existente se comprobará después del push; no se presupone su conexión.
