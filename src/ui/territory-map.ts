import L from 'leaflet';
import {invertedRings,inTerritory,parishName,parishKind,type GeoCollection,type GeoFeature,type ContextMode} from '../domain/geography';
import {esc} from './utils';

export interface TerritoryMapOptions {mode:ContextMode;getParish:()=>string;selectParish:(name:string)=>void;changeMode:(mode:ContextMode)=>void;parishCount:(name:string)=>number}
/** An opaque evenodd SVG polygon covers the basemap, including road labels.
 * It is independent of rectangular navigation bounds and stays below markers/controls.
 */
export function createTerritoryMap(map:L.Map,territory:GeoCollection,parishes:GeoCollection|null,options:TerritoryMapOptions){
 for(const [name,z] of [['dmq-mask',500],['dmq-boundary',550],['dmq-parishes',450]] as const){const pane=map.createPane(name);pane.style.zIndex=String(z);if(name==='dmq-mask')pane.style.pointerEvents='none';}
 const renderer=L.svg({pane:'dmq-mask',padding:.5});
 const rings=invertedRings(territory).map(r=>r.map(p=>[p[1],p[0]] as L.LatLngTuple));
 const mask=L.polygon(rings,{pane:'dmq-mask',renderer,stroke:false,fill:true,fillColor:'#FFF9DF',fillOpacity:1,fillRule:'evenodd',interactive:false,smoothFactor:0}).addTo(map);
 const boundary=L.geoJSON(territory as any,{pane:'dmq-boundary',interactive:false,style:{color:'#335C67',weight:2.5,fill:false}}).addTo(map);
 const bounds=boundary.getBounds();map.setMaxBounds(bounds.pad(.18));map.options.maxBoundsViscosity=1;map.setMinZoom(Math.max(1,map.getBoundsZoom(bounds)-1));map.setMaxZoom(19);
 let parishLayer:L.GeoJSON|undefined;
 const style=(feature?:GeoJSON.Feature)=>({color:'#335C67',weight:options.getParish()===parishName(feature as unknown as GeoFeature)?3:1,fillColor:'#E09F3E',fillOpacity:options.getParish()===parishName(feature as unknown as GeoFeature)?.22:.035});
 if(parishes)parishLayer=L.geoJSON(parishes as any,{pane:'dmq-parishes',style,onEachFeature:(feature,layer)=>{
  const f=feature as unknown as GeoFeature;const name=parishName(f);layer.bindTooltip(esc(name)+' · '+esc(parishKind(f))+' · '+options.parishCount(name)+' registros de fuente');
  layer.on('click',(event:L.LeafletMouseEvent)=>{if(inTerritory([event.latlng.lng,event.latlng.lat],territory)){options.selectParish(name);syncSelection();}});
 }});
 function setMode(mode:ContextMode){options.mode=mode;mask.setStyle({fillOpacity:mode==='clip'?1:mode==='dim'?.78:0});map.getContainer().dataset.territoryMode=mode;}
 function recenter(){map.fitBounds(bounds,{padding:[20,20],animate:false});}
 function syncSelection(){parishLayer?.setStyle(style);const select=document.querySelector<HTMLSelectElement>('#z9-map-parish');if(select)select.value=options.getParish();}
 function mountControls(){
  const target=map.getContainer().closest('.explorer-canvas')?.querySelector('.map-layers>div');if(!target)return;
  target.insertAdjacentHTML('afterbegin',`<label>Contexto territorial<select id="dmq-context"><option value="clip">Recorte completo</option><option value="dim">Contexto atenuado</option><option value="full">Contexto completo</option></select></label><p class="source-note">Máscara del límite administrativo real; las instituciones sin coordenadas siguen en la tabla.</p><label class="checkbox-label"><input id="dmq-parishes" type="checkbox" ${parishes?'':'disabled'}>Límites parroquiales · ${parishes?.features.length||0} polígonos</label>${parishes?`<label>Seleccionar parroquia en mapa<select id="z9-map-parish"><option value="">Todas</option>${parishes.features.map(f=>`<option value="${esc(parishName(f))}">${esc(parishName(f))} · ${esc(parishKind(f))} · ${options.parishCount(parishName(f))}</option>`).join('')}</select></label><p>Trazo petróleo: parroquias. Relleno dorado: selección. Conteos de registros, identidades aún pendientes de conciliación.</p><button id="dmq-reset-parish" class="secondary-button">Restablecer parroquia</button>`:'<p>Capa parroquial no disponible en este entorno.</p>'}`);
  const mode=document.querySelector<HTMLSelectElement>('#dmq-context')!;mode.value=options.mode;mode.onchange=()=>{setMode(mode.value as ContextMode);options.changeMode(options.mode);};
  document.querySelector<HTMLInputElement>('#dmq-parishes')!.onchange=e=>{if(!parishLayer)return;if((e.target as HTMLInputElement).checked)parishLayer.addTo(map);else parishLayer.remove();};
  document.querySelector<HTMLSelectElement>('#z9-map-parish')?.addEventListener('change',e=>{options.selectParish((e.target as HTMLSelectElement).value);syncSelection();});
  document.querySelector('#dmq-reset-parish')?.addEventListener('click',()=>{options.selectParish('');syncSelection();});
 }
 setMode(options.mode);return {mountControls,syncSelection,recenter,bounds};
}
