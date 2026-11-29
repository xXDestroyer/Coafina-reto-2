import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,relative,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {approvedFinalDocument} from './final-documents.mjs';
const root=process.cwd(),dist=resolve(root,'dist');
const errors=[];
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const path=join(dir,e.name);if(e.isSymbolicLink()){errors.push('Symlink: '+relative(root,path));return [];}return e.isDirectory()?files(path):[path];});}
const listed=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
for(const path of listed)if((/\.(xlsx?|docx?|pdf|zip|otf)$/i.test(path)&&!approvedFinalDocument(path,root))||/(^|\/)(data\/research|data\/private|\.integration-local|node_modules|\.venv)\//.test(path)||/(^|\/)\.env(?!\.example$)/.test(path))errors.push('Original/private file remains tracked: '+path);
const all=files(dist);
for(const path of all){const name=relative(dist,path).replaceAll('\\','/');if(/\.(docx?|xlsx?|pdf|zip|otf)$/i.test(name)||/(^|\/)(\.env|private|\.git|\.integration-local)/.test(name)||name==='PUBLICATION-BLOCKED.txt')errors.push('Forbidden production resource: '+name);
 if(/\.(js|json|html|md|txt|css)$/.test(name)){const text=readFileSync(path,'utf8');if(/gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text))errors.push('Secret-like content: '+name);}
}
const read=name=>JSON.parse(readFileSync(join(dist,name),'utf8'));
const master=read('research/zona9/master.json'),final=read('research/zona9/final-integration.json');
const selected=master.records.filter(r=>r.selectionFinal);
if(selected.length!==41||new Set(selected.map(r=>r.id)).size!==41||final.selected!==41||!['factual-minimum-v1','institutional-documented-v2'].includes(master.public_profile))errors.push('Wrong final educational inventory');
if(!existsSync(join(dist,'THIRD_PARTY_NOTICES.txt'))||!existsSync(join(dist,'DATA_SOURCES_AND_LICENSES.md')))errors.push('Missing public attribution');
const metadata=read('geography/dmq.metadata.json'),hash=createHash('sha256').update(readFileSync(join(dist,'geography/dmq.geojson'))).digest('hex');if(metadata.sha256!==hash||metadata.license!=='CC-BY-4.0')errors.push('Boundary provenance mismatch');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`Public artifact audited: ${all.length} files, ${selected.length} institutions, no forbidden tracked originals or detected secret signatures. Git history is not rewritten or certified by this check.`);
