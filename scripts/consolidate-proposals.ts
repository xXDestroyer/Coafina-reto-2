import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {zonaWorkspace} from '../src/domain/zona9.ts';
import {mergeWorkspace} from '../src/repositories/integration.ts';
import {wordProposals} from '../src/domain/word-research.ts';
import {finalProposals} from '../src/domain/final-research.ts';
import {proposalKind,isVerified} from '../src/domain/research.ts';
import {proposalConflicts} from '../src/domain/final-selection.ts';
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
const master=read('data/research/zona9/master.json'),final=read('data/research/zona9/final-integration.json'),wiki=read('public/data/zona9.json').records;
final.entity_redirects=read('config/entity-redirects.json').redirects;
if(existsSync('data/research/zona9/closing.json'))final.closing_research=read('data/research/zona9/closing.json');
const workspace=zonaWorkspace(master,mergeWorkspace(read('data/research/ec.app.json'),read('data/research/jokabel/integration.json').countries.ec),wiki)!;
const baseline=finalProposals([...workspace.proposals,...wordProposals(read('data/research/zona9/word-research.json'),master,final.wiki)],{...final,closing_research:undefined});
if(final.closing_research){final.closing_research.baseline={total:baseline.length,kinds:Object.fromEntries(['existing-item','creation','identity','uncertain'].map(k=>[k,baseline.filter(p=>proposalKind(p)===k).length])),ids:baseline.map(p=>p.id)};writeFileSync('data/research/zona9/closing.json',JSON.stringify(final.closing_research,null,2));}
const proposals=finalProposals([...workspace.proposals,...wordProposals(read('data/research/zona9/word-research.json'),master,final.wiki)],final);
const summary={baseline:final.closing_research?.baseline,total:proposals.length,verified:proposals.filter(isVerified).length,kinds:Object.fromEntries(['existing-item','creation','identity','uncertain'].map(k=>[k,proposals.filter(p=>proposalKind(p)===k).length])),conflicts:proposalConflicts(proposals),proposals};
mkdirSync('data/research/consolidation',{recursive:true});writeFileSync('data/research/consolidation/proposals.json',JSON.stringify(summary,null,2));
console.log(JSON.stringify({total:summary.total,verified:summary.verified,kinds:summary.kinds,conflicts:summary.conflicts}));
