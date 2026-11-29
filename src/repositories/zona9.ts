import {validateMaster,type TerritorialMaster} from '../domain/zona9';
export type Geography=import('../domain/geography').GeoCollection;
export async function localResource<T>(name:string):Promise<T|null>{if(import.meta.env.PROD&&!['master.json','word-research.json','final-integration.json','territories.json','consolidation.json'].includes(name))return null;try{const r=await fetch(`${import.meta.env.BASE_URL}research/zona9/`+name,{signal:AbortSignal.timeout(8000)});return r.ok?await r.json():null;}catch{return null;}}
export async function loadMaster(){const d=await localResource<TerritorialMaster>('master.json');return d?validateMaster(d):null;}
export async function loadBoundary(){const local=await localResource<Geography>('boundary.geojson');if(local)return local;try{const r=await fetch(`${import.meta.env.BASE_URL}geography/dmq.geojson`,{signal:AbortSignal.timeout(8000)});return r.ok?await r.json() as Geography:null;}catch{return null;}}
