import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taxonomy,complements,branchIds,classificationOf,markerIdentity,matchesTaxonomy,taxonomyCounts,validateClassification,emptyTaxonomyFilters,mapLocations} from '../src/domain/taxonomy.ts';
import {filterRecords} from '../src/domain/catalog.ts';
import type {Institution} from '../src/domain/types.ts';
const base=JSON.parse(readFileSync('public/data/ec.json','utf8')).records[0] as Institution;
// All constructed classification records below are synthetic test fixtures only.
const record=(labels:string[]):Institution=>({...base,qid:'Q999999999',types:labels.map(label=>({qid:'Q999999998',label})),scope_roots:[],coordinates:[]});
const mixed=record(['museo de paleontología','museo de biología','museo de geología']);
test('taxonomy has unique 28 disciplines and requested identities',()=>{
  const ids=branchIds.flatMap(b=>Object.keys(taxonomy[b].disciplines));assert.equal(ids.length,28);assert.equal(new Set(ids).size,28);
  assert.deepEqual(branchIds.map(b=>taxonomy[b].color),['#16A34A','#9333EA','#2563EB','#D97706']);assert.equal(complements.PL.color,'#4F46E5');assert.equal(complements.MD.icon,'Layers');
});
test('multiple classifications remain one record, preserve evidence and do not presume a primary discipline',()=>{
  const c=classificationOf(mixed);assert.deepEqual(c.disciplines,['CN07','CN03','CN05']);assert.equal(c.primaryBranch,'CN');assert.equal(c.primaryDiscipline,null);assert.equal(c.multidisciplinary,false);assert.equal(c.evidence.length,3);
  assert.equal(taxonomyCounts([mixed,mixed]).CN,1);assert.deepEqual(mixed.types.map(t=>t.label),['museo de paleontología','museo de biología','museo de geología']);
});
test('OR/AND and whole branches have distinct semantics',()=>{
  const f={...emptyTaxonomyFilters(),selected:['CN07','CA01']};assert.equal(matchesTaxonomy(mixed,f),true);assert.equal(matchesTaxonomy(mixed,{...f,mode:'AND'}),false);
  assert.equal(matchesTaxonomy(mixed,{...f,mode:'AND',selected:['CN','CN03']}),true);assert.equal(matchesTaxonomy(mixed,{...f,selected:['CS']}),false);
});
test('planetarium has PL marker and astronomy independently of secondary disciplines',()=>{
  const r=record(['planetario','museo de física']);const c=classificationOf(r);assert.equal(c.institutionalType,'PL');assert.ok(c.disciplines.includes('CN04'));assert.equal(markerIdentity(r).id,'PL');assert.equal(matchesTaxonomy(r,{...emptyTaxonomyFilters(),planetarium:true}),true);
});
test('MD requires documentary evidence and retains individual disciplines',()=>{
  const c={...classificationOf(mixed),multidisciplinary:true};assert.throws(()=>validateClassification(c));
  c.evidence.push({codes:['MD'],origin:'document',reference:'https://example.org/synthetic-test-only',value:'TEST ONLY: multidisciplinary programme'});assert.equal(validateClassification(c).disciplines.length,3);
  assert.equal(markerIdentity({...mixed,educational:c}).id,'CN');assert.equal(markerIdentity({...mixed,educational:{...c,primaryBranch:null}}).id,'MD');
});
test('unclassified institutions use neutral pending marker; names alone never assign disciplines',()=>{
  const r={...record(['museo']),labels:{es:'DEMOSTRACIÓN: Museo Astronómico',en:null}};assert.equal(markerIdentity(r).id,'pending');assert.equal(classificationOf(r).disciplines.length,0);
});
test('an explicit broad branch does not fabricate a discipline',()=>{
  const c=classificationOf(record(['museo de ciencias naturales']));assert.deepEqual(c.branches,['CN']);assert.equal(c.primaryDiscipline,null);assert.equal(c.disciplines.length,0);assert.equal(validateClassification(c),c);
  const crossBranch=classificationOf(record(['museo de biología','museo de ciencias aplicadas']));assert.equal(crossBranch.primaryBranch,null);assert.equal(crossBranch.primaryDiscipline,null);assert.equal(validateClassification(crossBranch),crossBranch);
});
test('category colors have non-text contrast of at least 3:1 on white',()=>{
  const luminance=(hex:string)=>{const rgb=hex.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
  for(const category of [...Object.values(taxonomy),...Object.values(complements)])assert.ok(1.05/(luminance(category.color)+.05)>=3,category.label);
});
test('primary discipline must belong to the primary branch and have evidence',()=>{
  const c=classificationOf(mixed);assert.throws(()=>validateClassification({...c,primaryDiscipline:'CA01'}));assert.throws(()=>validateClassification({...c,disciplines:['CF01']}));
});
test('formal hackathon scope excludes external and complementary disciplines without touching counts',()=>{
  const d=JSON.parse(readFileSync('public/data/ec.json','utf8'));const before=JSON.stringify(d.counts);const records=filterRecords([...d.records,mixed],{search:'',scope:'official',type:'',info:''});assert.equal(records.length,d.counts.scientific);assert.equal(JSON.stringify(d.counts),before);
});
test('clear filters accepts missing coordinates and all disciplines; searches educational names',()=>{
  assert.equal(matchesTaxonomy(mixed,emptyTaxonomyFilters()),true);assert.equal(filterRecords([mixed],{search:'paleontología',scope:'all',type:'',info:'no-coordinates'}).length,1);
});
test('one marker per institution despite repeated coordinates, multiple disciplines or repeated input',()=>{
  const coord={latitude:0,longitude:0,precision:null,globe:'http://www.wikidata.org/entity/Q2'};
  const r={...mixed,coordinates:[coord,coord,{...coord,longitude:1}]};
  assert.equal(mapLocations([r,r,{...mixed,qid:'Q999999997'}]).length,1);
  assert.equal(mapLocations([r])[0].coord,coord);
});
