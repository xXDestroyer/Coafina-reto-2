import type {CatalogRecord} from './types';
export type Position=number[];
export type PolygonGeometry={type:'Polygon';coordinates:Position[][]}|{type:'MultiPolygon';coordinates:Position[][][]};
export interface GeoFeature {type:'Feature';properties:Record<string,unknown>;geometry:PolygonGeometry}
export interface GeoCollection {type:'FeatureCollection';features:GeoFeature[]}
export type ContextMode='clip'|'dim'|'full';
export function polygons(g:PolygonGeometry):Position[][][]{return g.type==='Polygon'?[g.coordinates]:g.coordinates;}
export function validateGeometry(g:PolygonGeometry){
 if(!g||!['Polygon','MultiPolygon'].includes(g.type))throw Error('Unsupported territorial geometry');
 const shapes=polygons(g);if(!shapes.length)throw Error('Empty territorial geometry');
 for(const shape of shapes){if(!shape.length)throw Error('Polygon without exterior ring');for(const ring of shape){if(ring.length<4||ring.some(p=>!Number.isFinite(p[0])||!Number.isFinite(p[1])||Math.abs(p[0])>180||Math.abs(p[1])>90)||ring[0][0]!==ring.at(-1)![0]||ring[0][1]!==ring.at(-1)![1])throw Error('Invalid territorial ring');}}
 return g;
}
function onSegment(p:Position,a:Position,b:Position){const cross=(p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]);return Math.abs(cross)<1e-10&&p[0]>=Math.min(a[0],b[0])-1e-10&&p[0]<=Math.max(a[0],b[0])+1e-10&&p[1]>=Math.min(a[1],b[1])-1e-10&&p[1]<=Math.max(a[1],b[1])+1e-10;}
function ringLocation(point:Position,ring:Position[]):'inside'|'outside'|'boundary'{let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if(onSegment(point,a,b))return 'boundary';if((a[1]>point[1])!==(b[1]>point[1])&&point[0]<(b[0]-a[0])*(point[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside?'inside':'outside';}
export function coordinateLocation(point:Position,g:PolygonGeometry):'inside'|'outside'|'boundary'{
 let boundary=false;for(const polygon of polygons(g)){const outer=ringLocation(point,polygon[0]);if(outer==='boundary')boundary=true;if(outer==='outside')continue;let hole=false;for(const ring of polygon.slice(1)){const loc=ringLocation(point,ring);if(loc==='boundary')boundary=true;if(loc==='inside')hole=true;}if(outer==='inside'&&!hole)return boundary?'boundary':'inside';}return boundary?'boundary':'outside';
}
export function inTerritory(point:Position,geo:GeoCollection){return geo.features.some(f=>coordinateLocation(point,f.geometry)!=='outside');}
/** World followed by every exterior and interior ring, rendered with SVG evenodd.
 * Interior holes are masked again; disjoint MultiPolygon parts remain transparent.
 */
export function invertedRings(geo:GeoCollection):Position[][]{return [[[-180,-85],[-180,85],[180,85],[180,-85],[-180,-85]],...geo.features.flatMap(f=>polygons(f.geometry).flat())];}
export function coordinateAssessment(r:CatalogRecord,geo:GeoCollection|null){if(!r.coordinates.length)return 'missing';if(!geo)return 'not-evaluated';const n=r.coordinates.filter(c=>inTerritory([c.longitude,c.latitude],geo)).length;return n===r.coordinates.length?'inside':n?'mixed':'outside';}
export function parishName(f:GeoFeature){return String(f.properties.name||f.properties.dpa_despar||f.properties.DPA_DESPAR||f.properties.nombre||'');}
export function parishKind(f:GeoFeature){return String(f.properties.kind||'rural');}
