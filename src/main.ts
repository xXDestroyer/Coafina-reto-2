import {finalProposals,validateFinalIntegration,validateClosingResearch,type FinalIntegration,type ClosingResearch,reconciliationLabels} from './domain/final-research';
import {mountFinalResearch,mountFinalDeliverables,finalComparison} from './ui/final-research';
import {mountConsolidation} from './ui/consolidation';
import {mountClosingDeliverables} from './ui/closing';
import {loadIntegration,opportunityRecords,type IntegratedCountry} from './repositories/integration';
import {enrichResearchRecord,validateWordPreview,validateWordResearch,wordProposals,type WordResearch,type WordPreview} from './domain/word-research';
import {researchDetail} from './ui/research-detail';
import {localizeInterface,locale,copy,headlineForLocale} from './ui/i18n';
import {createTerritoryMap} from './ui/territory-map';
import {coordinateAssessment,inTerritory,parishName,parishKind,type ContextMode} from './domain/geography';
import territory from '../config/territory.json';
import {territorialCatalog,territorialView,zonaWorkspace,insideGeometry,type TerritorialMaster} from './domain/zona9';
import {loadMaster,loadBoundary,localResource,type Geography} from './repositories/zona9';
import {zonaHome,zonaStats,zonaDetail,sourceComparison,mountZonaAudit,mountZonaDeliverables,zonaHeadline} from './ui/zona9';
import {mountMaintenance,maintenanceDrafts} from './ui/maintenance';
import {approvedOverlay,validateProtocol,type Protocol} from './domain/maintenance';
import {confirmedServices,validateLanguages,type LanguageResearch} from './domain/languages';
import './zona9.css';
import {mountIntegration,comparisonHTML} from './ui/integration';
import {homeHTML,countryNumbers,homeStatsHTML,animateHome} from './ui/home';
import teamConfig from '../config/team.json';
import entityRedirects from '../config/entity-redirects.json';
import {branchIds,taxonomy,disciplineLabels,matchesTaxonomy,emptyTaxonomyFilters,markerIdentity,taxonomyIcon,mapLocations,classificationOf,type TaxonomyFilters} from './domain/taxonomy';
import {taxonomyControls,taxonomyLegend,classificationBadges,markerHTML} from './ui/taxonomy';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './styles.css';
import './research.css';
import './taxonomy.css';
import './horizon.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import type {} from 'leaflet.markercluster';
import { externalCatalog } from './domain/external-catalog';
import { themesOf,themeLabels,keyOf,areaRecords,applyLayers } from './domain/catalog';
import type { Filters } from './domain/catalog';
import type { CatalogRecord } from './domain/types';
import type { ResearchWorkspace } from './domain/research';
import { isVerified } from './domain/research';
import { loadResearch,loadSupplemental,mergeProposals,loadValidation } from './repositories/research';
import { mountResearch } from './ui/research-panel';
import { detailHTML } from './ui/institution-detail';
import { commonsPhoto } from './repositories/commons';
import countriesConfig from '../config/countries.json';
import scopeConfig from '../config/scope.json';
import type { Country, Institution, LoadResult } from './domain/types';
import { csvValue, filterRecords, isGeneric, isScientific, missingFields, nameOf as catalogNameOf, safeWebUrl } from './domain/catalog';
import { loadCountry } from './repositories/wikidata';

const countries: Country[] = [{code:territory.id,name:territory.shortName,qid:territory.countryQid,center:territory.center,zoom:territory.zoom,externalDirectory:'local-research',verifiedAudit:false},...countriesConfig.map(c=>({...c,name:'Archivo · '+c.name}))];
let territorialMaster:TerritorialMaster|null=null;
let boundary:Geography|null=null;
let parishes:Geography|null=null;
let parishFilter='';
let contextMode:ContextMode='clip';
let territoryMap:ReturnType<typeof createTerritoryMap>|undefined;
let languageFilter='';
let languageResearch:LanguageResearch|null=null;
let maintenanceProtocol:Protocol|null=null;
let finalIntegration:FinalIntegration|null=null;
let wordResearch:WordResearch|null=null;
let wordPreview:WordPreview|null=null;
const importWarnings:string[]=[];
function showImportWarnings(){if(importWarnings.length)app.insertAdjacentHTML('beforeend',`<aside class="import-warning" role="alert">${importWarnings.map(esc).join(" · ")}</aside>`);}
let cleanupMaintenance:(()=>void)|undefined;
function parishOf(r:CatalogRecord){const documented=territorialMaster?.records.find(m=>'zona9:'+m.id===keyOf(r))?.parish;if(documented){const plain=documented.replace(/\s*\(.*/, '');const canonical=parishes?.features.find(f=>parishName(f).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()===plain.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());return canonical?parishName(canonical):plain;}const c=r.coordinates[0];if(!c)return null;const feature=parishes?.features.find(f=>insideGeometry([c.longitude,c.latitude],f.geometry));return feature?parishName(feature):null;}
const nameOf=(record:CatalogRecord)=>record.labels[locale()]||catalogNameOf(record);
const territorialIssue=(record:CatalogRecord)=>finalIntegration?.discrepancies.find(d=>d.field==='territory'&&'zona9:'+d.id===keyOf(record));
const isZona=()=>activeCountry?.code===territory.id;
const zonaQueries=import.meta.glob('../queries/zona9/*.rq',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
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
let allLoads: Record<string, LoadResult> = {};
let activeCountry: Country | undefined;
let activeLoad: LoadResult | undefined;
let map: L.Map | undefined;
let markers: L.MarkerClusterGroup | undefined;
let research:ResearchWorkspace|null=null;
let integrated:IntegratedCountry|undefined;
let opportunities=false;
let supplemental:Institution[]=[];
let markerIndex=new Map<string,L.Marker[]>();
let areaOnly=false;
let panelCollapsed=false;
let userLocation:{latitude:number;longitude:number}|null=null;
let layers={science:true,external:true,generic:false,verified:true,inventory:false};
let initialBounds:L.LatLngBoundsExpression|null=null;
let selecting=false;
let contributionTarget:string|null=null;
let contributionName='';
let validation:Awaited<ReturnType<typeof loadValidation>>=null;
let homeWorkspace:ResearchWorkspace|null=null;
let cleanupHome:(()=>void)|undefined;
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function favorites():Set<string>{try{return new Set(JSON.parse(localStorage.getItem('mapa-vivo-favorites')||'[]'));}catch{return new Set();}}

let thematic:TaxonomyFilters=emptyTaxonomyFilters();
let selected: string | null = null;
let detailTrigger: HTMLElement | null = null;
let section = 'explore';
let tableView = false;
let mobileView = 'map';
let mapNeedsVisibleFrame=false;
function refreshVisibleMap(){map?.invalidateSize();if(mapNeedsVisibleFrame&&map){if(territoryMap)territoryMap.recenter();else if(initialBounds)map.fitBounds(initialBounds,{animate:false});mapNeedsVisibleFrame=false;}}
let sequence = 0;
let filters:Filters = { search: '', scope: 'science', type: '', info: '' };

function brand() { return `<span class="brand-symbol">${icon('globe')}</span><span>mapa<span class="brand-light">vivo</span></span>`; }
function destroyMap() { map?.remove(); map = undefined; markers = undefined;territoryMap=undefined; }
function updateURL() {
  const p = new URLSearchParams();
  if (activeCountry) p.set('country', activeCountry.code);
  if(locale()==='en')p.set('lang','en');
  if (section !== 'explore') p.set('section', section);
  if (tableView) p.set('view', 'table');
  for (const [key, value] of Object.entries(filters)) if (value && !(key === 'scope' && value === 'science')) p.set(key, value);
  if(thematic.selected.length)p.set('disciplines',thematic.selected.join(','));
  if(thematic.mode==='AND')p.set('match','AND');
  if(thematic.pending)p.set('taxonomyPending','1');
  if(thematic.planetarium)p.set('planetarium','1');
  if(thematic.multidisciplinary)p.set('multidisciplinary','1');
  if(opportunities)p.set('opportunities','1');
  if(parishFilter)p.set('parish',parishFilter);
  if(contextMode!=='clip')p.set('context',contextMode);
  if(languageFilter)p.set('languageService',languageFilter);
  if (selected) p.set('institution', selected);
  p.set('layers',Object.entries(layers).filter(([,enabled])=>enabled).map(([key])=>key).join(','));
  if(areaOnly)p.set('area','1');
  if(areaOnly&&map){const b=map.getBounds();p.set('bbox',[b.getSouth(),b.getWest(),b.getNorth(),b.getEast()].map(n=>n.toFixed(5)).join(','));}
  history.replaceState(null, '', `${location.pathname}${p.size ? '?' + p : ''}`);
}

function homeProposals(){return countries.flatMap(c=>mergeProposals(c.code==='ec'?homeWorkspace?.proposals||[]:[],c.code));}
function refreshHomeData(){
  if(activeCountry||!document.querySelector('.horizon-home'))return;
  const stats=document.querySelector('#home-stats');if(stats)stats.innerHTML=zonaStats(territorialMaster,allLoads.zona9?.dataset?.records||[],zonaWorkspace(territorialMaster,homeWorkspace,allLoads.zona9?.dataset?.records||[])?.proposals||[]);
  return;
}
function home() {
  cleanupMaintenance?.();cleanupMaintenance=undefined;
  sequence++;cleanupHome?.();
  destroyMap();activeCountry=undefined;selected=null;initialBounds=null;areaOnly=false;mobileView='map';
  history.replaceState(null,'',location.pathname+(locale()==='en'?'?lang=en':''));
  app.innerHTML=zonaHome(territorialMaster,allLoads.zona9?.dataset?.records||[],zonaWorkspace(territorialMaster,homeWorkspace,allLoads.zona9?.dataset?.records||[])?.proposals||[],brand(),boundary);
  document.querySelectorAll<HTMLButtonElement>('[data-z9-section]').forEach(b=>b.onclick=()=>{thematic=emptyTaxonomyFilters();filters={search:'',scope:'science',type:'',info:''};layers.inventory=true;opportunities=false;tableView=false;section=b.dataset.z9Section!;void openCountry(territory.id);});
  document.querySelectorAll<HTMLButtonElement>('[data-country]').forEach(b=>b.onclick=()=>{
    thematic=emptyTaxonomyFilters();filters={search:'',scope:'science',type:'',info:''};tableView=false;section='explore';void openCountry(b.dataset.country!);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-home-section]').forEach(b=>b.onclick=()=>{section=b.dataset.homeSection!;void openCountry(territory.id);});
  localizeInterface(app,home);showImportWarnings();
  cleanupHome=animateHome(app.querySelector<HTMLElement>('.horizon-home')!,headlineForLocale());
}

async function openCountry(code: string) {
  const country = countries.find(c => c.code === code);
  if (!country) { home(); return; }
  if(activeCountry&&activeCountry.code!==code){parishFilter='';languageFilter='';}
  cleanupHome?.();cleanupHome=undefined;
  const token = ++sequence;
  destroyMap(); activeCountry = country; activeLoad = undefined;
  app.innerHTML = `<main id="main" class="loading"><div class="brand">${brand()}</div><h1>Cargando ${esc(country.name)}</h1><p>Abriendo la captura de Wikidata…</p></main>`;
  const [load,workspace,extra,checks] = await Promise.all([allLoads[code] || loadCountry(country),loadResearch(code===territory.id?'ec':code),loadSupplemental(code),loadValidation(code)]);
  if (sequence !== token) return;
  allLoads[code] = load; activeLoad = load; research=code===territory.id?zonaWorkspace(territorialMaster,workspace,load.dataset?.records||[]):workspace;supplemental=extra;validation=checks;if(code==='ec')homeWorkspace=workspace;
  if(code===territory.id&&research)research={...research,proposals:finalProposals([...research.proposals,...wordProposals(wordResearch,territorialMaster,finalIntegration?.wiki||load.dataset?.records||[])],finalIntegration)};
  if(code===territory.id&&!territorialMaster&&filters.scope==='science')filters.scope='all';
  integrated=(await loadIntegration())[code===territory.id?'ec':code];
  if(code===territory.id&&integrated){const ids=new Set([...(load.dataset?.records.map(r=>r.qid)||[]),...(territorialMaster?.records.flatMap(r=>r.qidCandidate?[r.qidCandidate]:[])||[])]);const externalIds=new Set(territorialMaster?.records.map(r=>r.id));integrated={...integrated,matrix:integrated.matrix.filter(r=>!!r.qid&&ids.has(r.qid)||externalIds.has(String(r.original['ID fuente externa']))),omissions:integrated.omissions.filter(r=>externalIds.has(r.id)),outside:integrated.outside.filter(r=>ids.has(r.qid))};layers.inventory=true;}
  if(code===territory.id&&integrated&&research)integrated={...integrated,workspace:research};
  if(sequence!==token)return;
  renderShell();
}

const sections = [
  ['explore','map','Explorar'], ['audit','audit','Investigar'], ['maintenance','community','Actualizar'], ['proposals','proposals','Propuestas de mejora'], ['community','community','Participación ciudadana'], ['review','audit','Revisión local'], ['method','book','CoAfina 2026 — Reto 02'],
];
function renderShell() {
  cleanupMaintenance?.();cleanupMaintenance=undefined;
  destroyMap();
  const c = activeCountry!;
  app.innerHTML = `<div class="workspace"><header class="app-header"><button class="brand brand-button" id="home" aria-label="Volver a selección de país">${brand()}</button><span class="header-divider"></span><span class="team-wordmark workspace-team">${esc(teamConfig.name)}</span><label class="country-switch">${icon('globe')}<span class="sr-only">Seleccionar país</span><select id="country-switch">${countries.map(x => `<option value="${x.code}" ${x.code === c.code ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label><button class="workspace-home" id="workspace-home" aria-label="Home, volver al inicio">Home</button></header>
      <nav class="rail" aria-label="Secciones">${sections.map(([id, symbol, label]) => `<button data-section="${id}" class="rail-button ${section === id ? 'active' : ''}" aria-label="${label}" title="${label}" ${section === id ? 'aria-current="page"' : ''}>${icon(symbol)}<span>${id === 'proposals' ? 'Propuestas' : id === 'community' ? 'Participar' : id === 'method' ? 'Método' : label}</span></button>`).join('')}<span class="rail-bottom">CC0<br>Wikidata</span></nav><main id="main" class="workspace-main"></main></div>`;
  document.querySelector<HTMLButtonElement>('#home')!.onclick = home;
  document.querySelector<HTMLButtonElement>('#workspace-home')!.onclick=home;
  document.querySelector<HTMLSelectElement>('#country-switch')!.onchange = e => {selected = null; thematic=emptyTaxonomyFilters(); filters = {search:'',scope:'science',type:'',info:''};initialBounds=null;areaOnly=false; void openCountry((e.target as HTMLSelectElement).value);};
  document.querySelectorAll<HTMLButtonElement>('[data-section]').forEach(b => b.onclick = () => { section = b.dataset.section!; renderShell(); });
  if (section === 'explore') renderExplorer(); else renderSection();
  localizeInterface(app,renderShell);showImportWarnings();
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
  document.querySelector('#main')!.innerHTML = `<div class="explorer ${tableView ? 'is-table' : ''}">
    <aside class="results-panel" aria-label="Búsqueda e instituciones"><div class="panel-heading"><div class="eyebrow">EXPLORAR ${esc(activeCountry!.name.toUpperCase())}</div><h1>Espacios para descubrir</h1><p class="muted">Museos, ciencia y nuevas perspectivas.</p></div>
    <label class="search-box">${icon('search')}<span class="sr-only">Buscar por nombre o QID</span><input id="search" type="search" placeholder="Busca una institución o QID" value="${esc(filters.search)}" autocomplete="off"></label>
    <details class="explorer-filters" open><summary>${copy('Filtros de exploración','Exploration filters')}</summary><div class="filters"><label>Alcance<select id="scope"><option value="science">Ciencia Wikidata + selección externa</option><option value="official">Alcance oficial del reto</option><option value="all">Todo el inventario de museos</option><option value="research">Otros museos para investigar</option></select></label><label>Clasificación<select id="type"><option value="">Todas las clasificaciones</option>${[...types.entries()].sort((a,b) => a[1].localeCompare(b[1],'es')).map(([id,label]) => `<option value="${id}">${esc(label)}</option>`).join('')}</select></label><label>Disponibilidad de información<select id="info"><option value="">Todos los registros</option><option value="no-coordinates">Sin coordenadas</option><option value="no-description">Sin descripción en español</option><option value="no-address">Sin dirección</option><option value="no-country">Sin país declarado</option><option value="generic">Clasificación genérica, por revisar</option>${isZona()&&finalIntegration?'<option value="identity-pending">Identidad pendiente de confirmar</option><option value="not-located">Sin ficha propia localizada</option><option value="document-retained">QID conservado en investigación</option>':''}${isZona()?'<option value="territorial-discrepancy">Discrepancia territorial · revisar coordenadas</option>':''}</select></label></div></details>
    <div class="results-heading"><span id="result-count" role="status" aria-live="polite"></span><button id="reset" class="text-button">Limpiar filtros</button></div><div id="results-list" class="results-list"></div>
    </aside>
    <section class="explorer-canvas" aria-label="Mapa y tabla de instituciones"><div class="canvas-toolbar"><div class="view-switch" role="group" aria-label="Vista de resultados"><button id="map-view" class="${!tableView ? 'selected' : ''}">${icon('map')} Mapa</button><button id="table-view" class="${tableView ? 'selected' : ''}">${icon('table')} Tabla</button></div><button class="secondary-button" id="export">Descargar CSV</button></div>
    <div class="snapshot-notice">${snapshotNotice()}</div><div id="map" class="map-container" ${tableView ? 'hidden' : ''} aria-label="Mapa interactivo de ${esc(activeCountry!.name)}"></div><div id="table-container" class="table-container" ${!tableView ? 'hidden' : ''}></div><div id="map-summary" class="map-summary"></div><div id="detail" class="detail-panel" hidden></div><div id="tile-error" class="tile-error" role="status" hidden>La cartografía no está respondiendo. Puedes consultar la tabla y las fichas.</div>
    </section><button id="mobile-toggle" class="mobile-toggle">Ver listado</button></div>`;
  document.querySelector<HTMLInputElement>('#search')!.oninput = e => {filters.search = (e.target as HTMLInputElement).value; updateResults();};
  for (const key of ['scope','type','info'] as const) {
    const el = document.querySelector<HTMLSelectElement>(`#${key}`)!;
    el.value = filters[key];
    el.onchange = () => { filters[key] = el.value; if (key === 'scope') {filters.type = ''; document.querySelector<HTMLSelectElement>('#type')!.value = '';} updateResults(); };
  }
  document.querySelector<HTMLButtonElement>('#reset')!.onclick = () => {thematic=emptyTaxonomyFilters(); filters = {search:'',scope:'science',type:'',info:''}; selected = null; renderShell();};
  document.querySelector<HTMLButtonElement>('#map-view')!.onclick = () => setView(false);
  document.querySelector<HTMLButtonElement>('#table-view')!.onclick = () => setView(true);
  document.querySelector<HTMLButtonElement>('#export')!.onclick = exportCSV;
  document.querySelector<HTMLButtonElement>('#mobile-toggle')!.onclick = () => {
    mobileView = mobileView === 'map' ? 'list' : 'map';
    document.querySelector('.explorer')!.classList.toggle('show-list', mobileView === 'list');
    document.querySelector('#mobile-toggle')!.textContent = mobileView === 'list' ? copy('Ver mapa / tabla','Show map / table') : copy('Ver listado','Show list');
    if(mobileView==='map')refreshVisibleMap();
  };
  if (mobileView === 'list') { document.querySelector('.explorer')!.classList.add('show-list'); document.querySelector('#mobile-toggle')!.textContent = copy('Ver mapa / tabla','Show map / table'); }
  initMap(); mapNeedsVisibleFrame=!!map&&!map.getContainer().clientWidth; enhanceExplorer();territoryMap?.mountControls(); updateResults(true);
  if (selected && allRecords().some(r => keyOf(r) === selected)) openDetail(selected, false);
}

function syncTaxonomyControls(){
  document.querySelectorAll<HTMLInputElement>('[data-taxonomy]').forEach(el=>el.checked=thematic.selected.includes(el.dataset.taxonomy!));
  document.querySelectorAll<HTMLInputElement>('[data-taxonomy]').forEach(el=>{const id=el.dataset.taxonomy!;if(id.length===2)el.indeterminate=!el.checked&&thematic.selected.some(d=>d.length>2&&d.startsWith(id));});
  const pending=document.querySelector<HTMLInputElement>('#taxonomy-pending');if(pending)pending.checked=!!thematic.pending;
  const count=document.querySelector('#taxonomy-selected-count');if(count)count.textContent=`· ${thematic.selected.length} seleccionadas`;
  const pl=document.querySelector<HTMLInputElement>('#taxonomy-planetarium');if(pl)pl.checked=thematic.planetarium;
  const md=document.querySelector<HTMLInputElement>('#taxonomy-multi');if(md)md.checked=thematic.multidisciplinary;
}
function broadenEducationalScope(){
  if(isZona()&&finalIntegration)return;
  if(isZona()&&filters.scope==='science'){layers.inventory=true;return;}
  // Make complementary branches discoverable; the explicit official scope stays strict.
  if(filters.scope!=='official'){filters.scope='all';layers.inventory=true;document.querySelector<HTMLSelectElement>('#scope')!.value='all';const input=document.querySelector<HTMLInputElement>('[data-layer="inventory"]');if(input)input.checked=true;}
}
function bindTaxonomyControls(){
  document.querySelectorAll<HTMLInputElement>('[data-taxonomy]').forEach(el=>el.onchange=()=>{
    const id=el.dataset.taxonomy!;thematic.selected=el.checked?[...new Set([...thematic.selected,id])]:thematic.selected.filter(x=>x!==id);broadenEducationalScope();syncTaxonomyControls();updateResults();
  });
  document.querySelector<HTMLSelectElement>('#taxonomy-mode')!.onchange=e=>{thematic.mode=(e.target as HTMLSelectElement).value as 'OR'|'AND';updateResults();};
  document.querySelector<HTMLInputElement>('#taxonomy-planetarium')!.onchange=e=>{thematic.planetarium=(e.target as HTMLInputElement).checked;broadenEducationalScope();updateResults();};
  document.querySelector<HTMLInputElement>('#taxonomy-multi')!.onchange=e=>{thematic.multidisciplinary=(e.target as HTMLInputElement).checked;broadenEducationalScope();updateResults();};
  document.querySelector<HTMLInputElement>('#taxonomy-pending')!.onchange=e=>{thematic.pending=(e.target as HTMLInputElement).checked;updateResults();};
  document.querySelector<HTMLButtonElement>('#taxonomy-clear')!.onclick=()=>{thematic=emptyTaxonomyFilters();document.querySelector<HTMLSelectElement>('#taxonomy-mode')!.value='OR';syncTaxonomyControls();updateResults();};
  syncTaxonomyControls();
}
function updateTaxonomyLegend(records:CatalogRecord[]){
  const el=document.querySelector('#taxonomy-legend');if(!el)return;
  const wasClosed=el.querySelector('details')?.open===false||!el.children.length&&(isZona()||matchMedia('(max-width:760px)').matches);
  el.innerHTML=taxonomyLegend(thematic,records);
  if(wasClosed)el.querySelector('details')!.open=false;
  el.querySelectorAll<HTMLButtonElement>('[data-taxonomy-legend]').forEach(b=>b.onclick=()=>{const id=b.dataset.taxonomyLegend!;thematic.selected=thematic.selected.includes(id)?thematic.selected.filter(x=>x!==id):[...thematic.selected,id];broadenEducationalScope();syncTaxonomyControls();updateResults();});
  el.querySelectorAll<HTMLButtonElement>('[data-complement]').forEach(b=>b.onclick=()=>{if(b.dataset.complement==='PL')thematic.planetarium=!thematic.planetarium;else thematic.multidisciplinary=!thematic.multidisciplinary;broadenEducationalScope();syncTaxonomyControls();updateResults();});
}
function bindMarkerKey(marker:L.Marker,record:CatalogRecord){
  const node=marker.getElement();if(!node||node.dataset.keyboardBound)return;node.dataset.keyboardBound='true';
  node.setAttribute('aria-label',nameOf(record));
  node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();openDetail(keyOf(record));}});
}
function revealMarker(id:string){
  const marker=markerIndex.get(id)?.[0];if(!marker||!markers||!map)return;
  selecting=true;
  markers.zoomToShowLayer(marker,()=>{
    if(!map){selecting=false;return;}
    marker.getElement()?.classList.add('selected-marker');
    if(reducedMotion())map.setView(marker.getLatLng(),Math.max(map.getZoom(),13),{animate:false});
    else map.flyTo(marker.getLatLng(),Math.max(map.getZoom(),13),{duration:.6});
    setTimeout(()=>{selecting=false;},700);
  });
}
function enhanceExplorer(){
  if(isZona()){
    const scope=document.querySelector<HTMLSelectElement>('#scope')!;
    scope.options[0].textContent=finalIntegration?'Selección educativa documentada · '+finalIntegration.selected:'Alcance educativo ampliado · provisional';scope.options[2].textContent='Inventario territorial · todas las fuentes';
    const names=[...new Set([...(parishes?.features.map(parishName).filter(Boolean)||[]),...allRecords().map(parishOf).filter((n):n is string=>!!n)])].sort();
    document.querySelector('.filters')!.insertAdjacentHTML('beforeend',`<label>Parroquia documentada<select id="z9-parish"><option value="">Todas · urbanas y rurales</option><option value="pending">Sin parroquia documentada</option>${names.map(n=>`<option value="${esc(n)}">${esc(n)} · ${parishes?.features.find(f=>parishName(f)===n)?parishKind(parishes.features.find(f=>parishName(f)===n)!):'campo documentado'}</option>`).join('')}</select></label><label>Servicios lingüísticos confirmados<select id="z9-language"><option value="">Todos · sin inferir servicios</option><option value="pending">Pendiente de investigación</option></select></label><p class="source-note">Límites urbanos y rurales de referencia municipal; clasificación por códigos DPA. No se asignan parroquias por el nombre del museo.</p>`);
    for(const [id,value,set] of [['z9-parish',parishFilter,(v:string)=>parishFilter=v],['z9-language',languageFilter,(v:string)=>languageFilter=v]] as const){const select=document.getElementById(id) as HTMLSelectElement;select.value=value;select.onchange=()=>{set(select.value);updateResults();};}
    const languageSelect=document.querySelector<HTMLSelectElement>('#z9-language')!;languageSelect.insertAdjacentHTML('beforeend',[...new Set(languageResearch?.services.filter(s=>s.status==='confirmed').map(s=>s.language)||[])].map(language=>`<option value="${esc(language)}">${esc(language)} · servicio confirmado</option>`).join(''));languageSelect.value=languageFilter;
  }
  const input=document.querySelector<HTMLInputElement>('#search')!;
  input.placeholder='Nombre, ciudad, temática o QID';input.setAttribute('list','institution-suggestions');
  const suggestions=new Set(allRecords().flatMap(r=>[nameOf(r),...r.aliases.es,...r.aliases.en,...r.territories.map(t=>t.label),'external_city'in r?r.external_city||'':'']).filter(Boolean));
  input.insertAdjacentHTML('afterend',`<datalist id="institution-suggestions">${[...suggestions].map(s=>`<option value="${esc(s)}"></option>`).join('')}</datalist>`);
  document.querySelector('#scope')!.insertAdjacentHTML('beforeend','<option value="external">Selección científica externa</option>');
  document.querySelector('#info')!.insertAdjacentHTML('beforeend','<option value="favorites">Mis favoritos</option>');
  document.querySelector<HTMLSelectElement>('#scope')!.value=filters.scope;
  document.querySelector('.filters')!.insertAdjacentHTML('beforeend',`<label>Temática educativa<select id="theme"><option value="">Todas las temáticas</option>${Object.entries(themeLabels).map(([id,label])=>`<option value="${id}" ${filters.theme===id?'selected':''}>${label}</option>`).join('')}</select></label><label>Procedencia<select id="source"><option value="">Todas las fuentes activas</option><option value="wikidata">Wikidata</option><option value="external">Selección externa</option></select></label><label>Revisión<select id="review"><option value="">Todos los estados</option><option value="pending">Investigación externa pendiente</option><option value="verified">Propuestas verificadas localmente</option></select></label>`);
  for(const field of ['theme','source','review'] as const){const el=document.querySelector<HTMLSelectElement>('#'+field)!;el.value=filters[field]||'';el.onchange=()=>{filters[field]=el.value;updateResults();};}
  document.querySelector('.filters>label')!.insertAdjacentHTML('afterend',taxonomyControls(thematic));
  bindTaxonomyControls();
  document.querySelector('.filters')!.insertAdjacentHTML('beforeend',`<label class="checkbox-label"><input id="opportunities" type="checkbox" ${opportunities?'checked':''}>Oportunidades de mejora en Wikidata</label>`);
  document.querySelector<HTMLInputElement>('#opportunities')!.onchange=e=>{opportunities=(e.target as HTMLInputElement).checked;if(opportunities){filters.scope='all';document.querySelector<HTMLSelectElement>('#scope')!.value='all';}updateResults();};
  const canvas=document.querySelector('.explorer-canvas')!;
  canvas.insertAdjacentHTML('beforeend',`<details class="map-layers"><summary>Capas y procedencia</summary><div>${Object.entries({science:'Ciencia según Wikidata',external:'Selección externa · por revisar',generic:'Genéricos · posibles omisiones',verified:'Propuestas verificadas localmente',inventory:'Inventario general de investigación'}).map(([id,label])=>`<label class="checkbox-label"><input type="checkbox" data-layer="${id}" ${layers[id as keyof typeof layers]?'checked':''}>${label}</label>`).join('')}<p>${research?'Investigación documentada · estados de revisión conservados.':'Sin directorio externo cargado para este entorno.'} Identidades no confirmadas se mantienen separadas.</p></div></details><div class="map-tools"><button id="country-frame" title="Regresar al encuadre del país" aria-label="Regresar al encuadre del país">⌖</button><button id="toggle-panel" title="Ampliar o contraer panel" aria-label="Ampliar o contraer panel" aria-expanded="${!panelCollapsed}">☰</button><button id="fullscreen" title="Pantalla completa" aria-label="Pantalla completa">⛶</button><button id="geolocate" title="Compartir mi ubicación (opcional)" aria-label="Compartir mi ubicación (opcional)">◎</button></div><div class="area-controls"><label class="checkbox-label"><input type="checkbox" id="search-area" ${areaOnly?'checked':''}>${copy('Buscar solo en esta área','Search only in this area')}</label></div><div class="map-legend taxonomy-legend" id="taxonomy-legend" aria-label="Leyenda de ramas y disciplinas"></div><div id="map-tool-message" class="map-tool-message" role="status" hidden></div>`);
  if(matchMedia('(max-width:760px)').matches)document.querySelector<HTMLDetailsElement>('.map-layers')!.open=false;
  document.querySelector('.explorer')!.classList.toggle('panel-collapsed',panelCollapsed);
  document.querySelectorAll<HTMLInputElement>('[data-layer]').forEach(el=>el.onchange=()=>{layers[el.dataset.layer as keyof typeof layers]=el.checked;if(filters.scope!=='official'&&['generic','inventory'].includes(el.dataset.layer!)){filters.scope='all';document.querySelector<HTMLSelectElement>('#scope')!.value='all';}updateResults();});
  const message=(text:string)=>{const n=document.querySelector<HTMLElement>('#map-tool-message')!;n.hidden=false;n.textContent=text;};
  document.querySelector<HTMLButtonElement>('#country-frame')!.onclick=()=>{if(territoryMap){territoryMap.recenter();return;}initialBounds=null;map?.setView(activeCountry!.center as [number,number],activeCountry!.zoom,{animate:!reducedMotion()});};
  document.querySelector<HTMLButtonElement>('#toggle-panel')!.onclick=e=>{panelCollapsed=!panelCollapsed;document.querySelector('.explorer')!.classList.toggle('panel-collapsed',panelCollapsed);(e.currentTarget as HTMLElement).setAttribute('aria-expanded',String(!panelCollapsed));setTimeout(()=>map?.invalidateSize(),200);};
  document.querySelector<HTMLButtonElement>('#fullscreen')!.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector('.explorer')!.requestFullscreen();setTimeout(()=>map?.invalidateSize(),100);}catch{message('Este navegador no habilitó la pantalla completa.');}};
  document.querySelector<HTMLInputElement>('#search-area')!.onchange=e=>{areaOnly=(e.target as HTMLInputElement).checked;updateResults();};
  document.querySelector<HTMLButtonElement>('#geolocate')!.onclick=()=>{if(!navigator.geolocation){message('Geolocalización no disponible.');return;}message('Tu navegador solicitará permiso. La ubicación no se almacena ni se envía al equipo.');navigator.geolocation.getCurrentPosition(position=>{userLocation={latitude:position.coords.latitude,longitude:position.coords.longitude};L.circleMarker([userLocation.latitude,userLocation.longitude],{radius:7,color:'#fff',weight:3,fillColor:'#267dca',fillOpacity:1}).addTo(map!).bindTooltip('Tu ubicación · solo durante esta visita');message('Ubicación disponible durante esta visita. / Location available during this visit.');updateResults();},()=>message('No se obtuvo permiso o no pudo determinarse tu ubicación. Puedes seguir explorando.'),{enableHighAccuracy:false,timeout:12000,maximumAge:60000});};
}

function initMap() {
  const country = activeCountry!;
  map = L.map('map', {zoomControl:false}).setView(country.center as [number,number], country.zoom);
  L.control.zoom({position:'bottomright'}).addTo(map);
  L.control.scale({imperial:false,position:'bottomleft'}).addTo(map);
  L.tileLayer(scopeConfig.tileUrl, {attribution:scopeConfig.tileAttribution, maxZoom:19,noWrap:isZona()}).on('tileerror', () => {
    const node = document.querySelector<HTMLElement>('#tile-error'); if (node) node.hidden = false;
  }).addTo(map);
  if(isZona()&&boundary){territoryMap=createTerritoryMap(map,boundary,parishes,{mode:contextMode,getParish:()=>parishFilter,selectParish:name=>{parishFilter=name;const input=document.querySelector<HTMLSelectElement>('#z9-parish');if(input)input.value=name;updateResults();},changeMode:mode=>{contextMode=mode;updateResults();},parishCount:name=>allRecords().filter(r=>(!finalIntegration||!r.qid&&territorialMaster?.records.find(m=>'zona9:'+m.id===keyOf(r))?.selectionFinal)&&parishOf(r)===name).length});if(isZona()){const bounds=territoryMap.bounds;initialBounds=[[bounds.getSouth(),bounds.getWest()],[bounds.getNorth(),bounds.getEast()]];}}
  if(isZona()&&boundary)map.attributionControl.addAttribution(`<a href="${territory.boundarySource}" target="_blank" rel="noopener noreferrer">Límite DMQ · Municipio de Quito · PUGS 2024</a>`);
  markers = L.markerClusterGroup({showCoverageOnHover:false,spiderfyOnMaxZoom:true,zoomToBoundsOnClick:true,maxClusterRadius:45,animate:!reducedMotion(),iconCreateFunction:cluster=>L.divIcon({html:`<span>${cluster.getChildCount()}</span>`,className:'science-cluster',iconSize:[44,44]})}).addTo(map);
  map.on('moveend',()=>{if(areaOnly&&!selecting&&!tableView)updateResults();});
  if(initialBounds)map.fitBounds(initialBounds,{animate:false,padding:isZona()?[20,20]:[0,0]});
}

function setView(table: boolean) {
  tableView = table;
  document.querySelector('.explorer')!.classList.toggle('is-table',table);
  document.querySelector<HTMLElement>('#map')!.hidden = table;
  document.querySelector<HTMLElement>('#table-container')!.hidden = !table;
  document.querySelector('#map-view')!.classList.toggle('selected', !table);
  document.querySelector('#table-view')!.classList.toggle('selected', table);
  if (!table) requestAnimationFrame(refreshVisibleMap);
  updateResults();updateURL();
}

function allRecords():CatalogRecord[] {
  if(isZona())return [...new Map([...(activeLoad?.dataset?.records||[]),...(finalIntegration?.wiki||[])].map(r=>[r.qid,r])).values(),...(territorialMaster?territorialCatalog(territorialMaster).map(r=>enrichResearchRecord(r,wordResearch)):[])];
  const records:CatalogRecord[]=[...(activeLoad?.dataset?.records||[])];
  const decisions=mergeProposals(research?.proposals||[],activeCountry?.code).filter(isVerified);
  const external=externalCatalog(research);
  for(const r of external){
    const ids=new Set(decisions.filter(p=>p.external_id===r.id&&p.identity_confirmed).map(p=>p.qid));
    if(ids.size===1){const qid=[...ids][0];if(records.some(x=>x.qid===qid))continue;const extra=supplemental.find(x=>x.qid===qid);if(extra){records.push(extra);continue;}}
    records.push(r);
  }
  return opportunities?opportunityRecords(integrated,records):records;
}
function filtered():CatalogRecord[] {
  const verified=new Set(mergeProposals(research?.proposals||[],activeCountry?.code).filter(isVerified).map(p=>p.qid));
  let records=opportunities?allRecords():applyLayers(allRecords(),layers,verified);
  if(isZona())records=territorialView(records,territorialMaster,filters.scope==='official'?'official':filters.scope==='science'?'expanded':'inventory');
  records=filterRecords(records,{...filters,scope:isZona()&&filters.scope!=='official'?'all':opportunities&&filters.scope!=='official'?'all':filters.scope==='science'&&layers.generic?'all':filters.scope});
  if(opportunities&&isZona())records=records.filter(r=>!r.qid||isGeneric(r)||missingFields(r).length>0);
  else if(opportunities&&integrated)records=records.filter(r=>integrated!.matrix.some(m=>m.qid===r.qid&&Boolean(r.qid)||m.id===keyOf(r)||!m.qid&&keyOf(r).endsWith(':'+String(m.original['ID fuente externa']))));
  if(isZona()&&finalIntegration&&['identity-pending','not-located','document-retained'].includes(filters.info))records=records.filter(r=>'reconciliation_status'in r&&r.reconciliation_status===filters.info);
  if(isZona()&&parishFilter)records=records.filter(r=>{const parish=parishOf(r);return parishFilter==='pending'?!parish:parish===parishFilter;});
  if(isZona()&&languageFilter)records=records.filter(r=>{const services=confirmedServices(languageResearch,keyOf(r).replace('zona9:',''));return languageFilter==='pending'?!services.length:services.some(s=>s.language===languageFilter);});
  if(isZona()&&filters.info==='territorial-discrepancy')records=records.filter(r=>['outside','mixed'].includes(coordinateAssessment(r,boundary))||!!territorialIssue(r));
  records=records.filter(r=>matchesTaxonomy(r,thematic));
  records=[...new Map(records.map(r=>[keyOf(r),r])).values()];
  if(filters.review==='verified')records=records.filter(r=>verified.has(r.qid));
  if(filters.info==='favorites'){const ids=favorites();records=records.filter(r=>ids.has(keyOf(r)));}
  if(map){const b=map.getBounds();records=areaRecords(records,{south:b.getSouth(),west:b.getWest(),north:b.getNorth(),east:b.getEast()},areaOnly,tableView);}
  return records;
}

function updateResults(fit = false) {
  const records = filtered();
  const data = activeLoad?.dataset;
  const count = document.querySelector('#result-count')!;
  count.textContent = isZona()&&finalIntegration&&filters.scope==='science'?`${records.length} ${copy('instituciones','institutions')} · ${records.filter(r=>'external_qid'in r&&r.external_qid).length} ${copy('QID documentados','documented QIDs')}`:data ? (records.some(r=>!r.qid)?`${records.length} registros · ${records.filter(r=>r.qid).length} QID`:`${records.length} ${records.length === 1 ? 'institución' : 'instituciones'}`) : 'Datos no disponibles';
  document.querySelector('#results-list')!.innerHTML = records.length ? records.map(r => `<button class="institution-card ${selected === keyOf(r) ? 'active' : ''}" data-qid="${esc(keyOf(r))}"><span class="institution-icon taxonomy-institution-icon" style="--category:${markerIdentity(r).color}">${taxonomyIcon(markerIdentity(r).icon)}</span><span class="institution-card-content"><strong>${esc(nameOf(r))}</strong><span class="institution-type">${esc(r.types.map(t => t.label).join(' · ') || ('external_theme' in r ? r.external_theme+' · selección externa pendiente' : 'Sin clasificación'))}</span>${classificationBadges(r,true)}${'reconciliation_status'in r&&r.reconciliation_status?`<span class="reconciliation-badge">${esc(reconciliationLabels[r.reconciliation_status]?.[locale()==='en'?1:0]||r.reconciliation_status)}${r.external_qid?' · '+r.external_qid:''}</span>`:''}<span class="institution-location">${esc(r.territories.map(t => t.label).join(' · ') || ('external_city'in r?r.external_city:'Entidad territorial no indicada'))}</span><span class="record-status ${r.coordinates.length ? 'located' : 'missing'}">${r.coordinates.length ? (isZona()&&['outside','mixed'].includes(coordinateAssessment(r,boundary))?'⚠ Discrepancia territorial':'Con ubicación') : 'Sin coordenadas · visible en tabla'}</span></span></button>`).join('') : `<div class="empty-state">${icon('search')}<h2>${data ? 'Sin resultados para estos filtros' : 'Aún no hay una captura disponible'}</h2><p>${data ? 'Prueba con otro nombre o amplía el alcance. Los registros sin coordenadas permanecen en el listado.' : 'Consulta el aviso de extracción. Esto no significa que no existan instituciones.'}</p></div>`;
  document.querySelector('#table-container')!.innerHTML = `<div class="table-intro"><h2>El inventario, sin puntos ciegos</h2><p>Esta tabla conserva también las instituciones sin coordenadas. Los tipos científicos se distinguen del inventario de investigación.</p><p class="table-result-count"><strong>${records.length}</strong> registros · ${records.filter(r=>r.coordinates.length).length} con ubicación · ${records.filter(r=>!r.coordinates.length).length} sin coordenadas.</p></div><table><caption class="sr-only">Instituciones filtradas de ${esc(activeCountry!.name)}</caption><thead><tr><th scope="col">Institución</th><th scope="col">Clasificación</th><th scope="col">Ubicación</th><th scope="col">Coordenadas</th><th scope="col">Wikidata</th></tr></thead><tbody>${records.map(r => `<tr><td><button class="table-name" data-qid="${esc(keyOf(r))}">${esc(nameOf(r))}</button><span class="table-subtitle">${!r.qid?'Selección externa · sin QID confirmado':isScientific(r)?'Alcance técnico científico':'Para investigar'}</span></td><td>${esc(r.types.map(t => t.label).join('; '))}${classificationBadges(r)}</td><td>${esc(r.territories.map(t => t.label).join('; ') || 'No indicada')}</td><td>${r.coordinates.length ? r.coordinates.map(c => `${c.latitude.toFixed(5)}, ${c.longitude.toFixed(5)}`).join('<br>') : '<span class="record-status missing">Sin coordenadas</span>'}</td><td>${r.qid?`<a href="https://www.wikidata.org/wiki/${r.qid}" target="_blank" rel="noopener noreferrer">${r.qid}</a>`:'Sin QID confirmado'}</td></tr>`).join('')}</tbody></table>${!records.length ? '<p class="table-empty">No hay filas disponibles para la selección actual.</p>' : ''}`;
  document.querySelectorAll<HTMLButtonElement>('[data-qid]').forEach(b => b.onclick = () => openDetail(b.dataset.qid!));
  markers?.clearLayers();markerIndex.clear();
  const points: L.LatLngExpression[] = [];
  for (const {record,coord} of mapLocations(records)) {
    if(isZona()&&boundary&&contextMode!=='full'&&!inTerritory([coord.longitude,coord.latitude],boundary))continue;
    const point: L.LatLngExpression = [coord.latitude, coord.longitude]; points.push(point);
    const marker = L.marker(point, {title:nameOf(record), alt:nameOf(record), keyboard:true, icon:L.divIcon({className:`museum-marker taxonomy-marker ${opportunities?'opportunity-marker':''} ${selected===keyOf(record)?'selected-marker':''} ${territorialIssue(record)?'territorial-conflict-marker':''}`, html:markerHTML(record), iconSize:[36,42],iconAnchor:[18,40]})})
      .on('click', () => openDetail(keyOf(record))).bindTooltip(esc(nameOf(record)),{direction:'top',offset:[0,-35]}).addTo(markers!);
    const group=markerIndex.get(keyOf(record))||[];group.push(marker);markerIndex.set(keyOf(record),group);
    marker.on('add',()=>bindMarkerKey(marker,record));
    bindMarkerKey(marker,record);
  }
  if (fit && points.length>1 && !tableView && !initialBounds) map?.fitBounds(L.latLngBounds(points), {padding:[45,45],maxZoom:11});
  const withCoords = records.filter(r => r.coordinates.length).length;
  document.querySelector('#map-summary')!.innerHTML = `${icon('pin')}<span>${data ? `<strong>${withCoords}</strong> con ubicación <span class="summary-divider">/</span> <strong>${records.length - withCoords}</strong> sin coordenadas` : 'Sin captura válida'}<small>${points.length} marcadores visibles (uno por registro representado) · ${records.filter(r=>r.qid).length} QID · ${records.filter(r=>!r.qid).length} registros externos${isZona()&&finalIntegration?' · '+records.filter(r=>'external_qid'in r&&r.external_qid).length+' QID documentados (identidad por revisar)':' sin conciliar'}. ${areaOnly&&!tableView?'Área visible activa; la tabla general conserva los registros sin ubicación.':'Fuentes y estados diferenciados.'} ${isZona()?records.filter(r=>['outside','mixed'].includes(coordinateAssessment(r,boundary))).length+' registros con coordenadas exteriores o mixtas; conservados para revisión.':''}</small></span>`;
  if (selected && !records.some(r => keyOf(r) === selected)) { selected = null; document.querySelector<HTMLElement>('#detail')!.hidden = true; }
  updateTaxonomyLegend(records);
  territoryMap?.syncSelection();
  updateURL();
}

function openDetail(qid: string, focus = true) {
  const r = allRecords().find(x => keyOf(x) === qid);
  if (!r) return;
  if (focus) detailTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  selected=qid;
  if(matchMedia('(max-width:760px)').matches){mobileView='map';document.querySelector('.explorer')?.classList.remove('show-list');const toggle=document.querySelector('#mobile-toggle');if(toggle)toggle.textContent=copy('Ver listado','Show list');refreshVisibleMap();}
  const node=document.querySelector<HTMLElement>('#detail')!;node.hidden=false;
  const saved=favorites();
  node.innerHTML=isZona()?researchDetail(r,territorialMaster,wordResearch,activeLoad!.dataset!.generated_at,mergeProposals(research?.proposals||[],activeCountry?.code),saved.has(qid)):detailHTML(r,(!r.qid&&research?research.generated_at:activeLoad!.dataset!.generated_at),mergeProposals(research?.proposals||[],activeCountry?.code),saved.has(qid));
  if(isZona())node.querySelector('.detail-content')?.insertAdjacentHTML('beforeend',`<details class="research-drawer"><summary>${copy('Investigar y comparar fuentes','Research and compare sources')}</summary>${finalComparison(finalIntegration,qid)}${comparisonHTML(integrated,qid)}${sourceComparison(territorialMaster,r)}${zonaDetail(territorialMaster,r)}</details>`);
  else node.querySelector('.detail-content')?.insertAdjacentHTML('beforeend',comparisonHTML(integrated,qid));
  const territorial=territorialIssue(r);if(isZona()&&territorial)node.querySelector('.detail-content')?.insertAdjacentHTML('afterbegin',`<p class="notice warning">${copy('Parroquia escrita y cruce geográfico requieren conciliación','Written parish and geographic intersection require reconciliation')}: ${esc(String(territorial.written))} / ${esc(String(territorial.coordinate_parish))}. ${copy('Se conservan ambos valores; no se corrige automáticamente.','Both values are retained; neither is corrected automatically.')}</p>`);
  if(isZona()&&finalIntegration?.conflicts.some(c=>'zona9:'+c.institutionId===qid))node.querySelector('.detail-content')?.insertAdjacentHTML('afterbegin','<p class="notice warning">Hay diferencias documentales pendientes. Los campos conflictivos se conservan en investigación y no se presentan como información confirmada.</p>');
  if(isZona()&&['outside','mixed'].includes(coordinateAssessment(r,boundary)))node.querySelector('.detail-content')?.insertAdjacentHTML('afterbegin','<p class="notice warning"><strong>Discrepancia territorial.</strong> La coordenada capturada queda fuera del límite DMQ utilizado. No se ha decidido si es un error de ubicación o una institución fuera del alcance; revise dirección y fuente. El registro se conserva.</p>');
  if(isZona()){const facts=approvedOverlay(maintenanceDrafts())[keyOf(r).replace('zona9:','')];if(facts)node.querySelector('.detail-content')?.insertAdjacentHTML('beforeend',`<section class="z9-box"><h3>Actualización institucional · capa local revisada</h3>${Object.entries(facts).map(([field,value])=>`<p><strong>${esc(field)}</strong>: ${esc(value.reported)}<br>${esc(value.at)} · ${esc(value.source)}</p>`).join('')}<p>Originales conservados. No modifica Wikidata.</p></section>`);}
  if(isZona()){const services=confirmedServices(languageResearch,keyOf(r).replace('zona9:',''));if(services.length)node.querySelector('.detail-content')?.insertAdjacentHTML('beforeend',`<section class="z9-box"><h3>Servicios lingüísticos documentados</h3>${services.map(s=>`<p>${esc(s.service)} · ${esc(s.language)} · ${esc(s.consultedAt)}<br>${esc(s.source)} · revisión: ${esc(s.reviewer)}</p>`).join('')}</section>`);const parish=parishOf(r);if(parish)node.querySelector('.detail-content')?.insertAdjacentHTML('beforeend',`<p class="source-note">Parroquia: ${esc(parish)}. Asignación por campo documentado o cruce de la coordenada capturada con la capa parroquial municipal; no confirma exactitud del punto.</p>`);}
  document.querySelector<HTMLButtonElement>('#favorite-detail')!.onclick=()=>{try{if(saved.has(qid))saved.delete(qid);else saved.add(qid);localStorage.setItem('mapa-vivo-favorites',JSON.stringify([...saved]));openDetail(qid,false);}catch{document.querySelector('#detail-message')!.textContent='No se pudo guardar el favorito en este navegador.';}};
  document.querySelector<HTMLButtonElement>('#share-detail')!.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);document.querySelector('#detail-message')!.textContent='Enlace copiado con institución y filtros.';}catch{document.querySelector('#detail-message')!.textContent=location.href;}};
  document.querySelector<HTMLButtonElement>('#correct-detail')!.onclick=()=>{contributionTarget=r.qid;contributionName=nameOf(r);section='community';renderShell();};
  document.querySelector<HTMLButtonElement>('#locate-detail')?.addEventListener('click',()=>{setView(false);revealMarker(qid);});
  if(r.images.length){void commonsPhoto(r.images[0]).then(photo=>{if(!photo||selected!==qid||!node.isConnected)return;const element=document.querySelector('#detail-photo')!;element.classList.add('has-photo');element.innerHTML=`<img src="${esc(photo.url)}" alt="Fotografía de ${esc(nameOf(r))}" loading="lazy" decoding="async"><p class="photo-attribution">${esc(photo.author)} · <a href="${esc(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(photo.license)}</a> · Consulta: ${date(photo.retrievedAt)} · <a href="${esc(photo.page)}" target="_blank" rel="noopener noreferrer">Commons</a></p>`;});}
  document.querySelector<HTMLButtonElement>('#close-detail')!.onclick = closeDetail;
  if (r.coordinates.length && !tableView && focus) revealMarker(qid);
  markerIndex.forEach((group,key)=>group.forEach(m=>{m.getElement()?.classList.toggle('selected-marker',key===qid);m.setZIndexOffset(key===qid?1000:0);}));
  document.querySelector<HTMLButtonElement>(`.institution-card[data-qid="${CSS.escape(qid)}"]`)?.scrollIntoView({block:'nearest',behavior:reducedMotion()?'instant':'smooth'});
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
  const rows: unknown[][] = [['ID registro','QID','Nombre es','Nombre en','Descripción es','Descripción en','Tipos QID','Tipos','País','Territorio','Dirección','Coordenadas lat,lon','Alcance científico','Fecha de captura','Temáticas educativas','Fuente','Estado','Mapa Vivo rama principal','Mapa Vivo disciplina principal','Mapa Vivo ramas','Mapa Vivo disciplinas','Mapa Vivo tipo institucional','Mapa Vivo multidisciplinario','Mapa Vivo etiquetas','Mapa Vivo evidencia JSON','QID institucional documentado','Estado de conciliación']];
  filtered().forEach(r => rows.push([keyOf(r),r.qid,r.labels.es,r.labels.en,r.descriptions.es,r.descriptions.en,r.types.map(t=>t.qid).join('; '),r.types.map(t=>t.label).join('; '),r.countries.map(c=>c.label).join('; '),r.territories.map(t=>t.label).join('; '),r.addresses.map(a=>a.text).join('; '),r.coordinates.map(c=>`${c.latitude},${c.longitude}`).join('; '),isScientific(r)?'sí':'por investigar',activeLoad!.dataset!.generated_at,themesOf(r).map(t=>themeLabels[t]).join('; '),r.qid?'Wikidata':'Selección externa local',r.review_status,classificationOf(r).primaryBranch,classificationOf(r).primaryDiscipline,classificationOf(r).branches.join('; '),classificationOf(r).disciplines.join('; '),classificationOf(r).institutionalType,classificationOf(r).multidisciplinary,classificationOf(r).tags.join('; '),JSON.stringify(classificationOf(r).evidence),'external_qid'in r?r.external_qid:r.qid,'reconciliation_status'in r?r.reconciliation_status:'captura-wikidata']));
  const url = URL.createObjectURL(new Blob(['\uFEFF'+rows.map(row=>row.map(csvValue).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const a = document.createElement('a'); a.href=url; a.download=`mapa-vivo-${activeCountry!.code}.csv`; a.click(); setTimeout(()=>URL.revokeObjectURL(url),5000);
}

function renderSection(){
  const target=document.querySelector('#main')!;
  target.innerHTML='<section class="content-page research-page"></section>';
  if(isZona()){
    const root=target.querySelector<HTMLElement>('section')!;const open=(id:string)=>{thematic=emptyTaxonomyFilters();filters={search:'',scope:finalIntegration&&id.startsWith('zona9:')&&territorialMaster?.records.find(r=>'zona9:'+r.id===id)?.selectionFinal?'science':'all',type:'',info:''};layers.inventory=true;selected=id;section='explore';renderShell();};
    if(section==='audit'){mountZonaAudit(root,territorialMaster,activeLoad?.dataset?.records||[],mergeProposals(research?.proposals||[],territory.id),open,activeLoad?.dataset?.generated_at);if(integrated)mountIntegration(root,integrated,allRecords(),open);if(finalIntegration)mountFinalResearch(root,finalIntegration,open);void mountConsolidation(root);return;}
    if(section==='maintenance'){cleanupMaintenance=mountMaintenance(root,territorialMaster,maintenanceProtocol,wordResearch,wordPreview);return;}
    if(section==='method'){root.insertAdjacentHTML('beforeend',`<section class="z9-box"><h2>Fuentes y procedencia</h2><p>DMQ · Wikidata CC0. Captura: ${activeLoad?.dataset?esc(date(activeLoad.dataset.generated_at)):'no disponible'}. Directorio 2019: ${territorialMaster?.records.length??'—'} filas históricas. Word final: ${finalIntegration?.selected??'no disponible'} instituciones; vigencia por campo pendiente. Atribución territorial municipal y licencias en la documentación.</p></section>`);mountZonaDeliverables(root,zonaQueries,territorialMaster,activeLoad?.dataset?.records||[],mergeProposals(research?.proposals||[],territory.id));if(finalIntegration)mountFinalDeliverables(root,finalIntegration);if(finalIntegration?.closing_research)mountClosingDeliverables(root,finalIntegration.closing_research,next=>{section=next==='table'?'explore':next;if(next==='table'||next==='explore')tableView=next==='table';renderShell();});void mountConsolidation(root);return;}
  }
  mountResearch(target.querySelector<HTMLElement>('section')!,{integrated,opportunityCatalog:opportunityRecords(integrated,allRecords()),section,countryCode:activeCountry!.code,countryName:activeCountry!.name,workspace:research,dataset:activeLoad?.dataset||null,wikiRecords:[...(activeLoad?.dataset?.records||[]),...supplemental],openInstitution:id=>{opportunities=true;filters={search:'',scope:'all',type:'',info:''};selected=id;section='explore';renderShell();},filterMissing:value=>{filters={search:'',scope:'all',type:'',info:value};layers.inventory=true;selected=null;section='explore';renderShell();},contributionInstitution:contributionTarget,contributionName,validation});
}

async function boot() {
  (window as Window & {L:typeof L}).L=L;
  await import('leaflet.markercluster');
  app.innerHTML='<main class="loading"><h1>Mapa Vivo · Zona 9</h1><p>Abriendo capturas locales del DMQ…</p></main>';
  [territorialMaster,boundary,parishes,languageResearch,maintenanceProtocol]=await Promise.all([loadMaster(),loadBoundary(),localResource<Geography>('parishes.geojson'),localResource<LanguageResearch>('languages.json'),localResource<Protocol>('protocol.json')]);
  if(maintenanceProtocol)validateProtocol(maintenanceProtocol);
  [wordResearch,wordPreview]=await Promise.all([localResource<WordResearch>('word-research.json'),localResource<WordPreview>('word-preview.json')]);
  finalIntegration=await localResource<FinalIntegration>('final-integration.json');
  if(finalIntegration)try{validateFinalIntegration(finalIntegration);finalIntegration.entity_redirects=entityRedirects.redirects;finalIntegration.closing_research=await localResource<ClosingResearch>('closing.json')||finalIntegration.closing_research;if(finalIntegration.closing_research)validateClosingResearch(finalIntegration.closing_research);}catch(error){finalIntegration=null;importWarnings.push('Integración final no cargada: '+String(error));}
  if(wordResearch)try{validateWordResearch(wordResearch);}catch(error){wordResearch=null;importWarnings.push('Investigación Word no cargada: '+String(error));}
  if(wordPreview)try{validateWordPreview(wordPreview);}catch(error){wordPreview=null;importWarnings.push('Previsualización Word no cargada: '+String(error));}
  if(languageResearch)try{validateLanguages(languageResearch);}catch{languageResearch=null;}
  const p = new URLSearchParams(location.search);
  thematic={selected:(p.get('disciplines')||'').split(',').filter(id=>branchIds.includes(id as keyof typeof taxonomy)||Object.hasOwn(disciplineLabels,id)),mode:p.get('match')==='AND'?'AND':'OR',pending:p.get('taxonomyPending')==='1',planetarium:p.get('planetarium')==='1',multidisciplinary:p.get('multidisciplinary')==='1'};
  section = sections.some(s => s[0] === p.get('section')) ? p.get('section')! : 'explore';
  tableView = p.get('view') === 'table'; selected = p.get('institution')||p.get('qid');
  filters = {search:p.get('search') || '', scope:['science','official','all','research','external'].includes(p.get('scope') || '') ? p.get('scope')! : 'science',type:p.get('type') || '',info:p.get('info') || '',theme:p.get('theme')||'',source:p.get('source')||'',review:p.get('review')||''};
  if(p.has('layers')){const enabled=new Set(p.get('layers')!.split(','));for(const key of Object.keys(layers) as (keyof typeof layers)[])layers[key]=enabled.has(key);}
  areaOnly=p.get('area')==='1';
  const bounds=p.get('bbox')?.split(',').map(Number);if(bounds?.length===4&&bounds.every(Number.isFinite)&&Math.abs(bounds[0])<=90&&Math.abs(bounds[2])<=90&&Math.abs(bounds[1])<=180&&Math.abs(bounds[3])<=180)initialBounds=[[bounds[0],bounds[1]],[bounds[2],bounds[3]]];
  opportunities=p.get('opportunities')==='1';
  contextMode=p.get('context')==='dim'?'dim':p.get('context')==='full'?'full':'clip';
  parishFilter=p.get('parish')||'';languageFilter=p.get('languageService')||'';
  const code = p.get('country');
  if (code) void openCountry(code); else home();
  void loadResearch('ec').then(w=>{homeWorkspace=w;refreshHomeData();});
  await Promise.all(countries.map(async c => {
    allLoads[c.code] = await loadCountry(c);
    refreshHomeData();
  }));
}
void boot().catch(error=>{app.innerHTML=`<main id="main" class="loading"><h1>No se pudo abrir el inventario</h1><p role="alert">${esc(String(error))}</p><p>Conserva los originales y vuelve a importar con el validador. Un fallo no implica ausencia de instituciones.</p><a href="./">Volver a intentar</a></main>`;});
