export interface Protocol {version:string;realCallsEnabled:boolean;recordingEnabled:boolean;reviewIntervalsMonths:Record<string,number>;introduction:string;closing:string;questions:{field:string;label:string;question:string}[]}
export interface ReportedFact {field:string;previous:unknown;reported:string;at:string;source:string;status:'pending-human-review';observations:string;needsHumanReview:true}
export interface MaintenanceDraft {version:'1.0';id:string;institutionId:string;contextInstitutionId?:string;mode:'simulation'|'institutional-form';simulation:boolean;consent:boolean;authorized:boolean;confirmedSummary:boolean;source:string;facts:ReportedFact[];history:{decision:'approved-local'|'rejected'|'needs-info';reviewer:string;at:string;justification:string}[]}
export function validateProtocol(p:Protocol){if(p.version!=='1.0'||p.realCallsEnabled!==false||p.recordingEnabled!==false||!p.introduction||!p.closing||!Array.isArray(p.questions)||!p.questions.length)throw Error('Protocolo inválido. Llamadas y grabación deben permanecer desactivadas.');const ids=new Set<string>();for(const q of p.questions){if(!q.field||ids.has(q.field)||!q.question||!q.label)throw Error('Pregunta inválida o duplicada');ids.add(q.field);}for(const n of Object.values(p.reviewIntervalsMonths))if(!Number.isFinite(n)||n<=0)throw Error('Intervalo inválido');return p;}
export function validateMaintenance(d:MaintenanceDraft){
 if(d.version!=='1.0'||!d.id||!d.institutionId||!['simulation','institutional-form'].includes(d.mode)||d.simulation!==(d.mode==='simulation'))throw Error('Contrato de mantenimiento inválido');
 if(d.simulation&&!d.institutionId.startsWith('demo:')||!d.simulation&&d.institutionId.startsWith('demo:'))throw Error('No se pueden mezclar simulación e inventario');
 if(!d.consent||!d.authorized||!d.confirmedSummary)throw Error('Falta consentimiento, autorización o confirmación del resumen');
 if(!/^https?:\/\//.test(d.source))throw Error('Falta fuente pública HTTP(S)');
 if(!Array.isArray(d.facts)||!d.facts.length)throw Error('No hay respuestas estructuradas');
 const fields=new Set<string>();for(const f of d.facts){if(!f.field||fields.has(f.field)||!f.reported.trim()||!Number.isFinite(Date.parse(f.at))||f.status!=='pending-human-review'||f.needsHumanReview!==true||f.source!==d.source)throw Error('Dato inválido o sin revisión');fields.add(f.field);}
 if(!Array.isArray(d.history))throw Error('Falta historial');for(const h of d.history)if(!['approved-local','rejected','needs-info'].includes(h.decision)||!h.reviewer.trim()||!h.justification.trim()||!Number.isFinite(Date.parse(h.at)))throw Error('Decisión humana incompleta');
 return d;
}
export function reviewMaintenance(d:MaintenanceDraft,decision:MaintenanceDraft['history'][number]){return validateMaintenance({...d,history:[...d.history,decision]});}
export function dueFields(protocol:Protocol,verified:Record<string,string>,now:Date){return Object.entries(protocol.reviewIntervalsMonths).filter(([f,n])=>{const when=Date.parse(verified[f]);return !Number.isFinite(when)||now.getTime()-when>=n*30.4375*86400000;}).map(([f])=>f);}
export interface TelephonyAdapter {call(institutionId:string):Promise<never>}
export const disabledTelephony:TelephonyAdapter={async call(){throw Error('Llamadas reales deshabilitadas. Requieren backend, proveedor, autorización y contacto participante verificado.');}};
export function approvedOverlay(drafts:MaintenanceDraft[]){const result:Record<string,Record<string,ReportedFact>>={};for(const d of drafts){validateMaintenance(d);if(d.simulation||d.history.at(-1)?.decision!=='approved-local')continue;for(const f of d.facts)(result[d.institutionId]??={})[f.field]=f;}return result;}
