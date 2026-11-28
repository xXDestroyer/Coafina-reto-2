import type {LoadResult,CatalogRecord} from './types.ts';
import type {ResearchWorkspace,ResearchProposal} from './research.ts';
import {isVerified} from './research.ts';
import {taxonomyCounts,classificationOf} from './taxonomy.ts';

/** Count Wikidata entities by QID. External source rows are a separate universe. */
export function homeSummary(loads:Record<string,LoadResult>,workspace:ResearchWorkspace|null,proposals:ResearchProposal[]){
  const captures=Object.entries(loads).filter(([,r])=>r.dataset);
  const records=[...new Map(captures.flatMap(([,load])=>load.dataset!.records).map(r=>[r.qid,r])).values()];
  const official=new Set(captures.flatMap(([,load])=>load.dataset!.records.filter(r=>r.scope_roots.length).map(r=>r.qid)));
  const omissions=workspace?new Set(workspace.findings.filter(f=>f.kind==='possible-scientific-omission').map(f=>f.qid||f.external_id)).size:null;
  return {countries:captures.length,total:records.length,scientific:official.size,complementary:records.filter(r=>!official.has(r.qid)).length,
    withCoordinates:records.filter(r=>r.coordinates.length).length,withoutCoordinates:records.filter(r=>!r.coordinates.length).length,
    possibleOmissions:omissions,verified:new Set(proposals.filter(isVerified).map(p=>JSON.stringify([p.qid,p.property,p.proposed_value]))).size,
    externalRows:workspace?.records.filter(r=>r.kind==='directory').length??null,
    externalSelection:workspace?.records.filter(r=>r.kind==='operational-selection').length??null,
    unclassified:records.filter(r=>!classificationOf(r).branches.length).length,categories:taxonomyCounts(records as CatalogRecord[]),
    captures:captures.map(([code,r])=>({code,date:r.dataset!.generated_at,retained:r.status?.status==='error'}))};
}
export function countrySummary(load:LoadResult|undefined){
  if(!load?.dataset)return null;
  const records=[...new Map(load.dataset.records.map(r=>[r.qid,r])).values()];
  return {total:records.length,official:records.filter(r=>r.scope_roots.length).length,complementary:records.filter(r=>!r.scope_roots.length).length};
}
