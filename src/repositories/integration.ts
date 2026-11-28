import {validateProposal} from '../domain/research.ts';
import type {ResearchWorkspace,ResearchProposal} from '../domain/research';
import type {CatalogRecord,Institution} from '../domain/types';
import {externalCatalog} from '../domain/external-catalog.ts';
export interface MatrixRow{id:string;qid:string|null;name:string;country:string;original:Record<string,unknown>;state:string;needs:string[];provenance:unknown}
export interface IntegratedCountry{queryAudit?:{file:string;text:string;status:string;rows?:number;error?:string;at?:string}[];matrix:MatrixRow[];omissions:{id:string;name:string;city:string|null;province:string|null;original_classification:string|null;source:string;page:number|null;identity_note:string}[];outside:Institution[];workspace:ResearchWorkspace}
let cache:Promise<Record<string,IntegratedCountry>>|undefined;
export function loadIntegration():Promise<Record<string,IntegratedCountry>>{
  return cache??=(!import.meta.env.DEV?Promise.resolve<Record<string,IntegratedCountry>>({}):fetch('/research/integration.json',{signal:AbortSignal.timeout(8000)}).then(r=>r.ok?r.json():null).then(d=>d?.version==='1.0'?validateIntegration(d.countries):{}).catch(()=>({} as Record<string,IntegratedCountry>)));
}
export function mergeDrafts(base:ResearchProposal[],incoming:ResearchProposal[]){
  const result=base.map(p=>({...p}));
  for(const p of incoming){const old=result.find(x=>x.qid===p.qid&&x.property===p.property&&(p.proposed_value===null||JSON.stringify(x.proposed_value)===JSON.stringify(p.proposed_value)));if(old){old.evidence+='\n'+p.evidence;old.source_urls=[...new Set([...old.source_urls,...p.source_urls])];old.missing_evidence=[...new Set([...(old.missing_evidence||[]),...(p.missing_evidence||[])])];old.contributions=[...(old.contributions||[]),...(p.contributions||[])];}else result.push(p);}
  return result;
}
export function mergeWorkspace(base:ResearchWorkspace|null,part:IntegratedCountry|undefined){if(!part)return base;const w=part.workspace;return base?{...base,records:[...base.records,...w.records],matches:[...base.matches,...w.matches],proposals:mergeDrafts(base.proposals,w.proposals),reports:[...base.reports,...w.reports]}:w;}
export function opportunityRecords(part:IntegratedCountry|undefined,existing:CatalogRecord[]):CatalogRecord[]{
  if(!part)return existing;
  const result=[...existing];const ids=new Set(result.map(r=>r.qid||('id'in r?r.id:'')));
  for(const r of part.outside)if(!ids.has(r.qid)){result.push(r);ids.add(r.qid);}
  // Shared original directory ID is provenance identity, not a fuzzy name merge.
  for(const o of part.omissions){const key='jokabel-omission:'+o.id;if(result.some(r=>'id'in r&&(r.id.endsWith(':'+o.id)||r.id===key)))continue;
    const template=externalCatalog({schema_version:'2.0',generated_at:part.workspace.generated_at,country_qid:part.workspace.country_qid,privacy:'local-research-only',records:[{...part.workspace.records[0],id:key,name:o.name,aliases:[],kind:'operational-selection',coordinates:[],source_urls:[],normalized:{theme:'',city:o.city,province:o.province,evidence:o.source+' · p. '+o.page+' · '+o.identity_note}}],matches:[],unmatched:[],proposals:[],findings:[],reports:[]})[0];if(template)result.push(template);
  }return result;
}

export function validateIntegration(parts:Record<string,IntegratedCountry>){
 for(const [code,p] of Object.entries(parts)){
  if(!['ec','pe','ve'].includes(code)||!Array.isArray(p.matrix)||!Array.isArray(p.omissions)||!p.workspace||!Array.isArray(p.outside))throw Error('Invalid integrated research contract');
  if(p.workspace.country_qid!==({ec:'Q736',pe:'Q419',ve:'Q717'} as Record<string,string>)[code]||p.matrix.some(r=>r.country!==code))throw Error('Research country mismatch');
  const ids=new Set<string>();for(const r of p.matrix){if(!r.id||!r.name||ids.has(r.id)||r.qid&&!/^Q[1-9]\d*$/.test(r.qid))throw Error('Invalid or duplicate matrix ID');ids.add(r.id);}
  p.workspace.proposals.forEach(validateProposal);
  for(const r of p.outside)for(const c of r.coordinates)if(!Number.isFinite(c.latitude)||!Number.isFinite(c.longitude)||Math.abs(c.latitude)>90||Math.abs(c.longitude)>180)throw Error('Invalid research coordinate');
 }return parts;
}
