import {validateMaster,type TerritorialMaster} from '../domain/zona9';
export interface Geography {type:'FeatureCollection';features:{type:'Feature';properties:Record<string,unknown>;geometry:{type:string;coordinates:unknown}}[]}
export async function localResource<T>(name:string):Promise<T|null>{if(!import.meta.env.DEV)return null;try{const r=await fetch('/research/zona9/'+name,{signal:AbortSignal.timeout(8000)});return r.ok?await r.json():null;}catch{return null;}}
export async function loadMaster(){const d=await localResource<TerritorialMaster>('master.json');return d?validateMaster(d):null;}
