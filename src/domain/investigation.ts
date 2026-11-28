export const investigationStates={'possible-match':'Posible coincidencia','pending-investigation':'Pendiente de investigación','identity-confirmed':'Identidad institucional confirmada','insufficient-classification':'Clasificación insuficiente','missing-information':'Información faltante','confirmed-omission':'Omisión confirmada','pending-proposal':'Propuesta pendiente de revisión','verified-proposal':'Propuesta verificada','rejected':'Caso descartado','uncertain':'Caso dudoso'};
export interface InvestigationDecision{state:string;reviewer:string;evidence:string;url:string;justification:string;at:string}
export function validateInvestigation(qid:string|null,d:InvestigationDecision){
 if(!Object.hasOwn(investigationStates,d.state)||d.state==='verified-proposal')throw Error('Las propuestas verificadas requieren el panel de revisión y sus validadores.');
 if(qid&&d.state==='confirmed-omission')throw Error('Ya existe un QID: investigar clasificación o campos, no ausencia de todo Wikidata.');
 if(!d.reviewer.trim()||!d.evidence.trim()||!d.justification.trim()||!Number.isFinite(Date.parse(d.at))||!/^https?:\/\//.test(d.url))throw Error('Revisor, evidencia, URL HTTP(S), fecha y justificación son obligatorios.');
 return d;
}
