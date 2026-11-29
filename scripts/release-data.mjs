import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';

// Explicit allowlist: original documents, raw API responses and Word previews
// are never release assets. Parish geometry requires its own permission review.
export const researchFiles = {
  'zona9/master.json':'data/research/zona9/master.json',
  'zona9/word-research.json':'data/research/zona9/word-research.json',
  'zona9/final-integration.json':'data/research/zona9/final-integration.json',
  'zona9/territories.json':'data/research/zona9/territories.json',
  'zona9/consolidation.json':'data/research/zona9/consolidation.json',
  'ec.json':'data/research/ec.app.json',
  'integration.json':'data/research/jokabel/integration.json',
};
export function releaseAssets(mode, root=process.cwd()) {
  if (!['review','release','candidate'].includes(mode)) return [];
  const review=mode==='review';
  const candidate=mode==='candidate';
  const manifestPath=resolve(root,'release/research/manifest.json');
  if (!review && !existsSync(manifestPath)) throw Error('Falta release/research/manifest.json con revisión de derechos y privacidad. Usa build:review únicamente para revisar localmente.');
  const manifest=review?null:JSON.parse(readFileSync(manifestPath,'utf8'));
  if (!review && !candidate && (manifest.version!==1 || !manifest.reviewer || !manifest.reviewed_at || manifest.distribution_approved!==true)) throw Error('La distribución de los datos no está aprobada.');
  return Object.entries(researchFiles).map(([name,local])=>{
    const path=resolve(root,review?local:'release/research/'+name);
    if(!existsSync(path))throw Error('Falta el dato necesario para el inventario final: '+name);
    const source=readFileSync(path);
    const hash=createHash('sha256').update(source).digest('hex');
    const permission=manifest?.files?.[name];
    if(!review && !candidate && (!permission?.license || !permission?.rights_evidence || permission.sha256!==hash || permission.privacy_reviewed!==true)) throw Error('Derechos, privacidad o integridad pendientes: '+name);
    if(candidate && permission?.sha256!==hash)throw Error('El candidato cambió sin regenerar su manifiesto: '+name);
    JSON.parse(source.toString('utf8'));
    return {type:'asset',fileName:'research/'+name,source};
  });
}
