import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import {validateClosingResearch,finalProposals} from '../src/domain/final-research.ts';
import {isVerified} from '../src/domain/research.ts';
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
const available=existsSync('data/research/zona9/closing.json');
test('closing document has six institutions and eight actions, with technical support separate from human verification',{skip:!available},()=>{
 const d=validateClosingResearch(read('data/research/zona9/closing.json'));assert.equal(d.institutions,6);assert.equal(d.actions,8);assert.equal(d.documentary_supported,7);assert.equal(d.team_verified,0);assert.equal(d.manual_edits,0);assert.ok(d.proposals.every(p=>!isVerified(p)));assert.equal(d.proposals.filter(p=>p.status==='needs-evidence').length,1);assert.equal(d.proposals.find(p=>p.qid==='Q21869596')?.proposed_value,'Q1002025');assert.ok(d.proposals.every(p=>p.current_value!==null&&p.source_urls.length));
});
test('closing evidence merges idempotently and preserves the original 26-proposal cohort',{skip:!available},()=>{
 const closing=read('data/research/zona9/closing.json'),summary=read('data/research/consolidation/proposals.json');const d={...read('data/research/zona9/final-integration.json'),closing_research:closing,entity_redirects:read('config/entity-redirects.json').redirects};
 const merged=finalProposals(summary.proposals,d),again=finalProposals(merged,d);assert.equal(merged.length,29);assert.equal(again.length,29);assert.equal(closing.baseline.total,26);assert.deepEqual(closing.baseline.kinds,{'existing-item':17,creation:4,identity:0,uncertain:5});assert.equal(new Set(merged.map(p=>p.id)).size,29);assert.equal(merged.filter(isVerified).length,0);assert.deepEqual(again.map(p=>p.evidence),merged.map(p=>p.evidence));assert.ok(merged.some(p=>p.merged_ids?.includes('CLOSING-EC130-P131')));
});
