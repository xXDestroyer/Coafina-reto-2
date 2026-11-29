> Actualización posterior: [consolidación final](final-consolidation-report.md) y [registro de permisos](redistribution-register.md). El build habitual ahora utiliza build:release; el archivo anterior solo se construye con build:archive. No publicar candidatos ni artefactos privados. Este documento conserva el diagnóstico del bloque anterior.

# Correcciones de Explorar y preparación de Vercel

Fecha: 29 de noviembre de 2026, America/Guayaquil. Rama: `codex/zona9-final-data`.
Base de este bloque: f99b090. No se publicó nada, no se fusionó main y no se
modificó ningún proyecto, dominio o ajuste remoto de Vercel.

## Git y colaboración

Se ejecutó `git fetch origin --prune`. No aparecieron nuevos commits remotos.
`origin/main`, `main` y `origin/feature/zona9-final` siguen en 3d56294.
`origin/jokabel/zona9-auditoria` sigue en f44ecc2, autoría de Jokabel Rojas;
su aporte ya está incorporado como e911b40, seguido por ae82b00 y f99b090.
El PR público #1 permanece abierto. No hay nuevos cambios que integrar en este
bloque ni conflictos pendientes con esa rama. Remoto oficial:
https://github.com/xXDestroyer/Coafina-reto-2.git

## Interfaz

- Eliminados checkbox de distancia, etiqueta, estado, evento y función auxiliar
  exclusivos. La función geográfica compartida del dominio se conserva.
- Geolocalización opcional, área visible, Mapa, Tabla y CSV siguen disponibles.
- Eliminado el bloque inferior de procedencia y su CSS. La información está en
  Método / Fuentes y procedencia, documentación y auditoría; las atribuciones de
  Leaflet, OpenStreetMap y Municipio de Quito permanecen visibles en el mapa.
- Filtros contraíbles con teclado, cabecera fija dentro de su desplazamiento.
  Contador sin encogimiento, tipografía y padding mayores, salto de línea y botón
  alineado. Listado independiente ocupa el resto del panel.
- Tarjetas más compactas: las ramas muestran su código junto al icono y color;
  nombres completos y todas las clasificaciones siguen en la ficha.
- Corregido mínimo de las filas Grid: en ventanas bajas la navegación ya no
  impone una altura que corte el explorador. Móvil usa columnas `minmax(0,1fr)`.
- Corregido reencuadre al mostrar un mapa inicializado estando oculto tras cambiar
  idioma en el listado móvil o iniciar en tabla y volver a mapa. No se alteran
  coordenadas ni algoritmos de comparación.
- Sin geometría parroquial redistribuible, el filtro conserva las parroquias
  documentadas del inventario; no las infiere ni inventa polígonos.

## Datos y compilación

Se detectó que el frontend solo cargaba los derivados de investigación en DEV.
Los repositorios ahora admiten recursos relativos `research/` en un build estático,
sin rutas personales ni Python en Vercel. La carga sigue validando los contratos.

Hay tres comandos distintos:

| Comando | Resultado | Publicación |
|---|---|---|
| `npm.cmd run build` | `dist`, frontend y archivo público histórico | No contiene las 41 fichas finales; no usar para esta actualización |
| `npm.cmd run build:review` | `dist-review`, build optimizado con seis derivados locales | Solo revisión local; NO desplegar ni subir a Git |
| `npm.cmd run build:release` | `dist`, requiere paquete de datos con derechos revisados | Se bloquea hasta completar la aprobación por archivo |

Seis derivados de revisión: master histórico 61, investigación Word bilingüe,
integración final, territorios documentados, investigación Ecuador e integración
histórica de Jokabel. Se prueban realmente 41 instituciones seleccionadas, 20
excluidas, 82 fichas lingüísticas, 41 posiciones y 16 QID documentados. Estos 16
no equivalen a identidades revisadas humanamente. Hay 27 borradores, cero
propuestas verificadas. Centro Cultural Metropolitano continúa incluido.

El paquete no incluye Word, Excel, PDF, previsualización de extracción, respuestas
API originales ni geometría parroquial con licencia pendiente. La máscara DMQ
CC BY 4.0 usa el recurso público y su atribución. La investigación Word pesa
9.10 MB sin comprimir (471 KB gzip estimados): conviene reducir metadatos repetidos
en el derivado público, conservando la procedencia en el archivo de investigación.

`vercel.json` propone Vite, `npm ci`, `npm run build:release` y salida `dist`.
Es configuración local preparada, NO una lectura de la configuración privada.
Referencias oficiales consultadas: [Vite en Vercel](https://vercel.com/docs/frameworks/frontend/vite)
y [despliegues desde Git](https://vercel.com/docs/git).
No hay variables de entorno o credenciales necesarias para este frontend.
Las funciones de revisión y mantenimiento siguen siendo locales, sin backend
seguro, telefonía ni persistencia multiusuario.

## Estado observado del despliegue

https://mapa-vivo-sitio.vercel.app/ responde HTTP 200 y sirve Vite.
HTML observado: JS `assets/index-CyaI22Bs.js`, CSS `assets/index-I6WxzMXz.css`.
La página pública muestra el archivo territorial de 20 QID (18 con coordenadas,
2 sin ellas), sin el inventario local 41. No es la nueva versión final.
Estos nombres de recursos NO permiten deducir un SHA de commit.

No existe `.vercel/project.json` ni `vercel.json` previo; no se dispone de CLI
Vercel autenticada ni de acceso confirmado al proyecto privado. La API pública
GitHub devuelve lista vacía de deployments y cero estados del commit 3d56294;
esto NO demuestra ausencia de integración, solo ausencia de esos metadatos públicos.

No comprobados: ID/nombre del proyecto propietario, repositorio conectado, rama
de producción, SHA desplegado, root directory, overrides y variables de entorno.
No se inventan valores a partir del nombre del dominio.

## Información que pedir a Jokabel

1. Acceso de lectura al proyecto Vercel existente, o capturas de Settings → Git
   (repositorio y Production Branch), y Settings → Build and Deployment
   (Root Directory, Framework Preset, install/build/output, versión Node).
2. Deployment de producción asociado al dominio: SHA, rama, repositorio y logs
   de build. No hace falta compartir tokens ni valores secretos.
3. Nombres y ámbitos de variables, si existen, con valores ocultos.
4. Si está conectado a su repositorio independiente, autorización de su
   propietaria para vincular el proyecto existente al repositorio oficial.
   No desconectar ni crear otro proyecto como alternativa automática.
5. Permisos de publicación de textos y derivados de Cynthia/directorios y revisión
   de privacidad de cada archivo destinado al público.

## Procedimiento después de la revisión y autorización

No ejecutar los pasos de publicación antes de la autorización del usuario.

1. Revisar los archivos locales y preparar derivados redistribuibles en
   `release/research/`, según [contrato del paquete](../release/README.md).
   El manifiesto debe identificar revisor, fecha, permiso/licencia, evidencia,
   revisión de privacidad y hash SHA256 por archivo. No copiar los originales.
2. Ejecutar pruebas y build de publicación:

   ```powershell
   npm.cmd ci
   npm.cmd test
   .\.venv\Scripts\python.exe -X utf8 -m unittest discover -s tests -p "test_*.py"
   npm.cmd run build:release
   npm.cmd run preview
   ```

3. Tras aprobar contenido y distribución, incorporar explícitamente los derivados
   revisados (la carpeta está ignorada para evitar subidas accidentales):

   ```powershell
   git add -f release/research
   git commit -m "Prepare reviewed public research dataset"
   git push -u origin codex/zona9-final-data
   ```

4. Abrir un PR de esa rama hacia la rama real de producción confirmada por
   Jokabel, previsiblemente main solo si se confirma; revisar preview del mismo
   proyecto Vercel. Aprobar y fusionar el PR únicamente con autorización.
   Si Vercel está conectado al repositorio independiente, primero acordar con
   la propietaria su vinculación al oficial, conservando proyecto y dominio.
5. Comprobar en el proyecto existente raíz del repositorio, Vite, Node 22
   (entorno probado: 22.17.1), `npm ci`, `npm run build:release`, `dist`.
   Son valores propuestos, no valores remotos observados. Revisar overrides
   en dashboard antes de confiar en vercel.json.
6. La fusión autorizada a la rama de producción puede disparar el despliegue.
   Verificar SHA, estado Ready, dominio original, 41 fichas, ES/EN, coordenadas,
   máscara y atribuciones; conservar el deployment anterior para rollback.

## Pruebas ejecutadas

| Comprobación | Resultado real |
|---|---|
| Baseline | 60 TypeScript y 38 Python, sin fallos |
| Final | 62 TypeScript/Node y 38 Python, sin fallos ni omitidas |
| `tsc --noEmit` | Pasa, incluido en ambos builds |
| `npm.cmd run build` | Pasa, archivo histórico público |
| `npm.cmd run build:review` | Pasa, inventario final probado en navegador con Vite preview |
| `npm.cmd run build:release` | Bloqueo esperado: falta manifiesto de derechos, no se considera build publicable superado |
| Nuevas pruebas de publicación | Rechaza permiso ausente/negado, hash cambiado y dato faltante; acepta fixture sintética revisada, sin otorgar permisos a datos reales |
| Interfaces | 1920×1080, 1366×768, 1280×600 y móvil 390×844 |
| Filtros | Abiertos/cerrados, Enter, planetario 1, búsqueda EC154 1, búsqueda inexistente 0, limpiar 41 |
| Área visible | Marcar/desmarcar mantiene control y actualiza resultados |
| Contador | ES/EN dinámico, altura suficiente, sin bloque inferior ni distancia |
| Ficha ES/EN | Centro Cultural Metropolitano / Metropolitan Cultural Centre |
| Tabla | 41 filas en selección, contratos conservan casos sin coordenadas en otros universos |
| Auditoría / propuestas / mantenimiento | Se abren; 27 tarjetas de propuestas y selector de 41 instituciones |
| Ventana baja | Borde inferior de listado coincide con viewport 600 tras finalizar transición |
| Móvil | Ancho de panel 390, listado contraído 396 px; mapa recupera encuadre tras idioma |
| Consola de página local | Sin errores en lectura de las últimas entradas |
| `git diff --check` | Pasa |

No se acredita una sesión de voz, llamadas, prueba humana educativa, revisión
completa con lector de pantalla, WDQS remoto actual ni build ejecutado en Vercel.
No se añadieron dependencias. Capturas locales (ignoradas por contener investigación):
`docs/screenshots/deployment-ui/desktop-1920.jpg`, `desktop-1366.jpg`,
`desktop-1366-collapsed.jpg`, `short-collapsed.jpg`, `mobile-list-en.jpg`,
`mobile-map.jpg`, `mobile-map-en.jpg`.

## Ejecutar revisión local

```powershell
cd "C:\Users\Ariel Ramos\Desktop\Coafina reto 2"
npm.cmd run build:review
npm.cmd run preview:review
```

Abrir el puerto que indique Vite. Para desarrollo completo, con recursos privados
locales y capa parroquial, `npm.cmd run dev`. Ninguno publica cambios.
