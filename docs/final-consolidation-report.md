> Este informe conserva un estado anterior. Estado de cierre: [informe vigente](project-closing-report.md), [perfil factual y licencias](public-release-rights.md) y [despliegue](deploy-public.md). No se redistribuyen los originales; el perfil nuevo tiene revisión propia.

# Consolidación de contribuciones y preparación pública

29 de noviembre de 2026 · America/Guayaquil. Rama `codex/zona9-final-data`, base
420a98e. No hubo publicación, fusión con main, cambios en Vercel, comentarios
remotos, cierre del PR ni ediciones en Wikidata. Se conservaron los respaldos.

## 1. PR de Jokabel

Se actualizó origin mediante `git fetch origin --prune` y se leyó la API pública
del [PR #1](https://github.com/xXDestroyer/Coafina-reto-2/pull/1).
Permanece abierto, sin fusionar: origen `jokabel/zona9-auditoria` f44ecc2,
destino `feature/zona9-final` 3d56294. Confirma 17 archivos, 1363 adiciones y cero
eliminaciones. `git diff f44ecc2 e911b40 --stat` no devuelve diferencias de árbol:
su contribución ya está integrada mediante e911b40. No se hizo otro cherry-pick.
No aparecieron nuevos commits remotos en esta comprobación.

Los CSV originales dan 61 registros, 26 QID propuestos y 11 diferentes respecto
a qid_libro. Sus estados históricos son 20 «confirmado», 6 «probable» y 35
«sin-ficha»: son conclusiones de esa investigación histórica, no verificación
actual automática ni prueba de inexistencia. La matriz XLSX contiene siete hojas;
se comprobó su estructura sin modificarla. El CSV de completitud tiene 22 fichas,
92 campos presentes en total: promedio 4,181818/7, redondeado a 4,2. Ninguna tiene
los siete campos. Estas cifras no se aplican a las 41 instituciones.

## 2. QID y conciliación

Nueva consulta de solo lectura a wbgetentities, capturada con fecha y hash:
los once QID existen. La tabla completa está en
[qid-consolidation.csv](qid-consolidation.csv): museo, ID interno, QID/estado Word,
QID de Jokabel, entidad y tipos de la API, evidencia, decisión y justificación.
También se consulta en Investigar y Método.

- Ya conservados entre las 41: EC117 Q126546688, EC139 Q2581892,
  EC154 Q18418370, EC160 Q56324110 y EC164 Q131313857.
- No adoptar como museo: EC132 Q62593087 describe una biblioteca;
  EC170 Q116753992 describe el sitio arqueológico de Tulipe. El observatorio,
  palacio y edificio de museo también conservan advertencias sobre su modelado.
- Fuera de las 41: EC147 catedral Q5758380, EC148 iglesia Q3075573,
  EC150 organismo INABIO Q56569631 y EC156 monasterio Q6021392.

**Cero identidades museísticas adicionales resueltas por esta comprobación.**
La existencia de una entidad o su nombre no basta para identificar al museo.
Se mantienen 61 históricos, 41 seleccionados, 20 excluidos, 41 coordenadas,
16 QID conservados documentalmente, 4 identidades pendientes y 21 fichas propias
no localizadas. No se transforma «NO EXISTE» del Word en una afirmación exhaustiva.

## 3. Propuestas: 27 de entrada, 26 únicas

Se reconstruye el conjunto con los mismos módulos que usa la aplicación:
`scripts/consolidate-proposals.ts`. Conserva investigación anterior, propuestas
del libro, aportes de Jokabel y candidatos de coordenadas del Word.

La API devuelve la entidad Q3329663 al solicitar Q26958986. Son la misma clase
canónica «museo médico», no dos clasificaciones incompatibles. La evidencia se
registra en config/entity-redirects.json. Al normalizar únicamente ese identificador
de valor propuesto se unen dos borradores. `merged_ids`, `normalizations`, fuentes,
evidencias, justificaciones y contribuciones conservan su procedencia.
No se cambia el Word ni se concede verificación por esa normalización.

Resultado calculado: **26 propuestas únicas, cero verificadas**:

| Tipo de investigación | Cantidad |
|---|---:|
| Mejora de ficha existente | 17 |
| Creación de entidad | 4 |
| Corrección de identidad como propuesta formal | 0 |
| Caso dudoso | 5 |

Las cuatro identidades institucionales pendientes siguen en conciliación; no se
inventan propuestas formales para llenar la categoría de corrección de identidad.
Permanece una diferencia de formato/valor no resuelto: Q6034022 P131 tiene «Quito»
y Q2900 en borradores separados. No se presupone sin revisión si se pretendía
Quito urbano o el distrito. No quedan dos propuestas de clase médica rivales.

Los diez borradores del PR actual sí tienen URL, a diferencia de la versión
anterior del repositorio independiente. Eso no demuestra su pertinencia,
independencia ni lectura humana. Los tres candidatos P625 del Word siguen sin
URL específica que pruebe el punto. Se leyeron páginas institucionales de EPN,
Observatorio, Ministerio de Salud y Fundación Museos de la Ciudad; no se convirtió
esa lectura técnica en una decisión del equipo. Fuentes consultables:
[EPN](https://www.epn.edu.ec/museo/), [OAQ](https://oaq.epn.edu.ec/),
[Salud](https://www.salud.gob.ec/la-historia-y-evolucion-de-la-medicina-nacional-en-un-solo-museo/),
[MIC](https://fundacionmuseosquito.gob.ec/museo-interactivo-de-ciencia/).

La preselección nueva en Propuestas se guarda localmente y puede exportarse sin
alterar el resto. Una selección no verifica. El entregable final solo se habilita
para 5–10 mejoras distintas, con revisión humana válida, identidad, valor, fuente
y evidencia; no cuenta creaciones ni duplica IDs o propuestas equivalentes.
Un cambio sustantivo de una propuesta invalida su selección guardada mediante
su huella. No hay autenticación multiusuario ni escritura en Wikimedia.

## 4. SPARQL y entregables

Las cinco consultas se conservan sin sobrescribir el trabajo de Jokabel.
Se comprobó que los cinco enlaces WDQS contienen exactamente el texto local
decodificado y apuntan al dominio correcto. Esa comprobación no ejecuta SPARQL.

| Consulta | Finalidad y límites | Estado actual |
|---|---|---|
| dmq-01 | Mapa del inventario, distingue capa oficial y genéricos; requiere coordenadas | Histórica, reproducción pendiente |
| dmq-02 | Tabla de inventario, P625 OPTIONAL y flag oficial; conserva casos sin coordenadas con pertenencia territorial declarada | Histórica, reproducción pendiente |
| dmq-03 | Siete campos por ficha, incluye tres QID explícitos sin territorio/coordenadas | Histórica, reproducción pendiente |
| dmq-04 | Nueve QID candidatos para investigar ausencias de la consulta; incluye entidades relacionadas, no nueve omisiones confirmadas | Nuevo intento: HTTP 429, Retry-After 1000 segundos |
| dmq-05 | Conteos distintos por capa | Captura histórica; intento anterior HTTP 429 |

Tras el 429 se detuvo la tanda. No se lanzaron las otras consultas para rodear
el límite ni se sustituyó el fallo por resultados vacíos. Caché, cooldown, capturas
inmutables y límite de concurrencia existentes se mantienen. No se puede afirmar
que estas consultas resuelvan la indisponibilidad actual de WDQS.

Los rectángulos y P131 remotos hacen preselección, no recorte administrativo
exacto. La app mantiene la máscara y validación real del DMQ. Las consultas de
núcleo oficial del equipo siguen separadas del inventario más amplio del PR.
Las tablas territoriales no pueden descubrir por sí solas fichas sin país,
territorio ni coordenadas; esos casos requieren auditoría por QID.

Estado de criterios oficiales: mapa/tabla locales operativos; enlaces y consultas
disponibles pero reproducción remota actual pendiente; conteos históricos
identificados; meta 5–10 verificadas **pendiente (0)**; casos dudosos disponibles;
nota WikiProject exportable como borrador, no publicada; metodología y atribuciones
documentadas; prueba educativa humana y autorizaciones de publicación pendientes.

## 5. Redistribución y candidato público

[Registro exacto de archivos, campos, fuentes y permisos](redistribution-register.md).
Se preparó un paquete reducido en release/research (ignorado por Git), con siete
archivos, aproximadamente 775 KB. Mantiene las 41 instituciones, coordenadas,
taxonomía, referencias y herramientas. No publica Word/Excel/PDF, hojas o celdas
originales, narraciones importadas, horarios, tarifas, teléfonos ni correos.

Se redactaron introducciones propias ES/EN, identificadas expresamente como
editoriales y distintas de las traducciones de Cynthia. Dos fichas tienen textos
específicos originales basados en páginas institucionales, en
config/public-editorial.json; las otras introducen la ficha sin inventar actividad.
Son alternativas concretas para la revisión, no una autorización otorgada por el agente.
Las fichas privadas completas se conservan en desarrollo.

Se mantuvieron Dancing Script y Press Start 2P con OFL. No se incluyeron Sang Ratu,
Pixel Gamer ni fotografías sin permiso. Se añadió THIRD_PARTY_NOTICES.txt con
licencias de paquetes de mapa y fuentes y atribuciones. CC0 solo se atribuye a los
datos estructurados de Wikidata, no a todo archivo mixto. No se eligió una licencia
global del código propio en nombre del equipo.

El equipo debe aprobar el perfil mínimo o acreditar los textos completos;
confirmar publicación de la selección factual y coordenadas; documentar permisos
de Cynthia/Jokabel y condiciones de sus aportes; revisar privacidad y licencias
de los siete archivos exactos. El manifiesto permanece sin aprobación.

**build:release NO supera la barrera de publicación**: devuelve «La distribución
de los datos no está aprobada». El build habitual también usa esa barrera para
evitar que Vercel publique accidentalmente el archivo anterior de 20 QID.
El código sí supera TypeScript y la compilación optimizada del candidato local.
`build:candidate` produce dist-candidate con PUBLICATION-BLOCKED.txt: no es un
build autorizado para desplegar y no reemplaza a build:release.

## 6. Pruebas y comprobación visual

- Baseline: 62 TypeScript/Node y 38 Python, sin fallos.
- Final: **68 TypeScript/Node y 39 Python**, sin fallos ni omitidas en este equipo.
- Validadores runtime: 41 registros únicos, 41 coordenadas, textos ES/EN y contratos
  del candidato; esquema ampliado para redirecciones y procedencia de uniones.
- Pruebas nuevas: selección sin verificación, conteo único, conflictos, redirección
  médica con evidencia conservada, exclusión de material privado, idempotencia y
  protección de un paquete ya aprobado. Una fixture detectó que el generador no
  creaba el directorio del informe al arrancar vacío; se corrigió y volvió a pasar.
- Los originales no son modificados por la exportación; campos nuevos desconocidos
  del master se excluyen mediante lista blanca.
- Cinco enlaces WDQS comparados contra sus consultas exactas. Reproducción remota
  bloqueada por 429, que no se considera prueba superada.
- Navegador sobre build optimizado candidato: 41 tarjetas, 16 QID documentados,
  26 propuestas, tabla nueva de 11 correspondencias y 5 enlaces de consulta;
  preselección persistente al navegar, exportación JSON descargada y exportación
  oficial deshabilitada con cero verificadas. La selección de prueba se limpió.
- Escritorio 1366×768 y teléfono 390×844, máscara DMQ, panel sin controles retirados,
  ficha EC154 y su texto editorial ES/EN, ancho móvil 390 px, sin marcadores inventados.
- Capturas en docs/screenshots/consolidation (ignoradas por Git).
- No se acredita sesión de voz, prueba humana educativa, revisión completa de
  accesibilidad, build remoto en Vercel ni verificación experta de propuestas.

## 7. Reproducir localmente

Con los insumos privados originales ya importados y la captura API conservada:

```powershell
node --experimental-strip-types scripts/consolidate-proposals.ts
.\.venv\Scripts\python.exe -X utf8 -m pipeline.consolidation
.\.venv\Scripts\python.exe -X utf8 -m pipeline.prepare_public_candidate
npm.cmd test
.\.venv\Scripts\python.exe -X utf8 -m unittest discover -s tests -p "test_*.py"
npm.cmd run build:candidate
npm.cmd run preview:candidate
```

Las fuentes privadas no están en un clon limpio; eso se documenta en vez de
afirmar que cualquiera puede reproducir esta investigación sin ellas. Los tests
de integración con esos insumos se omiten si no existen, no se simulan como pasados.
No se necesitan nuevas dependencias. Tras aprobación real, Vercel consumirá el
paquete estático autorizado, sin Python ni rutas absolutas del equipo.

## 8. Publicación futura, no ejecutada

1. Resolver permisos del registro; revisor y equipo deben revisar el candidato
   y registrar licencia/fundamento, evidencia, fecha, privacidad y hash por archivo.
   No marcar una aprobación ficticia ni publicar dist-review/dist-candidate.
2. Ejecutar `npm.cmd run build:release` y `npm.cmd run preview`; revisar que dist
   contenga las 41 fichas autorizadas, atribuciones y todos los recursos necesarios.
3. Confirmar con Jokabel, en el proyecto Vercel existente, repositorio conectado,
   rama de producción, SHA desplegado, raíz, overrides de build/output y nombres
   de variables (sin pedir secretos). Todavía no se conocen esos valores privados.
4. Solo con autorización para publicar:

   ```powershell
   git status --short
   git add -f release/research
   git commit -m "Prepare authorised public research package"
   git push -u origin codex/zona9-final-data
   ```

   Abrir PR de la rama integrada hacia la rama de producción confirmada. No ejecutar
   push, fusión ni creación remota del PR durante este bloque.
5. Mantener el mismo proyecto/dominio mapa-vivo-sitio.vercel.app. Configuración
   local propuesta: raíz del repositorio, Vite, Node 22, npm ci,
   npm run build:release y dist. Revisar overrides remotos antes de aplicarla.
   No crear otro proyecto ni reconectar repositorios sin permiso de su propietaria.
6. Revisar preview, aprobar la fusión correspondiente y comprobar SHA, Ready,
   dominio original, 41 instituciones, ES/EN y recursos; conservar deployment previo.

**PR #1:** dejar abierto durante esta revisión. No volver a incorporarlo a la rama
integrada. Tras acuerdo y autorización, se puede cerrar reconociendo que su aporte
ya quedó integrado selectivamente como e911b40. No fusionarlo solo para cambiar
su estado: su destino feature está atrasado y se desconoce si dispara despliegues.
La actualización definitiva debe revisarse desde nuestra rama integrada completa.
