"""Create a display-only simplified copy; retain the exact municipal geometry."""
import json
import math
import argparse
import hashlib
from datetime import datetime, timezone
from pathlib import Path


def simplify(points, tolerance=.00001):
    if len(points) <= 2: return points
    a, b = points[0], points[-1]
    dx, dy = b[0]-a[0], b[1]-a[1]
    distances = []
    for p in points[1:-1]:
        t = max(0, min(1, ((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy))) if dx or dy else 0
        distances.append(math.hypot(p[0]-a[0]-t*dx, p[1]-a[1]-t*dy))
    maximum = max(distances, default=0)
    if maximum <= tolerance: return [a, b]
    i = distances.index(maximum)+1
    return simplify(points[:i+1], tolerance)[:-1]+simplify(points[i:], tolerance)


if __name__ == '__main__':
    args=argparse.ArgumentParser();args.add_argument('--fetch',action='store_true');options=args.parse_args()
    folder = Path('data/research/zona9');folder.mkdir(parents=True,exist_ok=True)
    sources={'boundary':'https://geoquito.quito.gob.ec/server/rest/services/Hosted/limite_dmq_pugs_a_2024/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson',
             'parishes':'https://geoquito.quito.gob.ec/server/rest/services/web_reference_dmot/division_politica_administrativa/MapServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson'}
    for kind,url in sources.items():
        exact=folder/(kind+'-exact.geojson');display=folder/(kind+'.geojson')
        if not exact.exists():
            if display.exists(): exact.write_bytes(display.read_bytes())
            elif options.fetch:
                from urllib.request import urlopen,Request
                with urlopen(Request(url,headers={'User-Agent':'MapaVivoHackathon/0.1'}),timeout=40) as response: raw=response.read()
                d=json.loads(raw)
                if d.get('type')!='FeatureCollection' or not d.get('features'): raise ValueError('Invalid municipal geometry')
                exact.write_bytes(raw)
            else: print(f'{kind}: missing; run with --fetch or provide official capture');continue
        data=json.loads(exact.read_text(encoding='utf-8'))
        for f in data['features']:
            geometry=f['geometry'];coords=geometry['coordinates']
            geometry['coordinates']=[[simplify(r) for r in polygon] for polygon in coords] if geometry['type']=='MultiPolygon' else [simplify(r) for r in coords]
            f['properties']['display_simplification_degrees']=.00001
        display.write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
        (folder/(kind+'-provenance.json')).write_text(json.dumps({'source':url,'processed_at':datetime.now(timezone.utc).isoformat(),'source_sha256':hashlib.sha256(exact.read_bytes()).hexdigest(),'license':'unverified-local-only','tolerance_degrees':.00001},indent=2),encoding='utf-8')
        print(f'{kind}: display simplified; exact geometry retained. Local-only until license confirmation.')
