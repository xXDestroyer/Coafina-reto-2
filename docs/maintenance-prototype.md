# Asistente de Actualización Institucional

Actualización 28/11/2026: selector de institución real, contexto documental e
histórico, preguntas adaptadas a campos pendientes, modo de turnos de voz mediante
Web Speech con interrupción y texto. Simulación separada bajo demo:ECnnn; sin
grabación ni llamadas. El Word incorporado tras revisión puede alimentar el contexto,
sin convertir una investigación en una ficha verificada. Micrófono/altavoz reales
pendientes de prueba humana. Ver [informe](refinement-implementation-report.md)
y [limitaciones de voz/despliegue](deployment-readiness.md).

## Demostración implementada

Actualizar → Simulación → autorizar continuar y representación simulada → Comenzar →
Cargar ejemplo ficticio → revisar resumen → confirmar → Guardar borrador local.
El ID demo:museo y la etiqueta SIMULADO se conservan al exportar y revisar. La
fuente example.org es solo un ejemplo ficticio, no evidencia sobre un museo.

También se puede responder cada pregunta mediante texto y marcar respuestas no
conocidas como pendientes. La extracción es determinista por campo preguntado,
no inferencia de un LLM. No se inventan coordenadas, tarifas o fuentes. No se
guardan datos sin resumen confirmado ni URL de respaldo.

Demostración de voz: elegir el modo, comenzar y pulsar Escuchar pregunta o Activar
micrófono. El texto es alternativa permanente. [SpeechRecognition tiene disponibilidad
limitada](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition).
El navegador puede usar reconocimiento remoto: no usar datos personales para el
piloto. No se solicita micrófono al abrir la página ni se graba audio.
La ruta escrita se probó; reconocimiento/síntesis audibles no se certifican como
probados en este equipo.

Formulario institucional: seleccionar un ID real del master, confirmar representación
y consentimiento y responder. La declaración queda pendiente y no autentica por sí
sola a una persona como representante del museo. La revisión local exige nombre de
revisor, decisión y justificación. Solo aprobaciones documentadas no simuladas
alimentan una capa adicional de las fichas; los originales nunca se reemplazan.

Las revisiones usan intervalos configurables 3/6/12 meses. Se evita preguntar un
campo recientemente aprobado; no se crean temporizadores para llamar. La opción
de desactivar revisiones se conserva localmente. No hay intentos telefónicos reales.

## Componentes y límites

| Responsabilidad | Implementación |
|---|---|
| Protocolo y preguntas | config/maintenance.json y archivo local protocol.json |
| Planificación | dueFields; fechas de confirmación de la capa local |
| Conversación y voz | ui/maintenance.ts; texto, Web Speech opcional |
| Extracción y validación | domain/maintenance.ts; hechos por campo, JSON validado |
| Comparación | Valor anterior histórico/local frente a valor declarado |
| Propuestas y decisiones | Cola e historial locales, exportación JSON |
| Telefonía | TelephonyAdapter con implementación deshabilitada que siempre rechaza |
| Persistencia y permisos | Navegador local; no backend compartido ni autenticación |

Los campos reportados incluyen institución, valor anterior, valor declarado, fecha,
URL, estado pending-human-review, observación y necesidad de revisión. schema
maintenance.schema.json y validador de runtime impiden mezclar modo simulado/real.
El borrado de datos del navegador puede perder esta cola: exportar antes de cambiar
de equipo. Una aprobación local no escribe Wikidata.

## Evaluación técnica futura

[Twilio Programmable Voice](https://www.twilio.com/docs/voice/tutorials/how-to-make-outbound-phone-calls)
ofrece creación de llamadas salientes por API; necesitaría un backend para secretos,
webhooks y autorización, además de contratación y números participantes. No se
instaló su SDK ni se contrataron servicios. SIP podría desacoplar proveedor, pero
añade operación de pasarela y controles de llamadas. Voz en tiempo real requiere
además transporte de audio, reconocimiento y reglas de interrupción/consentimiento.
El contrato permite reemplazar el adaptador; ninguna opción está conectada.

Antes de activarlo: backend autenticado, control por roles, lista autorizada de
contactos participantes verificados, horarios en America/Guayaquil, exclusión
voluntaria, frecuencia e idempotencia, límites de intentos, registro de errores,
secretos de servidor y auditoría. No basta con cambiar una variable frontend.
.env.example no contiene credenciales y mantiene grabación/telefonía desactivadas.

## Revisión jurídica previa en Ecuador — pendiente

No se certifica cumplimiento normativo. Revisar con responsables competentes la
[LOPDP y normativa aplicable de la SPDP](https://www.spdp.gob.ec/docs/proteccion-de-datos-personales/general/normativa/),
base legitimadora, deber de información, representación de la institución,
retención y eliminación, derechos, encargados/proveedores y transferencias.
La [SPDP explica que el consentimiento no es la única base de tratamiento](https://www.spdp.gob.ec/docs/proteccion-de-datos-personales/general/consentimiento/);
el diseño de consentimiento voluntario del prototipo no sustituye ese análisis.

Si se planteara grabar, evaluar autorización independiente, finalidad, plazo de
conservación y acceso al audio. Verificar además reglas de telecomunicaciones,
identificación de llamadas y condiciones del proveedor para el uso previsto.
Un teléfono publicado o encontrado en un directorio de 2019 no acredita vigencia,
titularidad ni aceptación de participación. No se llamaron instituciones en desarrollo.

Fuentes técnicas y normativas consultadas: 28 de noviembre de 2026.
