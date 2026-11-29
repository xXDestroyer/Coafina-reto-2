import type {ResearchProposal} from '../domain/research';
import {finalSelection,proposalFingerprint} from '../domain/final-selection';
import {download,esc} from './utils';
export function mountFinalSelection(root:HTMLElement,proposals:ResearchProposal[],visible:ResearchProposal[],country:string){
 const key='mapa-vivo-final-selection-v1-'+country;
 let saved:Record<string,string>={};try{saved=JSON.parse(localStorage.getItem(key)||'{}');if(!saved||Array.isArray(saved)||typeof saved!=='object')saved={};}catch{}
 const selected=new Set(Object.keys(saved).filter(id=>proposals.some(p=>p.id===id&&proposalFingerprint(p)===saved[id])));
 const panel=document.createElement('section');panel.className='z9-box';panel.id='final-shortlist';root.querySelector('.proposal-topline')?.after(panel);
 function render(){const result=finalSelection(proposals,[...selected]);panel.innerHTML=`<h2>Preselección del entregable oficial</h2><p>${result.selected.length} seleccionadas · ${result.ready.length} elegibles tras revisión humana. Meta: 5–10 mejoras verificadas de fichas existentes. La preselección no verifica ni elimina investigaciones.</p><p>${result.conflicts.length} ${result.conflicts.length===1?'grupo':'grupos'} con valores alternativos requieren resolución; las creaciones e identidades dudosas no cuentan para esta meta.</p><div class="form-actions"><button id="export-shortlist" class="secondary-button">Exportar preselección y pendientes</button><button id="export-final-ready" class="secondary-button" ${result.meetsTarget?'':'disabled'}>Exportar entregable verificado (5–10)</button><button id="clear-shortlist" class="text-button">Limpiar preselección</button></div>`;
  panel.querySelector('#export-shortlist')!.addEventListener('click',()=>download('zona9-preseleccion.json',JSON.stringify({version:1,scope:'local-preselection-not-verification',...result},null,2)));
  panel.querySelector('#export-final-ready')!.addEventListener('click',()=>{if(result.meetsTarget)download('zona9-propuestas-finales-verificadas.json',JSON.stringify({version:1,proposals:result.ready},null,2));});
  panel.querySelector('#clear-shortlist')!.addEventListener('click',()=>{selected.clear();save();root.querySelectorAll<HTMLInputElement>('[data-final-select]').forEach(i=>i.checked=false);render();});
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(proposals.filter(p=>selected.has(p.id)).map(p=>[p.id,proposalFingerprint(p)]))));}catch{panel.insertAdjacentHTML('beforeend','<p role="alert">No se pudo guardar en este navegador. Exporta la preselección antes de salir.</p>');}}
 root.querySelectorAll<HTMLElement>('.proposal-card').forEach((card,index)=>{const p=visible[index];if(!p)return;card.insertAdjacentHTML('beforeend',`<label class="checkbox-label"><input type="checkbox" data-final-select="${esc(p.id)}" ${selected.has(p.id)?'checked':''}>Preseleccionar para el entregable · aún requiere revisión</label>`);});
 root.querySelectorAll<HTMLInputElement>('[data-final-select]').forEach(input=>input.onchange=()=>{if(input.checked)selected.add(input.dataset.finalSelect!);else selected.delete(input.dataset.finalSelect!);save();render();});render();
}
