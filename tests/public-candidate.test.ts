import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import {validateMaster,territorialCatalog,territorialView} from '../src/domain/zona9.ts';
import {validateWordResearch,enrichResearchRecord} from '../src/domain/word-research.ts';
import {validateFinalIntegration} from '../src/domain/final-research.ts';
const candidateAvailable=existsSync('release/research/manifest.json');
const consolidationAvailable=existsSync('data/research/zona9/consolidation.json');
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
test('institutional release preserves 41 unique bilingual records and keeps source documents internal',{skip:!candidateAvailable},()=>{
 const m=validateMaster(read('release/research/zona9/master.json')),w=validateWordResearch(read('release/research/zona9/word-research.json')),f=validateFinalIntegration(read('release/research/zona9/final-integration.json'));
 const rows=territorialView(territorialCatalog(m).map(r=>enrichResearchRecord(r,w)),m,'expanded');assert.equal(rows.length,41);assert.equal(new Set(rows.map(r=>'id'in r?r.id:r.qid)).size,41);assert.equal(rows.filter(r=>r.coordinates.length).length,41);assert.ok(rows.every(r=>r.labels.es&&r.labels.en));assert.equal(rows.filter(r=>r.descriptions.es&&r.descriptions.en).length,40);assert.ok(!w.facts.some(f=>f.institutionId==='EC131'&&f.field==='description'));assert.ok(rows.some(r=>'id'in r&&r.id==='zona9:EC154'));assert.equal(f.historical,61);
 assert.ok(!('originalSheets'in m));assert.ok(w.facts.every(f=>!f.raw_value));assert.ok(m.records.every(r=>Object.keys(r.original).length===0));assert.ok(w.facts.some(f=>f.field==='hours'));assert.ok(w.facts.some(f=>f.field==='email')); const manifest=read('release/research/manifest.json');if(manifest.distribution_approved)assert.ok(manifest.files['zona9/master.json'].privacy_reviewed&&manifest.files['zona9/master.json'].rights_evidence);
});
test('eleven QIDs are distinct from newly resolved museum identities and query failures are not empty results',{skip:!consolidationAvailable},()=>{
 const d=read('data/research/zona9/consolidation.json');assert.equal(d.qid_comparison.length,11);assert.equal(d.current.api_existing_new_ids,11);assert.equal(d.current.newly_resolved_institutions,0);assert.equal(d.current.already_retained_in_selected,5);assert.equal(d.qid_comparison.find((r:any)=>r.id==='EC132').decision,'related-not-adopted');assert.equal(d.queries.length,5);assert.ok(d.queries.find((q:any)=>q.file.startsWith('dmq-02')).table_preserves_unlocated);assert.equal(d.proposal_summary.baseline.total,26);assert.equal(d.proposal_summary.total,29);assert.equal(d.proposal_summary.verified,0);
});
