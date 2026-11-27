import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './styles.css';
import countriesConfig from '../config/countries.json';
import scopeConfig from '../config/scope.json';
import type { Country, Institution, LoadResult } from './domain/types';
import { csvValue, filterRecords, isGeneric, isScientific, missingFields, nameOf, safeWebUrl } from './domain/catalog';
import { loadCountry } from './repositories/wikidata';

const countries: Country[] = countriesConfig;
const app = document.querySelector<HTMLDivElement>('#app')!;
const esc = (s: unknown): string => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const icons: Record<string, string> = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a20 20 0 0 1 0 18 20 20 0 0 1 0-18Z"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  audit: '<path d="M9 4H5v17h14V4h-4M9 3h6v4H9zM8 12h8m-8 4h5"/>',
  proposals: '<path d="M8 15a7 7 0 1 1 8 0l-1 2H9l-1-2Zm1 5h6m-5 3h4"/>',
  community: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 5a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5"/>',
  book: '<path d="M12 5C9 3 5 3 2 4v16c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v16"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
};
const icon = (name: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.globe}</svg>`;
const date = (value: string) => new Date(value).toLocaleString('es-EC', {dateStyle:'medium', timeStyle:'short', timeZone:'America/Guayaquil'});
const statusLabel = (result?: LoadResult): string => result?.dataset ? `${result.dataset.counts.scientific} en el alcance científico` : result ? 'Captura no disponible' : 'Comprobando captura…';
let allLoads: Record<string, LoadResult> = {};
let activeCountry: Country | undefined;
let activeLoad: LoadResult | undefined;
let map: L.Map | undefined;
let markers: L.LayerGroup | undefined;
let selected: string | null = null;
let detailTrigger: HTMLElement | null = null;
let section = 'explore';
let tableView = false;
let mobileView = 'map';
let sequence = 0;
let filters = { search: '', scope: 'science', type: '', info: '' };

function brand() { return `<span class="brand-symbol">${icon('globe')}</span><span>mapa<span class="brand-light">vivo</span></span>`; }
function destroyMap() { map?.remove(); map = undefined; markers = undefined; }
function updateURL() {
  const p = new URLSearchParams();
  if (activeCountry) p.set('country', activeCountry.code);
  if (section !== 'explore') p.set('section', section);
  if (tableView) p.set('view', 'table');
  for (const [key, value] of Object.entries(filters)) if (value && !(key === 'scope' && value === 'science')) p.set(key, value);
  if (selected) p.set('qid', selected);
  history.replaceState(null, '', `${location.pathname}${p.size ? '?' + p : ''}`);
}

function home() {
  sequence++;
  destroyMap(); activeCountry = undefined; selected = null;
  history.replaceState(null, '', location.pathname);
  app.innerHTML = `<div class="home">
    <header class="home-header"><a class="brand" href="./" aria-label="Mapa Vivo, inicio">${brand()}</a><span class="open-label">CONOCIMIENTO ABIERTO · LATINOAMÉRICA</span><a href="#method" id="about-link">Acerca del proyecto</a></header>
    <main id="main" class="home-main">
      <section class="home-intro"><div class="eyebrow"><span class="small-orbit"></span> UNA REGIÓN, MUCHAS FORMAS DE DESCUBRIR</div><h1>La ciencia tiene<br>un lugar.<br><em>Encuéntralo.</em></h1><p>Explora museos científicos y planetarios de Latinoamérica. Descubre sus historias y ayúdanos a mejorar el conocimiento abierto.</p><div class="intro-credit">${icon('globe')} Datos de Wikidata <span>·</span> Un proyecto para CoAfina</div>
      <div class="orbital-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="planet-grid">${icon('globe')}</div><span class="satellite">✦</span></div></section>
      <section class="country-selection" aria-labelledby="choose-country"><div class="eyebrow">ELIGE DÓNDE EXPLORAR</div><h2 id="choose-country">Tu próximo descubrimiento</h2><p class="muted">Comienza por un país. Cada dato es un punto de partida.</p><div class="country-cards">${countries.map(c => `<button class="country-card" data-country="${c.code}"><span class="country-art art-${c.code}" aria-hidden="true"><span class="country-code">${esc(c.code.toUpperCase())}</span>${icon('pin')}</span><span class="country-card-body"><strong>${esc(c.name)}</strong><span class="country-stats" id="stats-${c.code}">${statusLabel(allLoads[c.code])}</span><span class="country-facts">Directorio externo: ${c.externalDirectory === 'available-unreviewed' ? 'disponible, sin importar' : 'pendiente'}<br>Auditoría verificada: ${c.verifiedAudit ? 'disponible' : 'pendiente'}</span></span><span class="country-action">Explorar</span></button>`).join('')}</div><p class="source-note">${icon('audit')} Las capturas conservan sus fechas y fuentes. Una ausencia de datos no equivale a una ausencia de instituciones.</p></section>
    </main><footer class="home-footer"><span>Ciencia, educación y patrimonio para todas las personas.</span><span>Prototipo de investigación · Sin ediciones automáticas en Wikidata</span></footer></div>`;
  document.querySelectorAll<HTMLButtonElement>('[data-country]').forEach(b => b.onclick = () => { filters = {search:'',scope:'science',type:'',info:''}; tableView = false; section = 'explore'; void openCountry(b.dataset.country!); });
  document.querySelector('#about-link')!.addEventListener('click', e => {e.preventDefault(); section = 'method'; void openCountry('ec');});
}

async function openCountry(code: string) {
  const country = countries.find(c => c.code === code);
  if (!country) { home(); return; }
  const token = ++sequence;
  destroyMap(); activeCountry = country; activeLoad = undefined;
  app.innerHTML = `<main id="main" class="loading"><div class="brand">${brand()}</div><h1>Cargando ${esc(country.name)}</h1><p>Abriendo la captura de Wikidata…</p></main>`;
  const load = allLoads[code] || await loadCountry(country);
  if (sequence !== token) return;
  allLoads[code] = load; activeLoad = load;
  renderShell();
}

const sections = [
  ['explore','map','Explorar'], ['audit','audit','Auditoría'], ['proposals','proposals','Propuestas de mejora'], ['community','community','Participación ciudadana'], ['method','book','Metodología y entregables'],
];
function renderShell() {
  destroyMap();
  const c = activeCountry!;
  app.innerHTML = `<div class="workspace"><header class="app-header"><button class="brand brand-button" id="home" aria-label="Volver a selección de país">${brand()}</button><span class="header-divider"></span><span class="header-caption">Explorador de ciencia y conocimiento abierto</span><label class="country-switch">${icon('globe')}<span class="sr-only">Seleccionar país</span><select id="country-switch">${countries.map(x => `<option value="${x.code}" ${x.code === c.code ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label><span class="prototype-label">PROTOTIPO</span></header>
      <nav class="rail" aria-label="Secciones">${sections.map(([id, symbol, label]) => `<button data-section="${id}" class="rail-button ${section === id ? 'active' : ''}" aria-label="${label}" title="${label}" ${section === id ? 'aria-current="page"' : ''}>${icon(symbol)}<span>${id === 'proposals' ? 'Propuestas' : id === 'community' ? 'Participar' : id === 'method' ? 'Método' : label}</span></button>`).join('')}<span class="rail-bottom">CC0<br>Wikidata</span></nav><main id="main" class="workspace-main"></main></div>`;
  document.querySelector<HTMLButtonElement>('#home')!.onclick = home;
  document.querySelector<HTMLSelectElement>('#country-switch')!.onchange = e => {selected = null; filters = {search:'',scope:'science',type:'',info:''}; void openCountry((e.target as HTMLSelectElement).value);};
  document.querySelectorAll<HTMLButtonElement>('[data-section]').forEach(b => b.onclick = () => { section = b.dataset.section!; renderShell(); });
  if (section === 'explore') renderExplorer(); else renderSection();
  updateURL();
}

function snapshotNotice() {
  const load = activeLoad!;
  if (!load.dataset) return `<div role="alert" class="notice error"><strong>Captura de Wikidata no disponible</strong><p>${esc(load.status?.error || load.error || 'La extracción todavía no se ha realizado.')}</p><p>No se puede inferir cuántas instituciones existen. Ejecuta el proceso de extracción documentado y recarga la página.</p></div>`;
  if (load.status?.status === 'error') return `<div role="alert" class="notice warning"><strong>La última actualización falló.</strong> Se conserva la captura válida del ${esc(date(load.dataset.generated_at))}.</div>`;
  return '';
}

function renderExplorer() {
  const d = activeLoad!.dataset;
  const types = new Map<string,string>();
  d?.records.forEach(r => r.types.forEach(t => types.set(t.qid, t.label)));
  document.querySelector('#main')!.innerHTML = `<div class="explorer">
    <aside class="results-panel" aria-label="Búsqueda e instituciones"><div class="panel-heading"><div class="eyebrow">EXPLORAR ${esc(activeCountry!.name.toUpperCase())}</div><h1>Espacios para descubrir</h1><p class="muted">Museos, ciencia y nuevas perspectivas.</p></div>
    <label class="search-box">${icon('search')}<span class="sr-only">Buscar por nombre o QID</span><input id="search" type="search" placeholder="Busca una institución o QID" value="${esc(filters.search)}" autocomplete="off"></label>
    <div class="filters"><label>Alcance<select id="scope"><option value="science">Ciencias y planetarios</option><option value="all">Todo el inventario de museos</option><option value="research">Otros museos para investigar</option></select></label><label>Clasificación<select id="type"><option value="">Todas las clasificaciones</option>${[...types.entries()].sort((a,b) => a[1].localeCompare(b[1],'es')).map(([id,label]) => `<option value="${id}">${esc(label)}</option>`).join('')}</select></label><label>Disponibilidad de información<select id="info"><option value="">Todos los registros</option><option value="no-coordinates">Sin coordenadas</option><option value="no-description">Sin descripción en español</option><option value="no-address">Sin dirección</option><option value="no-country">Sin país declarado</option><option value="generic">Clasificación genérica, por revisar</option></select></label></div>
    <div class="results-heading"><span id="result-count" role="status" aria-live="polite"></span><button id="reset" class="text-button">Limpiar filtros</button></div><div id="results-list" class="results-list"></div>
    <div class="data-credit">${icon('globe')}<span>${d ? `Wikidata · CC0<br>Captura: ${esc(date(d.generated_at))} (Quito)` : 'Sin captura válida disponible'}</span></div></aside>
    <section class="explorer-canvas" aria-label="Mapa y tabla de instituciones"><div class="canvas-toolbar"><div class="view-switch" role="group" aria-label="Vista de resultados"><button id="map-view" class="${!tableView ? 'selected' : ''}">${icon('map')} Mapa</button><button id="table-view" class="${tableView ? 'selected' : ''}">${icon('table')} Tabla</button></div><button class="secondary-button" id="export">Descargar CSV</button></div>
    <div class="snapshot-notice">${snapshotNotice()}</div><div id="map" class="map-container" ${tableView ? 'hidden' : ''} aria-label="Mapa interactivo de ${esc(activeCountry!.name)}"></div><div id="table-container" class="table-container" ${!tableView ? 'hidden' : ''}></div><div id="map-summary" class="map-summary"></div><div id="detail" class="detail-panel" hidden></div><div id="tile-error" class="tile-error" role="status" hidden>La cartografía no está respondiendo. Puedes consultar la tabla y las fichas.</div>
    </section><button id="mobile-toggle" class="mobile-toggle">Ver listado</button></div>`;
  document.querySelector<HTMLInputElement>('#search')!.oninput = e => {filters.search = (e.target as HTMLInputElement).value; updateResults();};
  for (const key of ['scope','type','info'] as const) {
    const el = document.querySelector<HTMLSelectElement>(`#${key}`)!;
    el.value = filters[key];
    el.onchange = () => { filters[key] = el.value; if (key === 'scope') {filters.type = ''; document.querySelector<HTMLSelectElement>('#type')!.value = '';} updateResults(); };
  }
  document.querySelector<HTMLButtonElement>('#reset')!.onclick = () => {filters = {search:'',scope:'science',type:'',info:''}; selected = null; renderShell();};
  document.querySelector<HTMLButtonElement>('#map-view')!.onclick = () => setView(false);
  document.querySelector<HTMLButtonElement>('#table-view')!.onclick = () => setView(true);
  document.querySelector<HTMLButtonElement>('#export')!.onclick = exportCSV;
  document.querySelector<HTMLButtonElement>('#mobile-toggle')!.onclick = () => {
    mobileView = mobileView === 'map' ? 'list' : 'map';
    document.querySelector('.explorer')!.classList.toggle('show-list', mobileView === 'list');
    document.querySelector('#mobile-toggle')!.textContent = mobileView === 'list' ? 'Ver mapa / tabla' : 'Ver listado';
    map?.invalidateSize();
  };
  if (mobileView === 'list') { document.querySelector('.explorer')!.classList.add('show-list'); document.querySelector('#mobile-toggle')!.textContent = 'Ver mapa / tabla'; }
  initMap(); updateResults(true);
  if (selected && d?.records.some(r => r.qid === selected)) openDetail(selected, false);
}

function initMap() {
  const country = activeCountry!;
  map = L.map('map', {zoomControl:false}).setView(country.center as [number,number], country.zoom);
  L.control.zoom({position:'bottomright'}).addTo(map);
  L.control.scale({imperial:false,position:'bottomleft'}).addTo(map);
  L.tileLayer(scopeConfig.tileUrl, {attribution:scopeConfig.tileAttribution, maxZoom:19}).on('tileerror', () => {
    const node = document.querySelector<HTMLElement>('#tile-error'); if (node) node.hidden = false;
  }).addTo(map);
  markers = L.layerGroup().addTo(map);
}

function setView(table: boolean) {
  tableView = table;
  document.querySelector<HTMLElement>('#map')!.hidden = table;
  document.querySelector<HTMLElement>('#table-container')!.hidden = !table;
  document.querySelector('#map-view')!.classList.toggle('selected', !table);
  document.querySelector('#table-view')!.classList.toggle('selected', table);
  if (!table) requestAnimationFrame(() => map?.invalidateSize());
  updateURL();
}

function filtered() { return filterRecords(activeLoad?.dataset?.records || [], filters); }
function updateResults(fit = false) {
  const records = filtered();
  const data = activeLoad?.dataset;
  const count = document.querySelector('#result-count')!;
  count.textContent = data ? `${records.length} ${records.length === 1 ? 'institución' : 'instituciones'}` : 'Datos no disponibles';
  document.querySelector('#results-list')!.innerHTML = records.length ? records.map(r => `<button class="institution-card ${selected === r.qid ? 'active' : ''}" data-qid="${r.qid}"><span class="institution-icon ${!isScientific(r) ? 'research' : ''}">${icon(isScientific(r) ? 'proposals' : 'book')}</span><span class="institution-card-content"><strong>${esc(nameOf(r))}</strong><span class="institution-type">${esc(r.types.map(t => t.label).join(' · '))}</span><span class="institution-location">${esc(r.territories.map(t => t.label).join(' · ') || 'Entidad territorial no indicada')}</span><span class="record-status ${r.coordinates.length ? 'located' : 'missing'}">${r.coordinates.length ? 'Con ubicación' : 'Sin coordenadas · visible en tabla'}</span></span></button>`).join('') : `<div class="empty-state">${icon('search')}<h2>${data ? 'Sin resultados para estos filtros' : 'Aún no hay una captura disponible'}</h2><p>${data ? 'Prueba con otro nombre o amplía el alcance. Los registros sin coordenadas permanecen en el listado.' : 'Consulta el aviso de extracción. Esto no significa que no existan instituciones.'}</p></div>`;
  document.querySelector('#table-container')!.innerHTML = `<div class="table-intro"><h2>El inventario, sin puntos ciegos</h2><p>Esta tabla conserva también las instituciones sin coordenadas. Los tipos científicos se distinguen del inventario de investigación.</p></div><table><caption class="sr-only">Instituciones filtradas de ${esc(activeCountry!.name)}</caption><thead><tr><th scope="col">Institución</th><th scope="col">Clasificación</th><th scope="col">Ubicación</th><th scope="col">Coordenadas</th><th scope="col">Wikidata</th></tr></thead><tbody>${records.map(r => `<tr><td><button class="table-name" data-qid="${r.qid}">${esc(nameOf(r))}</button><span class="table-subtitle">${isScientific(r) ? 'Alcance científico' : 'Para investigar'}</span></td><td>${esc(r.types.map(t => t.label).join('; '))}</td><td>${esc(r.territories.map(t => t.label).join('; ') || 'No indicada')}</td><td>${r.coordinates.length ? r.coordinates.map(c => `${c.latitude.toFixed(5)}, ${c.longitude.toFixed(5)}`).join('<br>') : '<span class="record-status missing">Sin coordenadas</span>'}</td><td><a href="https://www.wikidata.org/wiki/${r.qid}" target="_blank" rel="noopener noreferrer">${r.qid}</a></td></tr>`).join('')}</tbody></table>${!records.length ? '<p class="table-empty">No hay filas disponibles para la selección actual.</p>' : ''}`;
  document.querySelectorAll<HTMLButtonElement>('[data-qid]').forEach(b => b.onclick = () => openDetail(b.dataset.qid!));
  markers?.clearLayers();
  const points: L.LatLngExpression[] = [];
  for (const record of records) for (const coord of record.coordinates) {
    const point: L.LatLngExpression = [coord.latitude, coord.longitude]; points.push(point);
    const marker = L.marker(point, {title:nameOf(record), alt:nameOf(record), keyboard:true, icon:L.divIcon({className:`museum-marker ${isScientific(record) ? 'scientific' : 'research-marker'}`, html:`<span>${icon(isScientific(record) ? 'proposals' : 'book')}</span>`, iconSize:[36,42],iconAnchor:[18,40]})})
      .on('click', () => openDetail(record.qid)).bindTooltip(esc(nameOf(record)),{direction:'top',offset:[0,-35]}).addTo(markers!);
    marker.getElement()?.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); event.stopPropagation(); openDetail(record.qid);
      }
    });
  }
  if (fit && points.length && !tableView) map?.fitBounds(L.latLngBounds(points), {padding:[45,45],maxZoom:11});
  const withCoords = records.filter(r => r.coordinates.length).length;
  document.querySelector('#map-summary')!.innerHTML = `${icon('pin')}<span>${data ? `<strong>${withCoords}</strong> con ubicación <span class="summary-divider">/</span> <strong>${records.length - withCoords}</strong> sin coordenadas` : 'Sin captura válida'}<small>Los datos faltantes son oportunidades para investigar.</small></span>`;
  if (selected && !records.some(r => r.qid === selected)) { selected = null; document.querySelector<HTMLElement>('#detail')!.hidden = true; }
  updateURL();
}

function openDetail(qid: string, focus = true) {
  const r = activeLoad!.dataset?.records.find(x => x.qid === qid);
  if (!r) return;
  if (focus) detailTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  selected = qid;
  const node = document.querySelector<HTMLElement>('#detail')!;
  node.hidden = false;
  const absent = missingFields(r);
  node.innerHTML = `<button class="close-detail" id="close-detail" aria-label="Cerrar ficha">${icon('close')}</button><div class="detail-banner">${icon('proposals')}<span>CONOCIMIENTO ABIERTO</span></div><div class="detail-content"><span class="eyebrow">${isScientific(r) ? 'ALCANCE CIENTÍFICO' : 'INVENTARIO PARA INVESTIGACIÓN'}</span><h2 id="detail-title" tabindex="-1">${esc(nameOf(r))}</h2><p class="detail-description">${esc(r.descriptions.es || r.descriptions.en || 'Sin descripción disponible en español o inglés.')}</p><div class="tags">${r.types.map(t => `<a class="tag" href="https://www.wikidata.org/wiki/${t.qid}" target="_blank" rel="noopener noreferrer">${esc(t.label)}</a>`).join('')}</div><dl class="detail-facts"><dt>País declarado</dt><dd>${esc(r.countries.map(t => t.label).join('; ') || 'Sin declaración en Wikidata')}</dd><dt>Entidad territorial</dt><dd>${esc(r.territories.map(t => t.label).join('; ') || 'No disponible')}</dd><dt>Dirección</dt><dd>${esc(r.addresses.map(a => a.text).join('; ') || 'No disponible')}</dd><dt>Coordenadas</dt><dd>${r.coordinates.length ? r.coordinates.map(c => `${c.latitude.toFixed(6)}, ${c.longitude.toFixed(6)}`).join('<br>') : 'No disponibles. Esta institución permanece en la tabla.'}</dd><dt>Nombre en inglés</dt><dd>${esc(r.labels.en || 'No disponible')}</dd></dl><div class="detail-links">${r.websites.filter(safeWebUrl).map(w => `<a class="secondary-button" href="${esc(safeWebUrl(w))}" target="_blank" rel="noopener noreferrer">Sitio web institucional</a>`).join('')}<a class="primary-button" href="https://www.wikidata.org/wiki/${r.qid}" target="_blank" rel="noopener noreferrer">Consultar ${r.qid} en Wikidata</a></div>${absent.length || isGeneric(r) ? `<div class="notice"><strong>Información para investigar</strong><p>${absent.length ? `No disponible en esta captura: ${esc(absent.join(', '))}.` : ''} ${isGeneric(r) ? 'Clasificación genérica: revisar temática con fuentes independientes.' : ''}</p><p>Señales automáticas de completitud; no son correcciones verificadas.</p></div>` : ''}<p class="source-note">Origen: Wikidata · CC0<br>Revisión ${r.revision_id ?? 'no disponible'} · Captura ${esc(date(activeLoad!.dataset!.generated_at))}<br>${r.country_membership === 'territorial-query' ? 'Incluida por relación territorial; no se ha añadido un país al registro original.' : 'País presente en las declaraciones de la institución.'}</p></div>`;
  document.querySelector<HTMLButtonElement>('#close-detail')!.onclick = closeDetail;
  if (r.coordinates.length && !tableView) map?.setView([r.coordinates[0].latitude,r.coordinates[0].longitude], Math.max(map.getZoom(),11));
  document.querySelectorAll<HTMLElement>('.institution-card').forEach(b => b.classList.toggle('active', b.dataset.qid === qid));
  if (focus) document.querySelector<HTMLElement>('#detail-title')!.focus();
  updateURL();
}
function closeDetail() {
  selected = null;
  document.querySelector<HTMLElement>('#detail')!.hidden = true;
  document.querySelectorAll('.institution-card.active').forEach(n => n.classList.remove('active'));
  if (detailTrigger?.isConnected && detailTrigger.offsetParent !== null) detailTrigger.focus();
  else document.querySelector<HTMLInputElement>('#search')?.focus();
  detailTrigger = null; updateURL();
}
document.addEventListener('keydown', e => {if(e.key === 'Escape' && selected && section === 'explore') closeDetail();});

function exportCSV() {
  const rows: unknown[][] = [['QID','Nombre es','Nombre en','Descripción es','Descripción en','Tipos QID','Tipos','País','Territorio','Dirección','Coordenadas lat,lon','Alcance científico','Fecha de captura']];
  filtered().forEach(r => rows.push([r.qid,r.labels.es,r.labels.en,r.descriptions.es,r.descriptions.en,r.types.map(t=>t.qid).join('; '),r.types.map(t=>t.label).join('; '),r.countries.map(c=>c.label).join('; '),r.territories.map(t=>t.label).join('; '),r.addresses.map(a=>a.text).join('; '),r.coordinates.map(c=>`${c.latitude},${c.longitude}`).join('; '),isScientific(r)?'sí':'por investigar',activeLoad!.dataset!.generated_at]));
  const url = URL.createObjectURL(new Blob(['\uFEFF'+rows.map(row=>row.map(csvValue).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const a = document.createElement('a'); a.href=url; a.download=`mapa-vivo-${activeCountry!.code}.csv`; a.click(); setTimeout(()=>URL.revokeObjectURL(url),5000);
}

function renderSection() {
  const d = activeLoad?.dataset;
  const dataBase = import.meta.env.BASE_URL;
  const pending = `<span class="tag pending">Pendiente de implementación</span>`;
  const intro = (label: string, title: string, text: string) => `<div class="eyebrow">${label}</div><h1>${title}</h1><p class="section-lead">${text}</p>`;
  let content = '';
  if (section === 'audit') content = `${intro('CALIDAD DE DATOS','Cada ausencia abre una pregunta','Diagnóstico automático de completitud de la captura. La comparación con directorios externos y la verificación humana están pendientes.')}${snapshotNotice()}<div class="availability"><span>Wikidata: ${d ? 'captura disponible' : 'no disponible'}</span><span>Directorio externo: ${activeCountry!.code === 'ec' ? 'disponible, sin importar' : 'pendiente'}</span><span>Auditoría verificada: pendiente</span></div>${d ? `<div class="metric-grid">${[['Instituciones del inventario', d.counts.total],['En el alcance científico',d.counts.scientific],['Sin coordenadas',d.counts.without_coordinates],['Genéricas fuera del alcance',d.counts.generic_candidates]].map(([label,value])=>`<article class="metric"><strong>${value}</strong><span>${label}</span></article>`).join('')}</div><h2>Disponibilidad en el inventario completo</h2><div class="audit-bars">${[['Sin dirección',d.records.filter(r=>!r.addresses.length).length],['Sin descripción en español',d.records.filter(r=>!r.descriptions.es).length],['Sin etiqueta en español',d.records.filter(r=>!r.labels.es).length],['Sin país declarado',d.records.filter(r=>!r.countries.length).length],['Sin entidad territorial',d.records.filter(r=>!r.territories.length).length]].map(([label,n])=>`<div class="audit-row"><span>${label}</span><progress max="${d.counts.total || 1}" value="${n}"></progress><strong>${n}</strong></div>`).join('')}</div><p class="source-note">Un dato no disponible no implica una declaración incorrecta. No se han comparado todavía las fuentes externas.</p>`:''}`;
  else if (section === 'proposals') content = `${intro('MEJORAS CON EVIDENCIA','De una señal a una propuesta','Cada mejora necesita identidad confirmada, evidencia independiente y revisión humana.')}${pending}<div class="notice"><strong>No hay propuestas verificadas publicadas.</strong><p>La meta del reto es documentar entre 5 y 10 mejoras reales. No se han generado registros para completar esa cantidad.</p></div><div class="process-grid">${['Identificar una posible mejora','Reunir fuentes y evidencia','Revisar con el equipo','Preparar una edición manual'].map(t=>`<article>${icon('audit')}<h2>${t}</h2></article>`).join('')}</div><p>El contrato incluye QID, propiedad, valor actual y propuesto, fuente, evidencia, justificación, estado y decisiones de revisión. La aprobación local no modifica Wikidata.</p>`;
  else if (section === 'community') content = `${intro('PARTICIPACIÓN CIUDADANA','Tu conocimiento del lugar cuenta','En una próxima fase podrás proponer correcciones, reportar instituciones y aportar fotografías con licencia documentada.')}${pending}<div class="notice"><strong>La recepción de aportes aún no está habilitada.</strong><p>Esta versión no envía ni almacena formularios o fotografías. No introduzcas datos personales aquí.</p></div><h2>Un recorrido con revisión humana</h2><p>Aporte pendiente · Revisión de fuentes · Solicitud de evidencia adicional, aprobación o rechazo · Publicación local identificada.</p><p>Supabase, autenticación, permisos de revisión y almacenamiento de fotografías se evaluarán en la siguiente fase.</p>`;
  else content = `${intro('METODOLOGÍA Y ENTREGABLES','Abierto también en el proceso','Consultas, capturas y criterios explícitos para descubrir y mejorar espacios educativos.')}${snapshotNotice()}<div class="method-grid"><article><h2>Qué incluye el mapa</h2><p>Instancias de museo de ciencias (Q588140), sus subclases y planetarios (Q148319). El inventario ampliado de museos (Q33506) permite investigar omisiones y no presupone una temática científica.</p></article><article><h2>Qué conserva la tabla</h2><p>Todos los registros del filtro, incluidos los que no tienen coordenadas. Se preservan QID, clasificaciones múltiples, etiquetas por idioma y datos ausentes.</p></article><article><h2>Procedencia y actualización</h2><p>Consultas SPARQL y declaraciones de entidades obtenidas de Wikidata. Actualización explícita con Python, sin edición de datos remotos. Fechas mostradas en hora de Quito.</p></article><article><h2>Fuentes externas</h2><p>El directorio ecuatoriano de 2019 es histórico y todavía no se ha importado. Sus archivos originales no se publican mientras no se comprueben sus permisos de redistribución.</p></article></div><h2>Entregables de ${esc(activeCountry!.name)}</h2>${d ? `<div class="deliverable-links"><a class="primary-button" href="${esc(d.wdqs_links.map)}" target="_blank" rel="noopener noreferrer">Abrir mapa en WDQS</a><a class="secondary-button" href="${esc(d.wdqs_links.table)}" target="_blank" rel="noopener noreferrer">Abrir tabla en WDQS</a><a href="${dataBase}data/${activeCountry!.code}.json" download>Descargar captura JSON</a><a href="${dataBase}data/${activeCountry!.code}.geojson" download>Descargar GeoJSON</a></div><p class="source-note">Los enlaces WDQS contienen la consulta, que debe ejecutarse en el servicio. Sus resultados vivos pueden cambiar respecto a esta captura.</p><h2>Conteo científico por tipos declarados</h2><table><thead><tr><th>Tipo</th><th>Instituciones únicas</th></tr></thead><tbody>${d.type_counts.map(t=>`<tr><td>${esc(t.label)} (${t.qid})</td><td>${t.count}</td></tr>`).join('')}</tbody></table><p>Una institución puede tener varios tipos: la suma de filas puede superar el total único.</p>` : '<p>Los enlaces y conteos se generan tras una extracción correcta.</p>'}<div class="notice"><strong>Entrega parcial del reto</strong><p>Propuestas verificadas, casos dudosos revisados y nota de hallazgos: pendientes. La aplicación no sustituye esos entregables.</p></div><h2>Licencias y referencias</h2><p>Datos estructurados de Wikidata: CC0. Cartografía: © OpenStreetMap contributors. Las fotografías y directorios externos mantienen sus propias condiciones.</p><p><a href="https://laa-hecap.github.io/coafina/index.html" target="_blank" rel="noopener noreferrer">Reto CoAfina</a> · <a href="https://www.wikidata.org/wiki/Wikidata:WikiProject_Heritage_institutions" target="_blank" rel="noopener noreferrer">WikiProject Heritage institutions</a> · <a href="https://www.wikidata.org/wiki/Wikidata:WikiProject_Heritage_institutions/Typology" target="_blank" rel="noopener noreferrer">Tipología</a></p>`;
  document.querySelector('#main')!.innerHTML = `<section class="content-page">${content}</section>`;
}

async function boot() {
  const p = new URLSearchParams(location.search);
  section = sections.some(s => s[0] === p.get('section')) ? p.get('section')! : 'explore';
  tableView = p.get('view') === 'table'; selected = p.get('qid');
  filters = {search:p.get('search') || '', scope:['science','all','research'].includes(p.get('scope') || '') ? p.get('scope')! : 'science',type:p.get('type') || '',info:p.get('info') || ''};
  const code = p.get('country');
  if (code) void openCountry(code); else home();
  await Promise.all(countries.map(async c => {
    allLoads[c.code] = await loadCountry(c);
    const n = document.querySelector(`#stats-${c.code}`); if (n) n.textContent = statusLabel(allLoads[c.code]);
  }));
}
void boot();
