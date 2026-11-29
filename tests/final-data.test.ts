import {test} from 'node:test';import assert from 'node:assert/strict';import {existsSync,readFileSync} from 'node:fs';
import {territorialCatalog,territorialView,qualitySummary} from '../src/domain/zona9.ts';
import {validateWordResearch,enrichResearchRecord,localizedFact,wordProposals} from '../src/domain/word-research.ts';
import {zonaWorkspace} from '../src/domain/zona9.ts';
import {mergeWorkspace} from '../src/repositories/integration.ts';
import {matchesTaxonomy,mapLocations,classificationOf} from '../src/domain/taxonomy.ts';
import {finalProposals,validateFinalIntegration} from '../src/domain/final-research.ts';
import {filterRecords} from '../src/domain/catalog.ts';
import {validateProposal,isVerified} from '../src/domain/research.ts';
const available=existsSync('data/research/zona9/final-integration.json');const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
test('final educational view has 41 unique institutions and map positions, preserving the historical inventory',{skip:!available},()=>{
 const master=read('data/research/zona9/master.json'),word=validateWordResearch(read('data/research/zona9/word-research.json'));const external=territorialCatalog(master).map(r=>enrichResearchRecord(r,word));const rows=territorialView([...read('public/data/zona9.json').records,...external],master,'expanded');assert.equal(rows.length,41);assert.equal(new Set(rows.map((r:any)=>r.id)).size,41);assert.equal(mapLocations(rows).length,41);assert.equal(master.records.length,61);assert.equal(rows.filter((r:any)=>['EC150','EC165','EC169','EC174'].includes(r.id.replace('zona9:',''))).length,0);
 assert.equal(filterRecords(rows,{search:'Q18418370',scope:'all',type:'',info:''}).length,1);assert.equal(filterRecords(rows,{search:'EC154',scope:'all',type:'',info:''}).length,1);
 const pl=rows.find((r:any)=>r.id==='zona9:EC162')!;assert.equal(classificationOf(pl).institutionalType,'PL');assert.ok(matchesTaxonomy(pl,{selected:['CN'],mode:'AND',planetarium:true,multidisciplinary:false,pending:false}));
});
test('bilingual content does not alter coordinates or import unsupported verified states',{skip:!available},()=>{
 const word=validateWordResearch(read('data/research/zona9/word-research.json'));const es=localizedFact(word,'EC154','description','es'),en=localizedFact(word,'EC154','description','en');assert.equal(es.fallback,false);assert.equal(en.fallback,false);assert.notEqual(es.facts[0].value,en.facts[0].value);const master=read('data/research/zona9/master.json');const r=territorialCatalog(master).find(r=>r.id==='zona9:EC154')!;assert.equal(enrichResearchRecord(r,word).coordinates[0].longitude,-78.51295006229343);
});
test('Jokabel drafts remain unverified and deduplicate without dropping provenance',{skip:!available},()=>{
 const d=validateFinalIntegration(read('data/research/zona9/final-integration.json'));assert.equal(d.proposals.length,10);const merged=finalProposals(d.proposals,d);assert.equal(merged.length,10);merged.forEach(validateProposal);assert.ok(merged.every(p=>!isVerified(p)));assert.ok(merged.every(p=>p.contributions?.length));assert.equal(qualitySummary(d.wiki).evaluated,d.wiki.length);
 if(existsSync('data/research/ec.app.json')&&existsSync('data/research/jokabel/integration.json')){
  const master=read('data/research/zona9/master.json'),previous=mergeWorkspace(read('data/research/ec.app.json'),read('data/research/jokabel/integration.json').countries.ec),workspace=zonaWorkspace(master,previous,read('public/data/zona9.json').records)!;
  const word=wordProposals(read('data/research/zona9/word-research.json'),master,d.wiki);assert.equal(word.length,3);assert.ok(word.every(p=>p.source_urls.length===0&&!isVerified(p)));assert.equal(finalProposals([...workspace.proposals,...word],d).length,27);
 }
});
