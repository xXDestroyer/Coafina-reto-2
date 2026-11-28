import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {homeSummary,countrySummary} from '../src/domain/home.ts';
import type {LoadResult} from '../src/domain/types.ts';
import type {ResearchWorkspace} from '../src/domain/research.ts';
const loads:Record<string,LoadResult>=Object.fromEntries(['ec','pe','ve'].map(code=>[code,{dataset:JSON.parse(readFileSync(`public/data/${code}.json`,'utf8')),status:null,error:null}]));
test('home statistics use actual unique QIDs, keep coordinate-free records and partition the inventory',()=>{
  const summary=homeSummary(loads,null,[]);const records=[...new Map(Object.values(loads).flatMap(r=>r.dataset!.records).map(r=>[r.qid,r])).values()];
  assert.equal(summary.total,records.length);assert.equal(summary.withCoordinates+summary.withoutCoordinates,summary.total);assert.equal(summary.scientific+summary.complementary,summary.total);assert.equal(summary.possibleOmissions,null);assert.equal(summary.externalRows,null);assert.equal(summary.verified,0);
  assert.equal(homeSummary({...loads,duplicate:loads.ec},null,[]).total,summary.total);
});
test('missing data is unavailable, not an empty national census',()=>{
  assert.equal(countrySummary(undefined),null);assert.equal(countrySummary({dataset:null,status:null,error:'SYNTHETIC TEST FAILURE'}),null);assert.equal(homeSummary({},null,[]).countries,0);
});
test('external rows and uncertain omissions never inflate institution or verified totals',()=>{
  const path='data/research/ec.app.json';if(!existsSync(path))return;
  const workspace=JSON.parse(readFileSync(path,'utf8')) as ResearchWorkspace;
  const summary=homeSummary(loads,workspace,workspace.proposals);
  assert.equal(summary.externalRows,workspace.records.filter(r=>r.kind==='directory').length);
  assert.equal(summary.possibleOmissions,new Set(workspace.findings.filter(f=>f.kind==='possible-scientific-omission').map(f=>f.qid||f.external_id)).size);
  assert.equal(summary.total,homeSummary(loads,null,[]).total);assert.equal(summary.verified,0);
});
test('only open font files ship, with their licenses, and geographic assets match provenance hashes',()=>{
  const manifest=JSON.parse(readFileSync('public/design-assets.json','utf8'));
  for(const f of manifest.files)assert.equal(createHash('sha256').update(readFileSync(f.path)).digest('hex'),f.sha256);
  for(const license of ['dancingscript','pressstart2p'])assert.match(readFileSync(`public/fonts/${license}-OFL.txt`,'utf8'),/SIL OPEN FONT LICENSE Version 1.1/);
  assert.equal(existsSync('public/fonts/SangRatu.otf'),false);assert.equal(existsSync('public/fonts/PixelGamer-Regular.otf'),false);
  for(const code of ['ec','pe','ve']){const svg=readFileSync(`public/geography/${code}.svg`,'utf8');assert.match(svg,/viewBox="0 0 280 220"/);assert.ok(svg.length>500);assert.doesNotMatch(svg,/<script|href=/g);}
});
