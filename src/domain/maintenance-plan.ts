import type {Protocol,ReportedFact} from './maintenance';
import type {TerritorialRow} from './zona9';
import type {WordResearch,WordPreview} from './word-research.ts';
import {activeFacts,factText} from './word-research.ts';
export function maintenancePlan(row:TerritorialRow|undefined,word:WordResearch|null,preview:WordPreview|null,approved:Record<string,ReportedFact>,protocol:Protocol,now:Date){
 const historical:Record<string,unknown>={name:row?.name,address:row?.address,hours:row?.hours,phone:row?.phone,website:row?.website};
 const known:Record<string,{value:unknown;source:string;at:string|null;historical:boolean;status:string}>={};
 const reasons:Record<string,string>={};const tasks:Protocol['questions']=[];
 for(const question of protocol.questions){const field=question.field;if(field==='source')continue;
  const selected=activeFacts(word,row?.id||'',field).filter(f=>f.language==='es');const documented=selected.length?selected:activeFacts(word,row?.id||'',field);
  const approvedFact=approved[field];const first=documented[0];
  const recent=(at:string|null|undefined)=>{const age=now.getTime()-Date.parse(at||'');return Number.isFinite(age)&&age>=0&&age<(protocol.reviewIntervalsMonths[field]||12)*30.4375*86400000;};
  const resolved=documented.some(f=>f.conflictResolved);const conflict=(!resolved&&preview?.conflicts.some(c=>c.institutionId===row?.id&&c.field===field))||documented.some(f=>f.conflict&&!f.conflictResolved);
  if(approvedFact)known[field]={value:approvedFact.reported,source:approvedFact.source,at:approvedFact.at,historical:false,status:'Aprobado localmente'};
  else if(first)known[field]={value:documented.map(f=>factText(f.value)).join('; '),source:first.source_urls.length?first.source_urls.join('; '):'Bibliografía de ficha, sin atribución individual: '+(first.source_context_urls||[]).join('; '),at:first.consultedAt||null,historical:!!first.historical,status:'Word definitivo · revisión documental del equipo'};
  else if(historical[field])known[field]={value:historical[field],source:row?.source||'Directorio 2019',at:null,historical:true,status:'Histórico · pendiente'};
  const fresh=approvedFact?recent(approvedFact.at):!!first&&!first.historical&&first.evidenceChecked&&recent(first.consultedAt);
  const reason=conflict?'Diferencia documental o bilingüe pendiente de aclarar':!known[field]?'Información no disponible':known[field].historical?'Dato histórico: confirmar vigencia':!fresh?'Falta confirmación reciente y fuente contrastada':'';
  if(reason){reasons[field]=reason;tasks.push({...question,question:conflict?'Necesitamos aclarar información diferente entre fuentes. '+question.question:question.question});}
 }
 const source=protocol.questions.find(q=>q.field==='source');if(tasks.length&&source)tasks.push(source);
 return {known,reasons,questions:tasks,needsReview:tasks.length>0};
}
