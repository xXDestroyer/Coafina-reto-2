import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {coordinateLocation,validateGeometry,invertedRings,coordinateAssessment} from '../src/domain/geography.ts';
import {maintenancePlan} from '../src/domain/maintenance-plan.ts';
import {localizedFact,wordProposals,validateWordResearch,validateWordPreview} from '../src/domain/word-research.ts';
const outer=[[0,0],[5,0],[5,5],[0,5],[0,0]],hole=[[1,1],[2,1],[2,2],[1,2],[1,1]];
const geometry={type:'MultiPolygon',coordinates:[[outer,hole],[[[10,10],[12,10],[12,12],[10,12],[10,10]]]]} as any;
const geo={type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry}]} as any;
test('territorial membership respects holes, borders and disjoint polygons rather than bounding boxes',()=>{
 validateGeometry(geometry);assert.equal(coordinateLocation([3,3],geometry),'inside');assert.equal(coordinateLocation([1.5,1.5],geometry),'outside');assert.equal(coordinateLocation([11,11],geometry),'inside');assert.equal(coordinateLocation([7,7],geometry),'outside');assert.equal(coordinateLocation([0,3],geometry),'boundary');assert.equal(invertedRings(geo).length,4);assert.throws(()=>validateGeometry({type:'Polygon',coordinates:[[[0,0],[1,1],[2,2]]]}));
});
test('coordinate discrepancies retain missing and mixed records',()=>{
 assert.equal(coordinateAssessment({coordinates:[]} as any,geo),'missing');assert.equal(coordinateAssessment({coordinates:[{longitude:3,latitude:3},{longitude:7,latitude:7}]} as any,geo),'mixed');assert.equal(coordinateAssessment({coordinates:[{longitude:7,latitude:7}]} as any,geo),'outside');
});
test('published DMQ geometry has valid rings and documented license',()=>{
 const d=JSON.parse(readFileSync('public/geography/dmq.geojson','utf8'));d.features.forEach((f:any)=>validateGeometry(f.geometry));const meta=JSON.parse(readFileSync('public/geography/dmq.metadata.json','utf8'));assert.equal(meta.license,'CC-BY-4.0');assert.ok(meta.license_evidence.startsWith('https://geoquito.quito.gob.ec/'));
});
test('local parish reference contains distinct urban and rural polygons',{skip:!existsSync('data/research/zona9/parishes.geojson')},()=>{
 const d=JSON.parse(readFileSync('data/research/zona9/parishes.geojson','utf8'));assert.equal(d.features.length,65);assert.equal(new Set(d.features.map((f:any)=>f.properties.code)).size,65);assert.equal(d.features.filter((f:any)=>f.properties.kind==='urban').length,32);assert.equal(d.features.filter((f:any)=>f.properties.kind==='rural').length,33);d.features.forEach((f:any)=>validateGeometry(f.geometry));
});
test('EC154 decision changes selection, preserving the historical original',{skip:!existsSync('data/research/zona9/master.json')},()=>{
 const m=JSON.parse(readFileSync('data/research/zona9/master.json','utf8'));const row=m.records.find((r:any)=>r.id==='EC154');assert.equal(row.inclusion,'provisional-included');assert.equal(row.educationalDecision.primaryDiscipline,'CS06');assert.equal(row.qidCandidate,m.selectionVersion==='final41'?'Q18418370':null);assert.ok(row.original);assert.equal(m.report.rows,61);assert.equal(m.report.included,m.selectionVersion==='final41'?41:45);assert.equal(m.report.excluded,m.selectionVersion==='final41'?20:16);
});
const protocol=JSON.parse(readFileSync('config/maintenance.json','utf8'));
test('maintenance questions depend on historical, missing and recently approved fields',()=>{
 const row={id:'TEST ONLY',name:'SYNTHETIC',hours:'HISTORICAL TEST'} as any;
 const plan=maintenancePlan(row,null,null,{},protocol,new Date('2026-11-28'));assert.match(plan.reasons.hours,/histórico/);assert.ok(plan.reasons.languages);
 const approved=Object.fromEntries(protocol.questions.filter((q:any)=>q.field!=='source').map((q:any)=>[q.field,{reported:'SYNTHETIC',source:'https://example.org/TEST',at:'2026-11-27'}]));assert.equal(maintenancePlan(row,null,null,approved as any,protocol,new Date('2026-11-28')).questions.length,0);
});
test('bilingual fallback is labelled and identical coordinates do not create proposed changes',()=>{
 const fact={id:'TEST',institutionId:'TEST',field:'description',language:'es',value:'SYNTHETIC ONLY'} as any;
 const word={version:'1.0',facts:[fact],history:[]} as any;assert.equal(localizedFact(word,'TEST','description','en').fallback,true);assert.equal(localizedFact(word,'TEST','description','en').language,'es');
 fact.field='coordinates';fact.value={latitude:1,longitude:2};fact.source_urls=[];const master={records:[{id:'TEST',qidCandidate:'Q1',name:'TEST'}]} as any;const wiki=[{qid:'Q1',coordinates:[{latitude:1,longitude:2,precision:null,globe:'Q2'}]}] as any;assert.equal(wordProposals(word,master,wiki).length,0);
});
test('Word review contracts reject unsupported verification and unsafe source URLs',()=>{
 const fact={id:'TEST',institutionId:'TEST',field:'name',language:'es',source_urls:[],semantic_key:'TEST:name:es',provenance:{sha256:'TEST'},verification:'verified',review:{reviewer:'TEST',at:'2026-11-28',justification:'TEST ONLY'}};
 assert.throws(()=>validateWordResearch({version:'1.0',facts:[fact],history:[]} as any));assert.throws(()=>validateWordPreview({version:'1.0',previewId:'a'.repeat(64),document:{sha256:'TEST'},institutions:[{id:'TEST',facts:[{id:'TEST',source_urls:['javascript:alert(1)']}]}],conflicts:[],report:{}} as any));
});
