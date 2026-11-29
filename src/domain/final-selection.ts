import {isVerified,proposalKind,type ResearchProposal} from './research.ts';

export function proposalConflicts(proposals:ResearchProposal[]){
 const groups=new Map<string,ResearchProposal[]>();
 for(const p of proposals){if(!p.qid||p.proposed_value===null)continue;const k=p.qid+':'+p.property;groups.set(k,[...(groups.get(k)||[]),p]);}
 return [...groups].filter(([,rows])=>new Set(rows.map(p=>JSON.stringify(p.proposed_value))).size>1).map(([key,rows])=>({key,ids:rows.map(p=>p.id),values:rows.map(p=>p.proposed_value),kind:rows.some(p=>['P17','P31','P131','P279'].includes(p.property)&&!/^Q[1-9]\d*$/.test(String(p.proposed_value)))?'format-or-unresolved-value':'different-proposed-values',status:'needs-human-resolution'}));
}
export function finalSelection(proposals:ResearchProposal[],selectedIds:string[]){
 const ids=new Set(selectedIds);
 const selected=[...new Map(proposals.filter(p=>ids.has(p.id)).map(p=>[p.id,p])).values()];
 const conflicts=proposalConflicts(proposals);
 const ready=[...new Map(selected.filter(p=>proposalKind(p)==='existing-item'&&isVerified(p)&&!conflicts.some(c=>c.ids.includes(p.id))).map(p=>[JSON.stringify([p.qid,p.property,p.proposed_value]),p])).values()];
 return {selected,ready,conflicts,missingIds:[...new Set(selectedIds)].filter(id=>!proposals.some(p=>p.id===id)),meetsTarget:ready.length>=5&&ready.length<=10};
}
export function proposalFingerprint(p:ResearchProposal){return JSON.stringify([p.qid,p.property,p.current_value,p.proposed_value,p.evidence,p.source_urls,p.status,p.reviewed_at]);}
