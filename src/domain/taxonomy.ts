import type { CatalogRecord } from './types.ts';

// Mapa Vivo's educational vocabulary, not Wikidata/UNESCO identifiers.
// SVGs follow the application's existing 24px, rounded outline icon style.
const paths = {
  Leaf:'<path d="M20 4C10 2 3 7 4 14c1 7 13 8 16-10Z"/><path d="M4 21 15 10"/>',
  Users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 5a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5"/>',
  CPU:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4"/>',
  Calculator:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h1m6 0h1M8 15h1m6 0h1M8 19h1m6 0h1"/>',
  Orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-35 12 12)"/>',
  Layers:'<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  Pending:'<circle cx="12" cy="12" r="9"/><path d="M9 8a3 3 0 0 1 6 1c0 2-3 2-3 5m0 3h.01"/>',
};
export const taxonomy = {
  CN:{label:'Ciencias naturales',color:'#16A34A',icon:'Leaf',disciplines:{CN01:'Física',CN02:'Química',CN03:'Biología',CN04:'Astronomía',CN05:'Geografía física y ciencias de la Tierra',CN06:'Oceanografía',CN07:'Paleontología e historia natural',CN08:'Ecología y ciencias ambientales'}},
  CS:{label:'Ciencias humanas y sociales',color:'#9333EA',icon:'Users',disciplines:{CS01:'Sociología',CS02:'Antropología',CS03:'Economía',CS04:'Psicología',CS05:'Arqueología',CS06:'Historia',CS07:'Geografía humana',CS08:'Lingüística'}},
  CA:{label:'Ciencias aplicadas y tecnología',color:'#2563EB',icon:'CPU',disciplines:{CA01:'Medicina y salud',CA02:'Ingeniería',CA03:'Informática',CA04:'Robótica',CA05:'Energía e industria',CA06:'Transporte',CA07:'Ciencias agropecuarias',CA08:'Tecnología espacial'}},
  CF:{label:'Ciencias formales',color:'#D97706',icon:'Calculator',disciplines:{CF01:'Matemáticas',CF02:'Estadística',CF03:'Lógica',CF04:'Computación teórica'}},
} as const;
export type Branch = keyof typeof taxonomy;
export const complements={PL:{label:'Planetario',color:'#4F46E5',icon:'Orbit'},MD:{label:'Multidisciplinario',color:'#64748B',icon:'Layers'},pending:{label:'Clasificación pendiente',color:'#64748B',icon:'Pending'}} as const;
export const branchIds=Object.keys(taxonomy) as Branch[];
export const disciplineLabels:Record<string,string>=Object.fromEntries(branchIds.flatMap(b=>Object.entries(taxonomy[b].disciplines)));
export const isDiscipline=(s:string)=>Object.hasOwn(disciplineLabels,s);
export const branchOf=(s:string):Branch=>s.slice(0,2) as Branch;
export function taxonomyIcon(key:string){const path=paths[key as keyof typeof paths]||paths.Pending;return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;}
export interface ClassificationEvidence { codes:string[];origin:'wikidata-type'|'external-theme'|'document';reference:string;value:string }
export interface EducationalClassification {
  primaryBranch:Branch|null;primaryDiscipline:string|null;branches:Branch[];disciplines:string[];
  tags:string[];institutionalType:'PL'|null;multidisciplinary:boolean;evidence:ClassificationEvidence[];
}
// Only explicit class/category terms; never institution names or guessed collections.
const rules:[string,RegExp][]=[['CN01',/\bfisica\b/],['CN02',/\bquimica\b/],['CN03',/biologi|zoologi|botanic|biodiversidad/],['CN04',/astronomi|planetari/],['CN05',/geologi|ciencias de la tierra|geografia fisica/],['CN06',/oceanografi/],['CN07',/paleontologi|historia natural/],['CN08',/ecologi|ciencias ambientales/],['CS01',/sociologi/],['CS02',/antropologi|etnografi/],['CS03',/economia/],['CS04',/psicologi/],['CS05',/arqueologi/],['CS06',/\bhistoria\b(?! natural| de la medicina)/],['CS07',/geografia humana/],['CS08',/linguisti/],['CA01',/medicina|salud|farmaci/],['CA02',/ingenieri/],['CA03',/informatica/],['CA04',/robotica/],['CA05',/energia|industria/],['CA06',/transporte|ferrocarril|automovil|aviacion|aeronautic/],['CA07',/agropecuari|agricultur|ganader/],['CA08',/tecnologia espacial/],['CF01',/matematic/],['CF02',/estadistica/],['CF03',/\blogica\b/],['CF04',/computacion teorica/]];
const fold=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const branchRules:[Branch,RegExp][]=[['CN',/ciencias naturales/],['CS',/ciencias humanas|ciencias sociales/],['CA',/ciencias aplicadas|ciencia[s]? y tecnologia/],['CF',/ciencias formales/]];
export const thematicSpecialties={ethnography:{label:'Etnografía',relatedDisciplines:['CS02','CS06','CS01']},folklore:{label:'Folklore',relatedDisciplines:['CS02','CS06','CS01']}} as const;
function codesFor(value:string){return [...rules.filter(([,rx])=>rx.test(value)).map(([id])=>id),...branchRules.filter(([,rx])=>rx.test(value)).map(([id])=>id),...(/planetari/.test(value)?['PL']:[])];}
export function classificationOf(r:CatalogRecord):EducationalClassification {
  if(r.educational) return validateClassification(r.educational);
  const evidence:ClassificationEvidence[]=[];
  for(const t of r.types){const codes=codesFor(fold(t.label));if(t.qid==='Q148319'){if(!codes.includes('CN04'))codes.push('CN04');if(!codes.includes('PL'))codes.push('PL');}if(codes.length)evidence.push({codes,origin:'wikidata-type',reference:`https://www.wikidata.org/wiki/${r.qid}#P31`,value:t.label});}
  if('external_theme'in r&&r.external_urls.length){const codes=codesFor(fold(r.external_theme));if(codes.length)evidence.push({codes,origin:'external-theme',reference:r.external_urls[0],value:r.external_theme});}
  const allCodes=[...new Set(evidence.flatMap(e=>e.codes))];
  const disciplines=allCodes.filter(isDiscipline);
  const branches=[...new Set([...allCodes.filter((id):id is Branch=>branchIds.includes(id as Branch)),...disciplines.map(branchOf)])];
  return {primaryBranch:branches.length===1?branches[0]:null,primaryDiscipline:disciplines.length===1&&branches.length===1?disciplines[0]:null,branches,disciplines,tags:[],institutionalType:allCodes.includes('PL')?'PL':null,multidisciplinary:false,evidence};
}
export function validateClassification(c:EducationalClassification):EducationalClassification {
  const supported=new Set(c.evidence.filter(e=>e.reference.trim()&&e.value.trim()).flatMap(e=>e.codes));
  if(c.disciplines.some(d=>!isDiscipline(d)||!supported.has(d))||c.branches.some(b=>!branchIds.includes(b)||!supported.has(b)&&!c.disciplines.some(d=>branchOf(d)===b)))throw Error('Clasificación educativa sin evidencia o identificador válido.');
  if(c.primaryDiscipline&&(!c.disciplines.includes(c.primaryDiscipline)||branchOf(c.primaryDiscipline)!==c.primaryBranch)||c.primaryBranch&&!c.branches.includes(c.primaryBranch))throw Error('Disciplina y rama principal incompatibles.');
  if(c.institutionalType==='PL'&&(!c.disciplines.includes('CN04')||!supported.has('PL')))throw Error('Planetario sin evidencia institucional y astronomía.');
  if(c.multidisciplinary&&!supported.has('MD'))throw Error('Multidisciplinariedad sin evidencia documental.');
  if(c.disciplines.some(d=>!c.branches.includes(branchOf(d))))throw Error('Falta la rama de una disciplina asignada.');
  if(c.tags.some(tag=>!supported.has(`tag:${tag}`)))throw Error('Etiqueta temática sin evidencia documental.');
  return c;
}
export function markerIdentity(r:CatalogRecord){const c=classificationOf(r);const id=c.institutionalType==='PL'?'PL':c.primaryBranch|| (c.multidisciplinary?'MD':'pending');const identity=id in taxonomy?taxonomy[id as Branch]:complements[id as keyof typeof complements];return {id,...identity,multidisciplinary:c.multidisciplinary,classification:c};}
export interface TaxonomyFilters { selected:string[];mode:'OR'|'AND';planetarium:boolean;multidisciplinary:boolean;pending?:boolean }
export const emptyTaxonomyFilters=():TaxonomyFilters=>({selected:[],mode:'OR',planetarium:false,multidisciplinary:false});
export function matchesTaxonomy(r:CatalogRecord,f:TaxonomyFilters){const c=classificationOf(r);if(f.pending&&c.branches.length)return false;if(f.planetarium&&c.institutionalType!=='PL'||f.multidisciplinary&&!c.multidisciplinary)return false;const matches=f.selected.map(id=>branchIds.includes(id as Branch)?c.branches.includes(id as Branch):c.disciplines.includes(id));return !matches.length||(f.mode==='AND'?matches.every(Boolean):matches.some(Boolean));}
export function taxonomyCounts(records:CatalogRecord[]){const unique=[...new Map(records.map(r=>[r.qid||('id'in r?r.id:''),r])).values()];return Object.fromEntries([...branchIds,'PL','MD'].map(id=>[id,unique.filter(r=>id==='PL'?classificationOf(r).institutionalType==='PL':id==='MD'?classificationOf(r).multidisciplinary:classificationOf(r).branches.includes(id as Branch)).length]));}
export function mapLocations(records:CatalogRecord[]){
  return [...new Map(records.map(r=>[r.qid||('id'in r?r.id:''),r])).values()]
    .filter(record=>record.coordinates.length>0).map(record=>({record,coord:record.coordinates[0]}));
}
