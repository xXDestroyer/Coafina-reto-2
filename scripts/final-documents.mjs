import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';

// Narrow exception for reviewed final team documents in the Git source tree.
// This never authorises document files in dist, private research, or arbitrary originals.
export function approvedFinalDocument(path,root=process.cwd()) {
  if(!/^entregables\/documentos\/[^/\\]+\.(?:docx|xlsx|pdf)$/i.test(path))return false;
  if(path.split('/').some(part=>part==='..'||part==='.'))return false;
  const manifestPath=resolve(root,'entregables/manifest.json');
  if(!existsSync(manifestPath))return false;
  try {
    const manifest=JSON.parse(readFileSync(manifestPath,'utf8'));
    const file=manifest.files?.find(f=>f.path===path);
    return !!(manifest.documents_received&&manifest.selection_approved&&file?.kind==='team-document'&&file.selected_by_user&&file.permission?.status==='approved'&&file.permission.evidence&&file.license==='CC-BY-4.0'&&/^[a-f0-9]{64}$/.test(file.sha256)&&createHash('sha256').update(readFileSync(resolve(root,path))).digest('hex')===file.sha256);
  }catch{return false;}
}
