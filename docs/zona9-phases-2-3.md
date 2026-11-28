# Fases 2 y 3 — aplicación y mantenimiento

Se reutilizan Leaflet, clustering, fichas, taxonomía de 28 disciplinas, OR/AND,
favoritos, enlaces, revisión de propuestas y participación ciudadana. No se
reemplaza el frontend ni se mezclan datos simulados con investigación.

Inicio DMQ con Explorar/Investigar/Actualizar y la silueta municipal. Las tres
bases nacionales siguen accesibles mediante el selector, identificadas como Archivo.
Vistas separadas: ampliada provisional, núcleo oficial capturado e inventario.
La vista ampliada reúne 44 filas externas y 10 entidades candidatas de Wikidata
sin fusionar identidades; 54 registros de fuente, no 54 museos confirmados.
Inventario: 81 registros (61 externos y 20 QID), 18 con coordenadas y 63 sin ellas.
Un único marcador por QID; las coordenadas de una coincidencia no confirmada no
se transfieren a la fila del directorio. Las 61 filas externas permanecen sin
geocodificación; sus coordenadas candidatas se conservan en el master original.

Auditoría: nueve propiedades sobre 20 QID, con denominador y fecha. Los 61 registros
sin identidad conciliada no se califican como fichas incompletas. Comparador,
distribuciones filtrables, datos históricos, hipótesis y fuentes diferenciados.
Jokabel: 10 filas de matriz y 6 candidatos pertinentes al directorio DMQ;
todo el material nacional anterior permanece archivado. El resto no se descarta
por incorrecto: está fuera del recorte actual o falta evidencia territorial.

Propuestas: 15 acciones combinadas, dos QID distintos entre las acciones que tienen
QID, una acción sin URL. Cero verificadas. Dos borradores sin QID no cuentan como
mejoras de fichas existentes. Diferentes valores para la misma propiedad se
conservan como alternativas para investigar, no se decide por mera coincidencia.
Exportación selectiva JSON/CSV/Markdown y estados adicionales compatibles.

Mantenimiento: máquina de conversación configurable por JSON, consentimiento,
representación institucional, texto, síntesis/recognition bajo acción del usuario,
resumen confirmado, extracción en campos estructurados, revisión y capa local.
Identificadores demo: exclusivamente para simulación; el validador y la capa local
impiden aplicarlos al inventario. Ejemplo claramente ficticio disponible después
del consentimiento. No hay LLM, telefonía ni grabación conectados. El contrato
TelephonyAdapter está implementado con un adaptador que rechaza todas las llamadas.
No se necesita proveedor ni credencial para demostrarlo. Revisiones configurables,
opción de desactivarlas por institución y formularios institucionales separados
de las contribuciones ciudadanas. No hay autenticación ni servidor persistente.

Pruebas de esta fase: 49 TypeScript y 24 Python pasan; build aprobado. Se probó
en navegador la tabla con 63 registros sin coordenadas, búsqueda, comparador,
auditoría, propuestas, consentimiento bloqueante y guardado de un ejemplo SIMULADO.
Viewport móvil real 390×844, sin desbordamiento de la página. Las fotografías y
fuentes privadas no se publican. Microfonía y llamadas reales no se probaron.
La síntesis y el reconocimiento dependen de la disponibilidad del navegador;
la ruta de texto sí se ejecutó de principio a fin.
