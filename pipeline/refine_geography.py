"""Prepare municipal reference geometries without inventing parish boundaries."""
import json
import hashlib
import argparse
from urllib.request import Request,urlopen
from pathlib import Path
from datetime import datetime, timezone
from pipeline.zona9_geography import simplify

ROOT=Path(__file__).resolve().parents[1]


def reduced_ring(ring):
    reduced=simplify(ring)
    return reduced if len(reduced)>=4 else ring


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--fetch-parishes',action='store_true',help='Explicitly capture the municipal service; retained privately until license is clarified');args=parser.parse_args()
    folder=ROOT/'data/research/zona9'
    source=folder/'parishes-all-exact.geojson'
    if args.fetch_parishes and not source.exists():
        url='https://geoquito.quito.gob.ec/server/rest/services/Hosted/Parroquias_DMQ/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson'
        with urlopen(Request(url,headers={'User-Agent':'MapaVivo educational research'}),timeout=60) as response:raw=response.read()
        captured=json.loads(raw)
        if captured.get('type')!='FeatureCollection' or captured.get('exceededTransferLimit') or len(captured.get('features',[]))!=65:raise ValueError('Unexpected/incomplete capture; inspect the municipal service before updating the known reference universe')
        folder.mkdir(parents=True,exist_ok=True);source.write_bytes(raw)
    if not source.exists():raise ValueError('Provide official Parroquias_DMQ capture; no approximate polygons are generated')
    data=json.loads(source.read_text(encoding='utf-8'))
    kinds={};codes=set()
    for feature in data['features']:
        props=feature['properties'];code=str(props['dpa_parroq']);suffix=int(code[-2:])
        if not code.startswith('1701') or code in codes:raise ValueError('Unexpected/duplicate territorial code')
        codes.add(code);kind='urban' if 1<=suffix<=49 else 'rural' if 51<=suffix<=99 else 'undetermined'
        props.update(code=code,name=props['dpa_despar'],kind=kind);kinds[kind]=kinds.get(kind,0)+1
        geometry=feature['geometry'];coords=geometry['coordinates']
        geometry['coordinates']=[[reduced_ring(r) for r in poly] for poly in coords] if geometry['type']=='MultiPolygon' else [reduced_ring(r) for r in coords]
    (folder/'parishes.geojson').write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
    report={'source':'https://geoquito.quito.gob.ec/server/rest/services/Hosted/Parroquias_DMQ/FeatureServer/0','source_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'processed_at':datetime.now(timezone.utc).isoformat(),'counts':kinds,'license':'unverified-local-only','kind_method':'Municipal DPA parish codes: suffix 01–49 urban, 51–99 rural; original attributes retained','simplification_degrees':.00001}
    (folder/'parishes-provenance.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    # This exact service is explicitly listed by the Observatorio under its CC BY 4.0 notice.
    boundary=folder/'boundary.geojson';public=ROOT/'public/geography';public.mkdir(exist_ok=True)
    (public/'dmq.geojson').write_bytes(boundary.read_bytes())
    meta={'title':'Límite DMQ PUGS 2024','source':'https://geoquito.quito.gob.ec/server/rest/services/Hosted/limite_dmq_pugs_a_2024/FeatureServer/0','item_id':'8ffea4a9a5e54ea7a33ca572b294c112','license':'CC-BY-4.0','license_url':'https://creativecommons.org/licenses/by/4.0/','license_evidence':'https://geoquito.quito.gob.ec/observatorio_habitat/Descargas.html','attribution':'Observatorio del Hábitat de Quito / Municipio del Distrito Metropolitano de Quito; límite PUGS 2024','changes':'Copia simplificada a 0.00001 grados para visualización; exacto conservado localmente','sha256':hashlib.sha256(boundary.read_bytes()).hexdigest(),'processed_at':datetime.now(timezone.utc).isoformat()}
    (public/'dmq.metadata.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(report,ensure_ascii=False))


if __name__=='__main__':main()
