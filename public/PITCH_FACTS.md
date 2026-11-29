> Perfil actualizado: Word definitivo como referencia principal; 1.458 valores no vacíos conservados literalmente, incluidos horarios, tarifas y contactos institucionales. El usuario confirmó autoría del equipo y licencia CC BY 4.0 para descripciones y exposiciones ES/EN. Los datos históricos o contradictorios conservan su estado. Las restricciones generales del perfil mínimo mencionadas en este documento pertenecen a una versión anterior.

# Mapa Vivo — hechos para el pitch

Fecha: 29/11/2026. Texto original CC BY 4.0, atribución: Mapa Vivo — Eternal Horizon.

## Problema y método aplicado

Una clasificación genérica o una coordenada ausente dificulta descubrir espacios
educativos en Wikidata. Mapa Vivo combina un explorador territorial con investigación
documental y candidatos explicables, conservando las diferencias entre fuentes.
El foco actual es el Distrito Metropolitano de Quito, no un censo de América Latina.

Se importaron el inventario histórico y el Word bilingüe, se conservaron identificadores
y procedencias, se contrastaron QID mediante interfaces oficiales y se integraron
las consultas y la investigación de Jokabel. Ninguna diferencia implica por sí sola
un error: la antigüedad de las fuentes y la identidad institucional requieren revisión.

## Cifras que se pueden decir

| Universo | Resultado | Límite de la afirmación |
|---|---:|---|
| Inventario histórico DMQ | 61 registros | No es el censo vigente |
| Selección educativa | 41 instituciones | Incluye categorías complementarias |
| Coordenadas documentadas en la selección | 41 | Procedencia documentada, sin certificación general de exactitud |
| QID conservados documentalmente | 16 | No equivale a todas las identidades verificadas |
| Identidades pendientes | 4 | No adoptar QID ambiguos |
| Sin ficha propia localizada | 21 | No afirmar inexistencia definitiva en Wikidata |
| Candidatos únicos actuales | 29 | 20 mejoras existentes, 4 creaciones, 5 casos dudosos |
| Cohorte anterior preservada | 26 | 17 mejoras, 4 creaciones, 5 casos dudosos; no sumar a los 29 |
| Documento final de propuestas | 6 instituciones / 8 acciones | 7 acciones con respaldo documental y comprobación técnica; una territorial pendiente |
| Selección documental prioritaria | 5 instituciones / 7 acciones | Revisión humana final pendiente |
| Propuestas verificadas por el equipo / ediciones realizadas | 0 / 0 | No presentar candidatos como logros de edición |

Las dos instituciones científicas prioritarias son Gustavo Orcés y Eduardo Estrella:
se propone precisar su tipo y añadir ubicación administrativa. Las otras tres de la
selección documental son Casa del Alabado, Museo de la Ciudad y Casa Sucre, de alcance
complementario. Intiñán necesita confirmar inequívocamente el QID territorial propuesto.
Los valores de Wikidata se consultaron mediante API oficial el 29/11/2026; las evidencias
y valores están en `closing-proposals.csv` y en la página de entregables.

## Demostración posible

- Explorar 41 instituciones; mapa con máscara administrativa del DMQ, tres modos de
  contexto, fichas y tabla. La tabla conserva registros aunque falten coordenadas.
- Clasificación educativa propia: cuatro ramas, 28 disciplinas, PL y MD. Filtros OR/AND,
  selección de rama como pertenencia y una representación por institución.
- Fichas ES/EN, procedencia, QID y estados de conciliación; comparación, auditoría,
  propuestas y exportación local. Las descripciones y exposiciones conservan literalmente el Word ES/EN, con
  investigación y revisión manual del equipo confirmadas por el usuario y permiso CC BY 4.0.
- Entregables: consultas visibles, enlaces oficiales WDQS, candidatos y casos dudosos,
  con fechas y límites de lo que se ha validado.
- Actualizar: preguntas configuradas según información disponible, demostración por
  texto, resumen estructurado y revisión local. Reconocimiento/síntesis de voz son
  opcionales y dependen del navegador; no son una integración telefónica ni un modelo
  de IA conectado. No hubo llamadas, grabaciones ni actualización automática de Wikidata.

## Consultas y límites

Se conservan las cinco consultas DMQ de Jokabel, mapa, tabla y conteos. El último
intento de reproducción recibió HTTP 429: no se volvió a solicitar WDQS en este cierre.
Las capturas históricas mantienen sus fechas. El cero del núcleo científico en una
captura limitada no demuestra ausencia de museos científicos ni es una consulta actual.
No sumar ese universo a las 41 instituciones del inventario educativo.

La capa completa de parroquias sigue pendiente de geometría y licencia adecuadas.
No hay autenticación, servidor de aportes ni telefonía real. La nota comunitaria de
Vicky y la prueba educativa con participantes están pendientes; no inventar resultados.
La compilación pública funciona con capturas locales cuando WDQS no está disponible;
el mapa base sigue necesitando la red del proveedor cartográfico.

## Equipo y atribución

Roles declarados en la configuración y documentación del equipo:

- Ariel: arquitectura, desarrollo e integración; coordinación de la aplicación.
- Cynthia: investigación documental bilingüe y fuentes institucionales; revisión final
  de los candidatos pendiente de decisión documentada.
- Jokabel: SPARQL, conciliación, matrices y propuestas; PR #1 integrado como e911b40,
  con aportes anteriores conservados. No atribuirle automáticamente código heredado.
- Vicky: mantenimiento e inclusión lingüística; nota comunitaria y resultados de prueba
  de usuario pendientes de incorporación.

La implementación se preparó con asistencia de Codex. Estos roles no prueban que se
haya efectuado una verificación, una llamada o una prueba con usuarios.

## Guion sugerido de cuatro minutos

0:00–0:40 problema y foco DMQ. 0:40–1:35 exploración y ficha con fuente.
1:35–2:35 diferencia entre clasificación genérica, candidato y mejora verificada;
mostrar Gustavo Orcés o Eduardo Estrella. 2:35–3:20 mantenimiento simulado, separado
de datos reales. 3:20–4:00 entregables, equipo, límites y siguiente paso: revisión
humana y publicación autorizada. Visión futura: expansión territorial y persistencia
segura; no presentarlas como funcionalidades terminadas.
