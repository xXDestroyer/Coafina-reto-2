# Entrega oficial — Mapa Vivo · Eternal Horizon

Los cinco documentos fueron seleccionados por Ariel desde la carpeta «Entregables
Finales Coafina». Se conservan sus nombres y contenidos originales; las copias se
comprueban por SHA256 en [manifest.json](manifest.json). No se seleccionó ningún borrador
alternativo. Publicación remota autorizada expresamente por el usuario el 29/11/2026.

| Selección del usuario | Acceso / estado |
|---|---|
| Directorio Nacional de Museos del Ecuador 2019 | [Fuente oficial externa](https://www.turismo.gob.ec/wp-content/uploads/2019/01/Directorio-Nacional-de-Museos-2019.pdf). No se copia el PDF: no se confirmó permiso de redistribución íntegra; la conexión a su dominio no pudo verificarse en este cierre |
| Mapa_Vivo_Zona_9_Quito (1) | [Excel original](<documentos/Mapa_Vivo_Zona_9_Quito (1).xlsx>). Libro histórico/preliminar: 61 registros DMQ, 44 incluidos y 17 excluidos; no sustituye las 41 instituciones finales de la aplicación |
| MUSEOS_DMQ_TABLAS-INFORMACIÓN (2) | [Word original](<documentos/MUSEOS_DMQ_TABLAS-INFORMACIÓN (2).docx>), sin modificaciones. Mapa de Uio95, CC BY 4.0; [atribución](ATRIBUCIONES.md) |
| Nota a wikiproject | [PDF original](<documentos/Nota a wikiproject.PDF>), cuatro páginas. Preparado para la comunidad; no se ha enviado/publicado en Wikimedia |
| PROPUESTAS_DE_MEJORA | [DOCX original](<documentos/PROPUESTAS_DE_MEJORA.docx>), seis propuestas institucionales y ocho acciones. No equivale a ocho ediciones realizadas; ver observaciones de revisión |

## Consultas y resultados

[Cinco consultas, enlaces compartibles y metodología](consultas/README.md).
[Mapa WDQS](https://query.wikidata.org/#%23defaultView%3AMap%0A%23%20Mapa%20Vivo%20%C2%B7%20Zona%209%20%28DMQ%29%20%C2%B7%20Jokabel%20Rojas%20%C2%B7%20consulta%20verificada%20el%2028-11-2026%0A%23%20Todos%20los%20museos%20y%20planetarios%20de%20Wikidata%20en%20el%20Distrito%20Metropolitano%20de%20Quito%2C%0A%23%20coloreados%20por%20capa%3A%20%C2%ABAlcance%20oficial%C2%BB%20%28museo%20de%20ciencias%20Q588140%20o%20planetario%0A%23%20Q148319%20y%20subclases%29%20o%20%C2%ABMuseo%20gen%C3%A9rico%20%2F%20otra%20clase%C2%BB.%0A%23%20Detecci%C3%B3n%20territorial%20robusta%3A%20P131%20hacia%20Quito%20%28Q2900%29%20o%20DMQ%20%28Q2466472%29%2C%20o%20bien%0A%23%20coordenadas%20dentro%20del%20rect%C3%A1ngulo%20envolvente%20del%20l%C3%ADmite%20DMQ%20%28PUGS%202024%29%3B%20los%20puntos%20se%20comprueban%20despu%C3%A9s%20contra%20el%20pol%C3%ADgono.%20Evita%20P131%2B%20desde%20el%20territorio%2C%20que%0A%23%20agota%20el%20tiempo%20de%20WDQS%20%28504%29.%0ASELECT%20%3Fitem%20%3FitemLabel%20%3Fcoord%20%3Flayer%20%28GROUP_CONCAT%28DISTINCT%20%3FtipoLabel%3B%20separator%3D%22%3B%20%22%29%20AS%20%3Ftipos%29%20WHERE%20%7B%0A%20%20%7B%20%3Fitem%20wdt%3AP17%20wd%3AQ736%20.%20%7D%20UNION%20%7B%20VALUES%20%3Farea%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%20%3Farea%20.%20%7D%0A%20%20%3Fitem%20wdt%3AP31%20%3Ftipo%20.%20VALUES%20%3Fraiz%20%7B%20wd%3AQ33506%20wd%3AQ148319%20wd%3AQ588140%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3Fraiz%20.%0A%20%20%3Fitem%20wdt%3AP625%20%3Fcoord%20.%0A%20%20OPTIONAL%20%7B%20VALUES%20%3Farea2%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%2Fwdt%3AP131%2A%20%3Farea2%20.%20BIND%281%20AS%20%3FenTerritorio%29%20%7D%0A%20%20BIND%28geof%3Alatitude%28%3Fcoord%29%20AS%20%3Flat%29%20BIND%28geof%3Alongitude%28%3Fcoord%29%20AS%20%3Flon%29%0A%20%20FILTER%28BOUND%28%3FenTerritorio%29%20%7C%7C%20%28%3Flat%20%3E%20-0.60%20%26%26%20%3Flat%20%3C%200.28%20%26%26%20%3Flon%20%3E%20-78.95%20%26%26%20%3Flon%20%3C%20-78.16%29%29%0A%20%20OPTIONAL%20%7B%20VALUES%20%3FraizSci%20%7B%20wd%3AQ588140%20wd%3AQ148319%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3FraizSci%20.%20BIND%281%20AS%20%3Fsci%29%20%7D%0A%20%20BIND%28IF%28BOUND%28%3Fsci%29%2C%20%22Alcance%20oficial%20%28ciencia%20o%20planetario%29%22%2C%20%22Museo%20gen%C3%A9rico%20%2F%20otra%20clase%22%29%20AS%20%3Flayer%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22es%2Cen%22.%20%3Fitem%20rdfs%3Alabel%20%3FitemLabel%20.%20%3Ftipo%20rdfs%3Alabel%20%3FtipoLabel%20.%20%7D%0A%7D%0AGROUP%20BY%20%3Fitem%20%3FitemLabel%20%3Fcoord%20%3Flayer%0A) · [Tabla WDQS](https://query.wikidata.org/#%23%20Mapa%20Vivo%20%C2%B7%20Zona%209%20%28DMQ%29%20%C2%B7%20tabla%20compartible%20%C2%B7%20verificada%20el%2028-11-2026%0A%23%20Misma%20detecci%C3%B3n%20que%20el%20mapa%2C%20pero%20las%20coordenadas%20son%20OPCIONALES%3A%20la%20tabla%0A%23%20conserva%20las%20instituciones%20sin%20ubicaci%C3%B3n.%20%C2%ABalcanceOficial%C2%BB%20%3D%201%20si%20pertenece%20a%20la%0A%23%20jerarqu%C3%ADa%20de%20museo%20de%20ciencias%20%28Q588140%29%20o%20planetario%20%28Q148319%29.%0ASELECT%20%3Fitem%20%3FitemLabel%20%3FitemDescription%20%28MAX%28%3FesCiencia%29%20AS%20%3FalcanceOficial%29%20%28SAMPLE%28%3Fcoord%29%20AS%20%3Fcoordenadas%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3FtipoLabel%3B%20separator%3D%22%3B%20%22%29%20AS%20%3Ftipos%29%20WHERE%20%7B%0A%20%20%7B%20%3Fitem%20wdt%3AP17%20wd%3AQ736%20.%20%7D%20UNION%20%7B%20VALUES%20%3Farea%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%20%3Farea%20.%20%7D%0A%20%20%3Fitem%20wdt%3AP31%20%3Ftipo%20.%20VALUES%20%3Fraiz%20%7B%20wd%3AQ33506%20wd%3AQ148319%20wd%3AQ588140%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3Fraiz%20.%0A%20%20OPTIONAL%20%7B%20%3Fitem%20wdt%3AP625%20%3Fcoord%20.%20%7D%0A%20%20OPTIONAL%20%7B%20VALUES%20%3Farea2%20%7B%20wd%3AQ2900%20wd%3AQ2466472%20%7D%20%3Fitem%20wdt%3AP131%2Fwdt%3AP131%2A%20%3Farea2%20.%20BIND%281%20AS%20%3FenTerritorio%29%20%7D%0A%20%20BIND%28IF%28BOUND%28%3Fcoord%29%2C%20geof%3Alatitude%28%3Fcoord%29%2C%2099%29%20AS%20%3Flat%29%20BIND%28IF%28BOUND%28%3Fcoord%29%2C%20geof%3Alongitude%28%3Fcoord%29%2C%2099%29%20AS%20%3Flon%29%0A%20%20FILTER%28BOUND%28%3FenTerritorio%29%20%7C%7C%20%28%3Flat%20%3E%20-0.60%20%26%26%20%3Flat%20%3C%200.28%20%26%26%20%3Flon%20%3E%20-78.95%20%26%26%20%3Flon%20%3C%20-78.16%29%29%0A%20%20OPTIONAL%20%7B%20VALUES%20%3FraizSci%20%7B%20wd%3AQ588140%20wd%3AQ148319%20%7D%20%3Ftipo%20wdt%3AP279%2A%20%3FraizSci%20.%20BIND%281%20AS%20%3Fsci%29%20%7D%0A%20%20BIND%28COALESCE%28%3Fsci%2C%200%29%20AS%20%3FesCiencia%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22es%2Cen%22.%0A%20%20%20%20%3Fitem%20rdfs%3Alabel%20%3FitemLabel%20%3B%20schema%3Adescription%20%3FitemDescription%20.%20%3Ftipo%20rdfs%3Alabel%20%3FtipoLabel%20.%20%7D%0A%7D%0AGROUP%20BY%20%3Fitem%20%3FitemLabel%20%3FitemDescription%0AORDER%20BY%20DESC%28%3FalcanceOficial%29%20%3FitemLabel%0A).

[Conteos y completitud históricos](resultados/conteos-y-completitud.csv) ·
[Completitud por ficha](resultados/completitud-fichas-dmq.csv).
Estos resultados mantienen su fecha declarada: 28/11/2026 22:46 Lima,
29/11/2026 03:46 UTC. No son una ejecución nueva. El último intento de reproducción
recibió HTTP 429 y no se repitió durante este cierre.

## Método, permisos y pendientes

- [Revisión final y requisitos](../docs/final-delivery-review.md).
- [Metodología y diferencias de universos](METODOLOGIA.md).
- [Licencia colectiva CC BY 4.0](../LICENSE.md), atribución Mapa Vivo — Eternal Horizon;
  recursos de terceros mantienen sus condiciones.
- El mapa incrustado se atribuye a Uio95, CC BY 4.0, según Commons. Su PNG coincide
  exactamente con la miniatura oficial. El Word original no se recorta ni se modifica.
- La prueba breve con usuarios no tiene resultados aportados y el video pitch espera
  su enlace de YouTube. No se inventan esos entregables.

Los archivos históricos de `deliverables/` conservan su autoría y contexto. Solo las
cinco consultas existentes y los dos resultados señalados se copian como soporte
técnico solicitado; ningún documento antiguo reemplaza los cinco seleccionados.
