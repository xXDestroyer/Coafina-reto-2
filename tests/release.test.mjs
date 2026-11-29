import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {releaseAssets,researchFiles} from '../scripts/release-data.mjs';
test('release refuses unavailable or unreviewed research instead of silently deploying an old inventory',()=>{
 const root=mkdtempSync(join(tmpdir(),'mapa-release-'));
 try{assert.throws(()=>releaseAssets('release',root),/manifest/);assert.deepEqual(releaseAssets('production',root),[]);
 const manifest={version:1,reviewer:'TEST ONLY',reviewed_at:'2026-11-29',distribution_approved:false,files:{}};
 mkdirSync(join(root,'release/research'),{recursive:true});
 const save=()=>writeFileSync(join(root,'release/research/manifest.json'),JSON.stringify(manifest));save();
 assert.throws(()=>releaseAssets('release',root),/no está aprobada/);
 manifest.distribution_approved=true;
 save();assert.throws(()=>releaseAssets('release',root),/Falta el dato necesario/);
 for(const name of Object.keys(researchFiles)){const path=join(root,'release/research',name);mkdirSync(dirname(path),{recursive:true});writeFileSync(path,'{}');manifest.files[name]={sha256:createHash('sha256').update('{}').digest('hex'),license:'TEST ONLY',rights_evidence:'SYNTHETIC FIXTURE',privacy_reviewed:true};}
 save();assert.equal(releaseAssets('release',root).length,7);
 writeFileSync(join(root,'release/research/ec.json'),'{"changed":true}');assert.throws(()=>releaseAssets('release',root),/integridad/);
 }finally{rmSync(root,{recursive:true,force:true});}
});
test('review artifact excludes source documents, previews and unlicensed parish geometry',()=>{
 assert.ok(!Object.keys(researchFiles).some(n=>/preview|parishes|docx|xlsx|entity-validation/.test(n)));
 const scripts=JSON.parse(readFileSync('package.json','utf8')).scripts;assert.equal(scripts.build,'npm run build:release');const main=readFileSync('src/main.ts','utf8');assert.ok(!main.includes('distance-sort'));assert.ok(!main.includes('sortByDistance'));assert.ok(!main.includes('class="data-credit"'));assert.ok(main.includes('id="search-area"'));assert.ok(main.includes('id="geolocate"'));assert.ok(main.includes('class="explorer-filters"'));assert.ok(main.includes('Fuentes y procedencia'));
});
