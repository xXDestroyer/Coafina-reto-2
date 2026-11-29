> Este informe conserva un estado anterior. Estado de cierre: [informe vigente](project-closing-report.md), [perfil factual y licencias](public-release-rights.md) y [despliegue](deploy-public.md). No se redistribuyen los originales; el perfil nuevo tiene revisión propia.

> Actualización posterior: [consolidación final](final-consolidation-report.md) y [registro de permisos](redistribution-register.md). El build habitual ahora utiliza build:release; el archivo anterior solo se construye con build:archive. No publicar candidatos ni artefactos privados. Este documento conserva el diagnóstico del bloque anterior.

> Estado vigente 29/11/2026: consultar [correcciones y preparación de Vercel](deployment-update-report.md) y [contrato de datos de publicación](../release/README.md). Ahora existen build:review (privado, con 41 fichas) y build:release (bloqueado hasta disponer de datos redistribuibles aprobados). Los párrafos siguientes conservan el diagnóstico anterior; el Word definitivo ya fue importado y probado.

# Preparación pública: sin despliegue realizado

Actualización 29/11/2026: el entorno local ya carga Word definitivo, 41 instituciones,
comparaciones API y borradores de Jokabel. Esos derivados siguen privados y no se
copian a public/dist. La rama integrada contiene también los entregables originales
aportados por Jokabel: no desplegar la raíz del repositorio sin revisar sus derechos;
el artefacto estático previsto es dist, tras autorización. Esta integración no
publica datos ni el PR, ni habilita administración multiusuario.

Mapa Vivo compila como sitio estático Vite. `npm.cmd ci`, `npm.cmd run build`,
`npm.cmd run preview` sirven para instalar, construir y comprobar dist localmente.
El despliegue definitivo y cualquier publicación en GitHub requieren autorización.
Un alojamiento bajo subruta necesita configurar base en Vite antes de compilar.

Actualmente no se necesitan claves ni variables de entorno para explorar capturas.
VITE_* es público: nunca introducir secretos. .env* está excluido de Git.
El navegador consulta teselas OSM y metadatos Commons según uso; conservar atribución,
no precargar masivamente, revisar proveedor si aumenta tráfico. WDQS no se ejecuta
al navegar: una caída no impide consultar las capturas existentes; las fechas no
se presentan como actualización en vivo.

Distribuible: frontend, consultas, snapshots Wikidata CC0, fuentes tipográficas
abiertas OFL y recursos cuyo manifiesto tiene licencia compatible; límite DMQ
CC BY 4.0 con atribución y simplificación documentada. No distribuir ZIP tipográficos
restringidos, Word/Excel/PDF de investigación, extractos externos o parroquias con
licencia pendiente. Auditar contenido de dist antes de publicar.

Los endpoints /research/zona9 funcionan únicamente en Vite DEV y con lista blanca
de archivos. Producción no incluye master61, Word, parroquias ni contactos privados.
Por tanto, los registros externos y módulos de investigación no están disponibles
en un build público hasta preparar un dataset derivado autorizado y revisado.
La máscara DMQ sí tiene fallback público con procedencia y funciona sin backend.

Contribución, revisión y mantenimiento son herramientas locales de navegador y
exportación. No son un sistema seguro de administración multiusuario. No hay
persistencia remota ni autenticación, grabación o telefonía real. Estas funciones
necesitan backend, permisos, retención y consentimiento antes de un uso compartido.

Voz: Web Speech API del navegador, sin contratación ni claves. El reconocimiento
puede enviar audio al proveedor del navegador; depende de conectividad/permisos y
compatibilidad. Se avisa antes de activarlo; no se almacena audio en Mapa Vivo.
La síntesis usa voces instaladas/disponibles, sin garantía de naturalidad. Ver
[documentación técnica de MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API).
Es un diálogo por turnos configurados, no un modelo de IA general ni un agente que
llama a museos. Mantener alternativa textual y revisión del resumen.

Pendientes: prueba humana con micrófono y altavoz reales, revisión completa con
lector de pantalla, localización de todos los paneles secundarios y comprobación del paquete público definitivo. La aplicación respeta movimiento reducido existente y
mantiene foco visible; estas comprobaciones no equivalen a certificación WCAG.

En el navegador automatizado de esta etapa no están disponibles SpeechRecognition ni speechSynthesis. Se comprobó la selección del modo y la alternativa escrita; no se certifica una conversación de audio ejecutada.
