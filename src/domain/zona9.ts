import type {CatalogRecord,Institution} from './types';
import type {SourceRecord,ResearchWorkspace,ResearchProposal} from './research';
import {classificationOf,branchOf,isDiscipline,validateClassification} from './taxonomy.ts';
import {keyOf} from './catalog.ts';

export interface TerritorialRow {
  id:string;name:string;normalizedName:string;inclusion:string;originalInclusion:string;
  qidCandidate:string|null;identityConfirmed:boolean;disciplines:string[];primaryDiscipline:string|null;
  province:string;canton:string;city:string;parish:string|null;address:string|null;
  classification:string|null;phone:string|null;phones:string[];contactVerified:boolean;
  website:string|null;hours:string|null;source:string|null;additionalSource:string|null;sourceDate:string;
  capturedAt:string|null;historical:boolean;reviewState:string;officialCandidate:string;
  coordinatesCandidate:{latitude:number;longitude:number;identity_confirmed:boolean}[];
  provenance:SourceRecord['provenance'];original:Record<string,unknown>;
  wordClassificationQids?:string[];wordEducationalCodes?:string[];selectionFinal?:boolean;selectionVersion?:string;exclusionReason?:string;reconciliation?:{status:string;qid:string|null;api_exists:boolean;identity_verified:boolean;identity_note?:string};parishCandidate?:{name:string;qid:string|null};researchSources?:{text:string;urls:string[]}[];
  educationalDecision?:{tags:string[];multidisciplinary:boolean;evidence:string;reference:string;institutionalTypeProposed:string;historicalNote:string};
}
export interface TerritorialMaster {version:'zona9-1.0';generated_at:string;territory:'zona9';license:string;selectionVersion?:string;records:TerritorialRow[];proposalsOriginal:Record<string,unknown>[];report:Record<string,unknown>}
export function validateMaster(d:TerritorialMaster){
  if(d.version!=='zona9-1.0'||d.territory!=='zona9'||!Array.isArray(d.records))throw Error('Contrato territorial inválido');
  const ids=new Set<string>();for(const r of d.records){if(!r.id||!r.name||ids.has(r.id)||r.qidCandidate&&!/^Q[1-9]\d*$/.test(r.qidCandidate))throw Error('ID territorial inválido o duplicado');ids.add(r.id);if(!['provisional-included','provisional-excluded','verified-included','pending-review'].includes(r.inclusion))throw Error('Estado de inclusión inválido');}
  return d;
}
export function sourceRecords(master:TerritorialMaster):SourceRecord[]{return master.records.map(r=>({id:`zona9:${r.id}`,external_id:r.id,source_id:'zona9-master',source_family:'ecuador-museums-institutional',kind:'operational-selection',country_qid:'Q736',name:r.name,aliases:[],source_date:r.sourceDate,obtained_at:master.generated_at,license:master.license,normalized:{...r.original,classification:r.classification,city:r.city,province:r.province,address:r.address,theme:r.classification},source_urls:[r.source,r.additionalSource].filter((s):s is string=>!!s),coordinates:[],provenance:r.provenance,review_status:'pending-investigation'}));}
export function territorialCatalog(master:TerritorialMaster):CatalogRecord[]{return master.records.map(r=>{
  const codes=r.disciplines.filter(isDiscipline);const primary=codes.includes(r.primaryDiscipline||'')?r.primaryDiscipline:null;
  const decision=r.educationalDecision;const planetarium=r.wordEducationalCodes?.includes('PL');const decisionCodes=[...codes,...(planetarium?['PL']:[]),...(decision?.multidisciplinary?['MD']:[]),...(decision?.tags.map(t=>'tag:'+t)||[])];
  const educational=validateClassification({primaryBranch:primary?branchOf(primary):null,primaryDiscipline:primary,branches:[...new Set(codes.map(branchOf))],disciplines:codes,tags:decision?.tags||[],institutionalType:planetarium?'PL':null,multidisciplinary:!!decision?.multidisciplinary,evidence:codes.length?[{codes:decisionCodes,origin:'document',reference:decision?.reference||`${r.source||'local-workbook'}#page=${r.provenance.page}`,value:decision?.evidence||`Clasificación candidata del Excel, fila ${r.provenance.row}; ${r.classification||'revisión pendiente'}`}]:[]});
  return {id:`zona9:${r.id}`,qid:null,external_qid:r.reconciliation?.qid||null,reconciliation_status:r.reconciliation?.status,labels:{es:r.name,en:null},descriptions:{es:null,en:null},aliases:{es:[],en:[]},scope_roots:[],types:[],countries:[{qid:'Q736',label:'Ecuador'}],territories:r.parishCandidate?.qid?[{qid:r.parishCandidate.qid,label:r.parishCandidate.name}]:[],operators:[],subjects:[],addresses:r.address?[{text:r.address,language:'es'}]:[],websites:[],images:[],inception:[],coordinates:[],claim_states:{},revision_id:null,modified:null,review_status:'pending-investigation',country_membership:'external-source',selection_country_qid:'Q736',external_source_id:'zona9-master',external_theme:r.classification||'',external_urls:[r.source,r.additionalSource].filter((s):s is string=>!!s),external_city:r.city,external_province:r.province,educational};
});}
export type TerritorialView='official'|'expanded'|'inventory';
export function territorialView(records:CatalogRecord[],master:TerritorialMaster|null,view:TerritorialView){
 const included=new Set(master?.records.filter(r=>['provisional-included','verified-included'].includes(r.inclusion)).map(r=>'zona9:'+r.id));
 if(master?.selectionVersion==='final41'&&view==='expanded')return records.filter(r=>!r.qid&&included.has(keyOf(r)));
 const candidates=new Set(master?.records.filter(r=>included.has('zona9:'+r.id)).map(r=>r.qidCandidate));
 return records.filter(r=>view==='official'?!!r.qid&&r.scope_roots.length>0:view==='inventory'?true:r.qid?r.scope_roots.length>0||candidates.has(r.qid):included.has(keyOf(r)));
}
export const qualityProperties=['P17','label:es','description:es','label:en','description:en','P131','P6375','P625','P31'] as const;
export function insideGeometry(point:number[],geometry:{type:string;coordinates:unknown}):boolean{
 const ring=(r:number[][])=>{let inside=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>point[1])!==(b[1]>point[1])&&point[0]<(b[0]-a[0])*(point[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;};
 const polygons=geometry.type==='MultiPolygon'?geometry.coordinates as number[][][][]:[geometry.coordinates as number[][][]];return polygons.some(p=>ring(p[0])&&!p.slice(1).some(ring));
}
export function qualityValue(r:Institution,p:string):unknown{
 return ({P17:r.countries,'label:es':r.labels.es,'description:es':r.descriptions.es,'label:en':r.labels.en,'description:en':r.descriptions.en,P131:r.territories,P6375:r.addresses,P625:r.coordinates,P31:r.types} as Record<string,unknown>)[p];
}
export function qualityPresent(r:Institution,p:string){const v=qualityValue(r,p);return Array.isArray(v)?v.length>0:!!v;}
export function qualitySummary(records:Institution[]){const unique=[...new Map(records.map(r=>[r.qid,r])).values()];return {evaluated:unique.length,properties:qualityProperties.map(property=>({property,present:unique.filter(r=>qualityPresent(r,property)).length,missing:unique.filter(r=>!qualityPresent(r,property)).map(r=>r.qid)}))};}
export function previewTypeChange(records:Institution[],qid:string,typeQid:string){if(!/^Q[1-9]\d*$/.test(typeQid)||!records.some(r=>r.qid===qid))return null;const before=new Set(records.filter(r=>r.types.some(t=>t.qid===typeQid)).map(r=>r.qid));const after=new Set([...before,qid]);return {hypothetical:true,before:before.size,after:after.size,qid,typeQid,universe:new Set(records.map(r=>r.qid)).size};}
export function zonaWorkspace(master:TerritorialMaster|null,previous:ResearchWorkspace|null,wiki:Institution[]):ResearchWorkspace|null{
 if(!master)return null;
 const qids=new Set([...wiki.map(r=>r.qid),...master.records.flatMap(r=>r.qidCandidate?[r.qidCandidate]:[])]);
 const rows=sourceRecords(master);const masterIds=new Set(master.records.map(r=>r.id));
 const inherited=previous?.records.filter(r=>masterIds.has(String(r.external_id))||previous.matches.some(m=>m.external_id===r.id&&qids.has(m.qid)))||[];
 const proposals=(previous?.proposals||[]).filter(p=>!!p.qid&&qids.has(p.qid));
 for(const [i,o] of master.proposalsOriginal.entries()){
  const property=String(o['Propiedad']).toLowerCase()==='descripción es'?'description:es':String(o['Propiedad']);
  const qid=o['QID']?String(o['QID']):null;let value:unknown=o['Valor propuesto'];
  if(property.startsWith('P')&&!/^Q[1-9]\d*$/.test(String(value)))value=null;
  const same=proposals.find(p=>p.qid===qid&&qid&&p.property===property&&JSON.stringify(p.proposed_value)===JSON.stringify(value));
  const contribution={contributor:'Equipo Eternal Horizon · libro Zona 9',original_id:String(o['ID'])+':'+i,commit:'local-workbook',original:o};
  if(same){proposals[proposals.indexOf(same)]={...same,contributions:[...(same.contributions||[]),contribution]};continue;}
  const row=master.records.find(r=>r.id===o['ID']);
  const draft:ResearchProposal={id:`Z9-${o['ID']}-${i+1}`,qid,institution_name:row?.name||String(o['ID']),external_id:`zona9:${o['ID']}`,property,current_value:o['Valor captura'],proposed_value:value,source_urls:o['Fuente']?[String(o['Fuente'])]:[],evidence:String(o['Evidencia resumida']||''),justification:String(o['Justificación']||''),status:'needs-evidence',reviewer:'',reviewed_at:null,review_history:[],identity_confirmed:false,independent_source_confirmed:false,source_content_checked:false,source_date:row?.capturedAt||null,contributions:[contribution],missing_evidence:['Confirmar identidad, fuente, vigencia y valor; revisión humana pendiente',...(property==='P2936'?['La presencia territorial de una lengua no acredita servicios en el museo']:[])]};
  proposals.push(draft);
 }
 return {schema_version:'2.0',generated_at:master.generated_at,country_qid:'Q736',privacy:'local-research-only',records:[...rows,...inherited],matches:(previous?.matches||[]).filter(m=>qids.has(m.qid)&&inherited.some(r=>r.id===m.external_id)),unmatched:rows.map(r=>r.id),proposals,findings:(previous?.findings||[]).filter(f=>qids.has(f.qid)),reports:previous?.reports||[]};
}
