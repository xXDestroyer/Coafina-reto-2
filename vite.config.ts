import { defineConfig } from 'vite';
import { readFile } from 'node:fs/promises';
// @ts-ignore Node build helper, independently tested with node:test.
import {releaseAssets} from './scripts/release-data.mjs';
// A local research route only. Private original files are NEVER copied to dist/.
export default defineConfig(({mode})=>({ build:{outDir:mode==='review'?'dist-review':mode==='candidate'?'dist-candidate':'dist'}, base: './', server:{fs:{deny:['**/.git/**','**/.env*','**/data/private/**','**/data/external/**','**/data/research/**']}}, plugins:[{name:'reviewed-production-data',async generateBundle(){for(const asset of releaseAssets(mode))this.emitFile(asset);if(mode==='release')this.emitFile({type:'asset',fileName:'research/manifest.json',source:await readFile(new URL('./release/research/manifest.json',import.meta.url),'utf8')});if(mode==='candidate')this.emitFile({type:'asset',fileName:'PUBLICATION-BLOCKED.txt',source:'Local candidate preview only. Distribution approval pending. Do not deploy this directory.'});}}, {
  name:'local-research-workspace',
  configureServer(server) {
    server.middlewares.use('/research/zona9/',async(req,res)=>{const file=(req.url||'').split('?')[0].replace(/^\//,'');if(req.method!=='GET'||!['master.json','boundary.geojson','parishes.geojson','languages.json','protocol.json','word-preview.json','word-research.json','final-integration.json','territories.json','consolidation.json','closing.json'].includes(file)){res.statusCode=404;res.end('{}');return;}try{res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(await readFile(new URL('./data/research/zona9/'+file,import.meta.url)));}catch{res.statusCode=404;res.end('{}');}});
    server.middlewares.use('/research/integration.json', async (req,res)=>{try{if(req.method!=='GET'){res.statusCode=405;res.end();return;}res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(await readFile(new URL('./data/research/jokabel/integration.json',import.meta.url)));}catch{res.statusCode=404;res.end('{}');}});
    server.middlewares.use('/research/ec.json', async (req,res) => {
      if (req.method !== 'GET') {res.statusCode=405;res.end();return;}
      try {const data=await readFile(new URL('./data/research/ec.app.json',import.meta.url));res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(data);}
      catch {res.statusCode=404;res.end(JSON.stringify({error:'Local research not imported. Run python -m pipeline.research.'}));}
    });
  }
}] }));
