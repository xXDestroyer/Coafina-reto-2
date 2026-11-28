export type Locale='es'|'en';
let selectedLocale:Locale|null=null;
export function locale():Locale{if(selectedLocale)return selectedLocale;try{const params=new URLSearchParams(location.search);return params.has('lang')?(params.get('lang')==='en'?'en':'es'):localStorage.getItem('mapa-vivo-ui-language')==='en'?'en':'es';}catch{return 'es';}}
export function setLocale(value:Locale){selectedLocale=value;localStorage.setItem('mapa-vivo-ui-language',value);document.documentElement.lang=value;}
export const copy=(es:string,en:string)=>locale()==='en'?en:es;
export const headlineForLocale=()=>copy('¿QUÉ QUIERES DESCUBRIR HOY?','WHAT WOULD YOU LIKE TO DISCOVER TODAY?');
const english:Record<string,string>={Explorar:'Explore',Investigar:'Investigate',Actualizar:'Update','Propuestas de mejora':'Improvement proposals','Participación ciudadana':'Citizen contributions','Revisión local':'Local review','Home, volver al inicio':'Home','Buscar por nombre o QID':'Search by name or QID','Mapa':'Map','Tabla':'Table','Descargar CSV':'Download CSV','Limpiar filtros':'Clear filters','Alcance':'Scope','Clasificación':'Classification','Disponibilidad de información':'Available information','Parroquia documentada':'Documented parish','Servicios lingüísticos confirmados':'Documented language services','Temática educativa':'Educational theme','Procedencia':'Source','Revisión':'Review','Ver listado':'Show list','Ver mapa / tabla':'Show map / table'};
/** Only UI-owned controls/headings are localized. Institutional content is never translated. */
export function localizeInterface(root:HTMLElement,change:()=>void){
 const nav=root.querySelector('.horizon-nav nav')||root.querySelector('.app-header');
 nav?.insertAdjacentHTML('beforeend',`<label class="interface-language"><span class="sr-only">${copy('Idioma de interfaz','Interface language')}</span><select id="interface-language" aria-label="${copy('Idioma de interfaz','Interface language')}"><option value="es">ES</option><option value="en">EN</option></select></label>`);
 const select=root.querySelector<HTMLSelectElement>('#interface-language');if(select){select.value=locale();select.onchange=()=>{setLocale(select.value as Locale);change();};}
 document.documentElement.lang=locale();
 root.querySelectorAll<HTMLElement>('#welcome-title .sr-only,#welcome-title .typewriter-reserve,#typewriter-text').forEach(el=>el.textContent=headlineForLocale());
 if(locale()!=='en')return;
 root.querySelectorAll<HTMLElement>('[data-section]').forEach(button=>{const name=button.getAttribute('aria-label')||'';if(english[name]){button.setAttribute('aria-label',english[name]);button.title=english[name];const span=button.querySelector('span');if(span)span.textContent=english[name];}});
 root.querySelectorAll<HTMLElement>('#map-view,#table-view,#export,#reset,#mobile-toggle').forEach(el=>{const value=el.textContent?.trim()||'';if(english[value]){const svg=el.querySelector('svg')?.outerHTML||'';el.innerHTML=svg+' '+english[value];}});
 root.querySelectorAll<HTMLLabelElement>('.filters>label').forEach(label=>{const node=[...label.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent?.trim());if(node){const text=node.textContent!.trim();if(english[text])node.textContent=english[text];}});
 const search=root.querySelector<HTMLInputElement>('#search');if(search){search.placeholder='Name, theme, parish or QID';search.setAttribute('aria-label','Search by name or QID');}
 const heading=root.querySelector('.panel-heading h1');if(heading)heading.textContent='Places to discover';
 const cardTexts:Record<string,[string,string]>={explore:['Explore','Museums and planetariums in the Metropolitan District of Quito.'],audit:['Investigate','Compare sources and prepare evidence for Wikidata improvements.'],maintenance:['Update','Institutional collaboration and a maintenance assistant prototype.']};
 root.querySelectorAll<HTMLElement>('[data-z9-section]').forEach(card=>{const text=cardTexts[card.dataset.z9Section!];if(!text)return;card.querySelector('strong')!.textContent=text[0];card.querySelector('span')!.textContent=text[1];card.querySelector('.z9-card-call')!.textContent='Open '+text[0].toLowerCase();});
 const subtitle=root.querySelector('.welcome-subtitle');if(subtitle)subtitle.innerHTML='Metropolitan District of Quito · urban and rural parishes.<br><strong>Discover. Connect. Update.</strong>';
 const project=root.querySelector('#project>p');if(project)project.textContent='Mapa Vivo connects museums and planetariums in Quito with students, families and researchers. It compares open data and sources, prepares improvements for Wikidata and supports institutional maintenance through human review.';
 root.querySelectorAll<HTMLAnchorElement>('.horizon-nav nav a').forEach(a=>{if(a.hash==='#project')a.textContent='Project';if(a.hash==='#sources')a.textContent='Sources';});
}
