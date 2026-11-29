# Restauración institucional y referencia definitiva

29/11/2026. Sustituye las restricciones generales del perfil mínimo descritas en
el cierre anterior. No hubo push, merge a main, despliegue ni llamadas.

## Fuente principal y permiso

`DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx`, SHA256
`77ba7aacffbc5f13ebc780df7717ffd28075dd7352cda487f33c42efc42b43cd`, es la fuente
principal del inventario. El usuario confirmó su investigación y revisión manual
por el equipo y autorizó conservar literalmente sus descripciones y exposiciones:
«Son originales del equipo y autorizamos CC BY 4.0».
La atribución es **Mapa Vivo — Eternal Horizon**. El permiso está registrado en
`config/publication-policy.json`; no se extiende a documentos institucionales,
fotografías o recursos de terceros. El Word original no se incluye en producción.

Las redacciones alternativas preparadas durante la primera revisión de este bloque
no se adoptaron. Se conservan internamente como trabajo descartado, sin reemplazar
el Word. No se sustituyeron datos del inventario por información encontrada en Internet.

## Comparación campo por campo

Se volvió a leer el documento con el adaptador existente `pipeline.word_final`,
sin modificarlo ni reconstruir la investigación. Se extrajeron **1.474 campos
localizados de 41 instituciones**. La aplicación pública conserva **1.458 valores
no vacíos idénticos** a esa extracción y sus referencias; **16 campos pendientes
o vacíos del Word** no se completaron. **Cero sustituciones o pérdidas injustificadas
detectadas en los valores no vacíos.**

- Auditoría completa: [definitive-word-field-audit.csv](definitive-word-field-audit.csv).
- Diferencias respecto al perfil mínimo: [institutional-field-comparison.csv](institutional-field-comparison.csv).
- Valores originales y públicos para inspección interna:
  `data/research/contact-review/restoration-comparison.json`.
- Captura estructurada íntegra del Word:
  `data/research/contact-review/definitive-word-preview.json`.

La igualdad compara valores del adaptador: las coordenadas son números estructurados,
las celdas combinadas de horarios/tarifas son subfilas, y los títulos/QID se conservan
en sus contratos. Esto no certifica la exactitud externa del Word. No se modifica su
redacción por formatear un teléfono como enlace o por convertir una coordenada a número.

Se contrastaron también los QID conciliados con la extracción actual: **ninguna
diferencia** respecto al contrato final existente. Siguen 16 QID documentados,
4 identidades pendientes y 21 sin ficha propia localizada; no se adoptaron QID nuevos.

## Información recuperada

El perfil mínimo tenía 205 campos (nombres, coordenadas y presentaciones reducidas).
Sus restricciones afectaban a las 41 instituciones. Ahora contiene 1.458 campos
documentales, en sus idiomas originales:

| Campo | Instituciones con valor disponible en algún idioma |
|---|---:|
| Nombres, clasificación, entidad territorial | 41 |
| Fundador y año documentado | 41; incluye versiones contradictorias identificadas |
| Descripción | 40 |
| Exposiciones | 41; puede haber fallback de idioma |
| Dirección | 40 |
| Coordenadas y enlace de ubicación | 41 |
| Horarios y tarifas por subfila | 41 |
| Teléfono institucional documentado | 41 |
| Correo institucional documentado | 39 |
| Página o canal web documentado | 41 |

No se inventaron redes sociales separadas: los enlaces sociales que aparecen como
web en el Word se conservan allí. No se crearon fechas de inauguración ni servicios
ausentes. Los datos bilingües permanecen separados; un campo disponible solo en un
idioma puede mostrarse mediante fallback identificado.

Los 16 campos pendientes/vacíos son: correo ES/EN de EC115 y EC143; descripción
ES/EN de EC131; fundador ES de EC141 y EC170; exposiciones ES de EC129, EC166,
EC168, EC175, EC172, EC170, EC167 y EC173. No son exclusiones de privacidad.
Las direcciones de EC117 no aparecen entre los campos extraídos y no se inventan.

## Contactos, contradicciones y mantenimiento

Antes de la aclaración sobre la autoridad del Word se consultaron una vez 50 páginas
documentadas; 47 respondieron HTTP 200. Esas capturas quedan internas y no reemplazan
el trabajo del equipo. No se continuó la investigación externa tras la aclaración.
La falta de coincidencia en una página no es motivo de retirada de un contacto del Word.

Se restauraron los contactos institucionales con la procedencia del documento y la
confirmación del usuario de su investigación/revisión. No se detectó un contacto que
el Word identifique expresamente como privado. Un contacto de una persona publicado
para función institucional no se clasifica automáticamente como privado por contener
su nombre. Si el equipo identifica un contacto privado concreto, deberá retirarse
individualmente, conservando el registro interno de decisión.

Dos discrepancias siguen visibles sin sustituir los datos:

- EC159 Eduardo Estrella: teléfono, correo y web documentados coinciden con MuNa.
- EC161 Olga Fisch: contactos y web documentados remiten al Banco Central.

Las fechas/fundadores que el adaptador marca como diferencias internas del documento
también se conservan con el estado **Información contradictoria**, sin elegir un
ganador automáticamente. La ficha muestra las versiones disponibles. Los otros
estados son Información documentada, Pendiente de confirmar vigencia e Información
histórica cuando existe esa marca. No se convierte revisión documental en garantía
de vigencia actual ni de verificación individual de cada propiedad de Wikidata.

Los enlaces `tel:` y `mailto:` son acciones voluntarias del visitante. No se pulsaron
durante las pruebas. El asistente puede consultar los canales documentados; tener
teléfono no habilita llamadas automáticas ni vuelve `contactVerified` verdadero.
La telefonía real, grabación y comunicaciones automáticas siguen deshabilitadas.

## Protecciones y validación

El manifiesto tiene nuevos hashes revisados. `build:release` sigue bloqueando cambios
no revisados, originales/secretos, contactos sin procedencia de publicación y ausencia
de la autorización explícita para los textos originales del Word. La regla anterior
que rechazaba todo contacto se reemplazó por revisión de campo y procedencia; no se
deshabilitó la protección.

Se conservan 41 instituciones y todos los contratos, clasificación, mapa, QID,
propuestas y entregables. Se añadieron pruebas para contactos, referencias, conservación
de contradicciones y comparación exacta de cada valor no vacío del Word.
Las pruebas no simulan ni atribuyen al equipo nuevas verificaciones de Wikidata.

Resultados ejecutados sobre esta versión: **70 pruebas TypeScript/Node aprobadas,
46 Python aprobadas y build:release correcto**. La auditoría de producción revisó
39 archivos y 41 instituciones; no detectó originales restringidos ni firmas de
secretos en ese artefacto. El historial anterior sigue fuera del alcance de esa garantía.
La prueba de cobertura descriptiva se adaptó para comprobar las 40 descripciones
bilingües disponibles y respetar la ausencia de descripción de EC131; no se añadió texto ficticio.

La compilación pública se revisó en navegador: ficha MIC en español e inglés, texto
literal, clasificación/QID de tipos documentados, horarios y tarifas, enlaces web,
`tel:` y `mailto:` sin activar comunicaciones. En teléfono 390 × 844 no se observó
desbordamiento horizontal; no hubo errores de consola observados. Capturas:
[descripción ES](screenshots/institutional-restoration/mic-es.jpg),
[contacto ES](screenshots/institutional-restoration/mic-contact-es.jpg),
[contacto EN](screenshots/institutional-restoration/mic-contact-en.jpg) y
[móvil](screenshots/institutional-restoration/mic-contact-mobile.jpg).

## Comandos

Para revisar la aplicación pública:

```powershell
npm.cmd run build:release
npm.cmd run preview -- --port 4188 --strictPort
```

Para preparar una revisión futura del documento, solo en el entorno de investigación:

```powershell
.\.venv\Scripts\python.exe -m pipeline.restore_institutional --word "C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx"
.\.venv\Scripts\python.exe -m pipeline.release_review --record-review
```

El primer comando verifica los hashes de entrada, respalda el paquete aprobado y
prepara una nueva versión sin aprobar. Revisar la comparación y los permisos reales
antes de registrar su revisión. No autoriza publicación. Los respaldos de este bloque
están bajo `.integration-local/institutional-before-*/`; el primero conserva exactamente
el perfil mínimo de entrada. Los documentos y respaldos originales permanecen intactos.
