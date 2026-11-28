"""Explicit update of OFL fonts and public-domain Natural Earth silhouettes."""
from pathlib import Path
import hashlib
import json
import math
import urllib.request
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]

def obtain(url, target):
    request = urllib.request.Request(url, headers={"User-Agent": "MapaVivo/0.2 educational asset preparation"})
    with urllib.request.urlopen(request, timeout=45) as response:
        content = response.read()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(content)
    return {"url": url, "path": target.relative_to(ROOT).as_posix(), "sha256": hashlib.sha256(content).hexdigest()}

def main():
    files = []
    base = "https://raw.githubusercontent.com/google/fonts/main/ofl/"
    for directory, font, name in [
        ("dancingscript", "DancingScript%5Bwght%5D.ttf", "DancingScript.ttf"),
        ("pressstart2p", "PressStart2P-Regular.ttf", "PressStart2P-Regular.ttf"),
    ]:
        files.append(obtain(base + directory + "/" + font, ROOT / "public/fonts" / name))
        files.append(obtain(base + directory + "/OFL.txt", ROOT / "public/fonts" / (directory + "-OFL.txt")))
    geo_url = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson"
    geo_path = ROOT / "data/raw/design/ne_50m_admin_0_countries.geojson"
    files.append(obtain(geo_url, geo_path))
    geo = json.loads(geo_path.read_bytes())
    for code, iso in [("ec", "ECU"), ("pe", "PER"), ("ve", "VEN")]:
        feature = next(f for f in geo["features"] if f["properties"]["ADM0_A3"] == iso)
        geometry = feature["geometry"]
        polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
        coords = [point for polygon in polygons for ring in polygon for point in ring]
        # Local equirectangular projection, with cos(mid-latitude) longitude scale.
        cosine = math.cos(math.radians((min(p[1] for p in coords) + max(p[1] for p in coords)) / 2))
        projected = [[[(lon*cosine, -lat) for lon, lat in ring] for ring in poly] for poly in polygons]
        points = [p for poly in projected for ring in poly for p in ring]
        west, east = min(p[0] for p in points), max(p[0] for p in points)
        north, south = min(p[1] for p in points), max(p[1] for p in points)
        scale = min(240/(east-west), 180/(south-north))
        dx, dy = (280-(east-west)*scale)/2, (220-(south-north)*scale)/2
        paths = []
        for poly in projected:
            for ring in poly:
                paths.append("M" + "L".join(f"{dx+(x-west)*scale:.2f},{dy+(y-north)*scale:.2f}" for x, y in ring) + "Z")
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220"><path fill="currentColor" fill-rule="evenodd" d="' + ''.join(paths) + '"/></svg>\n'
        target = ROOT / f"public/geography/{code}.svg"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(svg, encoding="utf-8")
        files.append({"path": target.relative_to(ROOT).as_posix(), "sha256": hashlib.sha256(target.read_bytes()).hexdigest(), "source": geo_url, "feature": iso, "license": "public-domain", "projection": "local equirectangular, uniform scale, complete multipart geometry"})
    (ROOT / "public/design-assets.json").write_text(json.dumps({"retrieved_at": datetime.now(timezone.utc).isoformat(), "files": files}, indent=2), encoding="utf-8")
    print("OFL fonts, licenses and three geographic SVGs prepared; originals from Downloads not copied.")

if __name__ == "__main__":
    main()
