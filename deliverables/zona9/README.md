# Zona 9 · Auditoría Wikidata del DMQ — Jokabel Rojas

Entregable de ingeniería de datos, SPARQL y auditoría para Mapa Vivo, Zona 9
(Distrito Metropolitano de Quito, Q2466472; Quito urbano, Q2900).
Consultas ejecutadas en Wikidata Query Service el 28-11-2026 (22:46, hora de Lima).

## Resultados

| Indicador | Valor |
|---|---|
| Alcance oficial en Wikidata (museo de ciencias + planetarios) en el DMQ | **0** |
| Museos u otras clases de museo detectados en el DMQ | 19 (17 con coordenadas) |
| Fichas de museos de Quito invisibles para consultas territoriales (sin P131 ni P625) | 3 |
| Registros del directorio 2019 en el cantón Quito | 61 (44 incluidos por alcance educativo) |
| Registros con QID conciliado | 26 (20 confirmados, 6 probables; 11 QID nuevos) |
| Registros sin ficha en Wikidata | 35 (11 del núcleo científico) |
| Fichas con los 7 campos del marco de completitud | 0 de 22 (promedio 4,2 de 7) |
| Propuestas de mejora | 10 (8 con QID, 2 fichas nuevas) |

## Archivos

| Archivo | Contenido |
|---|---|
| `Matriz_Auditoria_Zona9_DMQ.xlsx` | Resumen, conciliación de los 61 registros, completitud, propuestas, omisiones, consultas y metodología |
| `conciliacion-qid-dmq.csv` | ID ECnnn → QID, estado de identidad, detección por la consulta, P31 actual |
| `completitud-fichas-dmq.csv` | 7 campos por ficha (marco de Beat Estermann) |
| `conteos-y-completitud.csv` | Conteos oficiales y estadísticas |
| `propuestas-zona9.json` / `.csv` | 10 propuestas con el esquema `schemas/proposal.schema.json` (estado `pending-review`) |
| `wdqs-links.json` | Enlaces compartibles de cada consulta (WDQS y vista incrustada) |
| `../../queries/zona9/dmq-0*.rq` | Consultas SPARQL nuevas |

## Consultas

| Archivo | Uso |
|---|---|
| `dmq-01-mapa-museos-por-capa.rq` | Mapa compartible, coloreado por capa (oficial / genérico) |
| `dmq-02-tabla-con-y-sin-coordenadas.rq` | Tabla compartible que conserva los registros sin coordenadas |
| `dmq-03-completitud-estermann.rq` | Completitud de 7 campos por ficha |
| `dmq-04-cientificos-fuera-de-la-consulta.rq` | Instituciones científicas conciliadas que la consulta oficial no ve |
| `dmq-05-conteos-oficiales.rq` | Conteos por capa |

## Metodología

1. **Territorio.** Una ficha entra si tiene P131 hacia Q2900 o Q2466472, o coordenadas dentro
   del rectángulo envolvente del límite oficial del DMQ (PUGS 2024, CC BY 4.0): −0,60…0,28 de
   latitud y −78,95…−78,16 de longitud. Después cada punto se comprueba contra el polígono: los 17
   puntos detectados están dentro del límite.
2. **Rendimiento.** La consulta que parte del territorio y recorre `P131+` dio 502/504 en WDQS.
   Las consultas nuevas parten de los museos de Ecuador y comprueban `P131/P131*` o las
   coordenadas: responden en 5–30 s. Las consultas existentes del equipo se conservan.
3. **Clases.** Inventario: museo (Q33506), planetario (Q148319) y museo de ciencias (Q588140)
   con subclases. Alcance oficial: solo Q588140 y Q148319.
4. **Conciliación.** Búsqueda por etiqueta y por texto completo con `haswbstatement:P17=Q736`.
   Identidad decidida a mano: confirmado, probable (la ficha describe el edificio o la sede) o
   sin ficha. Un nombre igual no basta.
5. **Fuentes.** Directorio Nacional de Museos 2019 (página por registro), Word bilingüe de
   Cynthia (45 fichas), libro `Mapa_Vivo_Zona_9_Quito.xlsx`, y sitios o artículos citados en
   cada propuesta.
6. **Límites.** El directorio es de 2019: falta confirmar vigencia. No se usan como fuente las
   coordenadas de Google Maps. Ninguna edición en Wikidata se ha hecho todavía.
