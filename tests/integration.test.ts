import {validateInvestigation} from '../src/domain/investigation.ts';
import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import {mergeDrafts,opportunityRecords} from '../src/repositories/integration.ts';
import {validateProposal,isVerified,proposalCSV,importProposals} from '../src/domain/research.ts';
const data=existsSync('data/research/jokabel/integration.json')?JSON.parse(readFileSync('data/research/jokabel/integration.json','utf8')):null;
const check=(name:string,fn:()=>void)=>test(name,{skip:!data},fn);
check('85 original rows, 30 uncertain omissions, 24 property drafts and no fabricated verification',()=>{
 const parts=Object.values(data.countries) as any[];const rows=parts.flatMap(p=>p.matrix);assert.equal(rows.length,85);assert.equal(new Set(rows.map(r=>r.qid||r.id)).size,85);assert.equal(parts.flatMap(p=>p.omissions).length,30);
 const drafts=parts.flatMap(p=>p.workspace.proposals);assert.equal(drafts.length,24);drafts.forEach(p=>{validateProposal(p);assert.equal(isVerified(p),false);assert.equal(p.contributions[0].contributor,'Jokabel Rojas');});
 assert.deepEqual(importProposals(proposalCSV(drafts),true).map(p=>p.contributions),drafts.map(p=>p.contributions));
});
check('one institution per QID and original source ID; coordinates are never invented',()=>{
 for(const [code,part] of Object.entries(data.countries) as any){const original=JSON.parse(readFileSync(`public/data/${code}.json`,'utf8')).records;const result=opportunityRecords(part,original);assert.equal(new Set(result.map(r=>r.qid||r.id)).size,result.length);result.filter(r=>!r.qid).forEach(r=>assert.equal(r.coordinates.length,0));}
});
check('existing and incoming proposals merge evidence without replacing values or verifying identity',()=>{
 const p=data.countries.ec.workspace.proposals[0];const merged=mergeDrafts([p],[{...p,id:'TEST-ONLY'}]);assert.equal(merged.length,1);assert.equal(merged[0].contributions.length,2);assert.equal(isVerified(merged[0]),false);
});

test('local case decisions cannot bypass proposal verification or call an existing QID absent',()=>{
 const d={state:'confirmed-omission',reviewer:'SYNTHETIC TEST ONLY',evidence:'TEST ONLY',url:'https://example.org/test-only',justification:'TEST ONLY',at:'2026-11-28T00:00:00Z'};
 assert.throws(()=>validateInvestigation('Q33506',d));assert.throws(()=>validateInvestigation(null,{...d,state:'verified-proposal'}));assert.throws(()=>validateInvestigation(null,{...d,evidence:' '}));
});
