"""Create a display-only simplified copy; retain the exact municipal geometry."""
import json
import math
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
    folder = Path('data/research/zona9'); exact = folder/'boundary-exact.geojson'
    if not exact.exists(): exact.write_bytes((folder/'boundary.geojson').read_bytes())
    data = json.loads(exact.read_text(encoding='utf-8'))
    for f in data['features']:
        f['geometry']['coordinates'] = [simplify(r) for r in f['geometry']['coordinates']]
        f['properties']['display_simplification_degrees'] = .00001
    (folder/'boundary.geojson').write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
    print('Display geometry simplified; exact geometry retained for spatial membership.')
