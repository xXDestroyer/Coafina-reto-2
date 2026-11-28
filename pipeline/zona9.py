"""Reproducible local-only DMQ master. Originals and all sheet rows are retained.

No nominal reconciliation is promoted to confirmed identity. No calls are made.
"""
import argparse
import copy
import hashlib
import json
import re
import shutil
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]


def fold(value):
    return ''.join(c for c in unicodedata.normalize('NFD', str(value or '')) if not unicodedata.combining(c)).strip().casefold()


def phone_candidates(value):
    # Syntactic candidates only. Historical contact is never marked verified.
    found = re.findall(r'(?:\+593|\(0[2-7]\)|0[2-7])[\s\d-]{6,15}', str(value or ''))
    return [re.sub(r'\D', '', n) for n in found]


def in_ring(x, y, ring):
    inside = False
    for a, b in zip(ring, ring[1:] + ring[:1]):
        if (a[1] > y) != (b[1] > y) and x < (b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:
            inside = not inside
    return inside


def contains(point, geometry):
    polygons = geometry['coordinates'] if geometry['type'] == 'MultiPolygon' else [geometry['coordinates']]
    return any(in_ring(point[0], point[1], p[0]) and not any(in_ring(point[0], point[1], hole) for hole in p[1:]) for p in polygons)


def read_sheets(path):
    if path.suffix.lower() == '.xlsx':
        workbook = load_workbook(path, data_only=True, read_only=True)
        sheets = {}
        for s in workbook:
            values = list(s.values)
            headers = [str(x or '') for x in values[0]]
            if len(headers) != len(set(headers)):
                raise ValueError(f'Duplicate column headers: {s.title}')
            sheets[s.title] = [dict(zip(headers, row)) for row in values[1:] if any(v is not None for v in row)]
        return sheets
    if path.suffix.lower() == '.json':
        return json.loads(path.read_text(encoding='utf-8-sig'))
    if path.suffix.lower() == '.csv':
        import csv
        return {'Inventario DMQ': list(csv.DictReader(path.open(encoding='utf-8-sig', newline='')))}
    raise ValueError('Use XLSX, CSV or JSON sheet dictionary.')


def import_master(path, config=None):
    config = config or json.loads((ROOT/'config/imports/zona9.json').read_text(encoding='utf-8'))
    sheets = read_sheets(path)
    rows = sheets[config['sheet']]
    mapping = config['fields']
    required = [mapping[k] for k in ['id', 'name', 'inclusion', 'canton']]
    if not rows or any(k not in rows[0] for k in required):
        raise ValueError('Missing required columns: '+', '.join(required))
    errors, records, ids, names = [], [], set(), {}
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    now = datetime.now(timezone.utc).isoformat()
    for index, original in enumerate(rows, 2):
        v = {k: original.get(col) for k, col in mapping.items()}
        rid = str(v['id'] or '')
        if not rid or rid in ids or not str(v['name'] or '').strip():
            raise ValueError(f'Missing/duplicate ID or name at row {index}: {rid}')
        ids.add(rid)
        name_key = fold(v['name'])
        duplicate = names.setdefault(name_key, [])
        duplicate.append(rid)
        if fold(v['canton']) not in ('quito', 'distrito metropolitano de quito'):
            errors.append({'id': rid, 'field': 'canton', 'message': 'Outside DMQ or needs territorial review'})
        qid = str(v['qidCandidate'] or '') or None
        if qid and not re.fullmatch(r'Q[1-9]\d*', qid):
            errors.append({'id': rid, 'field': 'qidCandidate', 'message': 'Invalid QID'}); qid = None
        coords = []
        lat, lon = original.get('Latitud WD'), original.get('Longitud WD')
        if lat is not None or lon is not None:
            try:
                lat, lon = float(lat), float(lon)
                if not -90 <= lat <= 90 or not -180 <= lon <= 180: raise ValueError()
                coords = [{'latitude': lat, 'longitude': lon, 'identity_confirmed': False}]
            except (ValueError, TypeError):
                errors.append({'id': rid, 'field': 'coordinates', 'message': 'Invalid or incomplete coordinates'})
        codes = [c.strip() for c in str(v['disciplines'] or '').split(';') if c.strip()]
        if any(not re.fullmatch(r'(CN|CS|CA)0[1-8]|CF0[1-4]|PL|MD', c) for c in codes):
            errors.append({'id': rid, 'field': 'disciplines', 'message': 'Unknown internal code'})
        records.append({**v, 'id': rid, 'name': str(v['name']).strip(), 'normalizedName': name_key,
            'province': str(v['province'] or '').strip(), 'canton': str(v['canton'] or '').strip(),
            'parish': str(v['parish'] or '').strip() or None,
            'inclusion': 'provisional-included' if fold(v['inclusion']).startswith('incluido') else 'provisional-excluded',
            'originalInclusion': v['inclusion'], 'disciplines': codes, 'qidCandidate': qid,
            'identityConfirmed': False, 'coordinatesCandidate': coords,
            'phones': phone_candidates(v['phone']), 'contactVerified': False, 'historical': True,
            'sourceDate': config['sourceDate'], 'reviewState': 'pending-investigation',
            'provenance': {'file': path.name, 'sha256': digest, 'sheet': config['sheet'], 'row': index, 'page': v['page']},
            'original': original})
    # Explicit team decisions are an overlay. Historical values are never rewritten.
    decisions_path=ROOT/'config/territory-overrides.json'
    decisions=json.loads(decisions_path.read_text(encoding='utf-8'))['decisions'] if decisions_path.exists() else []
    for decision in decisions:
        row=next((r for r in records if r['id']==decision['id']),None)
        if row is not None:
            row['educationalDecision']=decision
            row['inclusion']=decision['inclusion']
            row['disciplines']=decision['disciplines']
            row['primaryDiscipline']=decision['primaryDiscipline']
    duplicates = [{'name': k, 'ids': v} for k, v in names.items() if len(v) > 1]
    candidate_groups={}
    for r in records:
        if r['qidCandidate']: candidate_groups.setdefault(r['qidCandidate'],[]).append(r['id'])
    return {'version': 'zona9-1.0', 'generated_at': now, 'territory': 'zona9', 'license': config['license'],
        'records': records, 'proposalsOriginal': sheets.get(config['proposalsSheet'], []),
        'originalSheets': sheets, 'report': {'rows': len(records), 'included': sum(r['inclusion']=='provisional-included' for r in records),
        'excluded': sum(r['inclusion']=='provisional-excluded' for r in records), 'nationalRows': len(sheets.get(config['nationalSheet'], [])),
        'qidCandidates': sum(bool(r['qidCandidate']) for r in records), 'duplicates': duplicates,
        'possibleDuplicateQids': [{'qid':k,'ids':v,'state':'needs-identity-review'} for k,v in candidate_groups.items() if len(v)>1],
        'historicalContactsWithSyntacticCandidate':sum(bool(r['phones']) for r in records), 'verifiedContacts':0,'errors': errors}}


def build(path):
    folder = ROOT/'data/research/zona9'; folder.mkdir(parents=True, exist_ok=True)
    master = import_master(path)
    original = folder/path.name
    if original.resolve() != path.resolve():
        if original.exists() and original.read_bytes() != path.read_bytes():
            original = folder/(hashlib.sha256(path.read_bytes()).hexdigest()[:12]+'-'+path.name)
        shutil.copy2(path, original)
    target=folder/'master.json'
    if target.exists():
        history=folder/'versions';history.mkdir(exist_ok=True)
        (history/(hashlib.sha256(target.read_bytes()).hexdigest()+'-master.json')).write_bytes(target.read_bytes())
    target.write_text(json.dumps(master, ensure_ascii=False, indent=2, default=str), encoding='utf-8')
    # Subset only CC0 snapshots. The official set is determined by captured roots, never Excel flags.
    config = json.loads((ROOT/'config/territory.json').read_text(encoding='utf-8'))
    boundarypath = folder/'boundary-exact.geojson' if (folder/'boundary-exact.geojson').exists() else folder/'boundary.geojson'
    boundary = json.loads(boundarypath.read_text(encoding='utf-8')) if boundarypath.exists() else None
    base = json.loads((ROOT/'public/data/ec.json').read_text(encoding='utf-8'))
    candidates = base['records'][:]
    supplemental = ROOT/'public/data/ec.supplemental.json'
    if supplemental.exists(): candidates += json.loads(supplemental.read_text(encoding='utf-8'))['records']
    unique = {}
    for r in candidates:
        membership = any(t['qid'] in [config['qid'], config['urbanQid']] for t in r['territories'])
        geographic = boundary and any(contains([c['longitude'], c['latitude']], f['geometry']) for c in r['coordinates'] for f in boundary['features'])
        if membership or geographic:
            unique.setdefault(r['qid'], r)
    data = copy.deepcopy(base); data['records'] = list(unique.values()); data['dataset_id'] = 'zona9-local-subset'
    data['territorial_scope'] = config['qid']; data['territorial_method'] = 'P131 captured Quito/DMQ OR municipal polygon; subset of historical country snapshot, not exhaustive'
    data['counts'] = {'total': len(unique), 'scientific': sum(bool(r['scope_roots']) for r in unique.values()), 'with_coordinates': sum(bool(r['coordinates']) for r in unique.values()), 'without_coordinates': sum(not r['coordinates'] for r in unique.values()), 'generic_candidates': sum(not r['scope_roots'] and len(r['types'])==1 and r['types'][0]['qid']=='Q33506' for r in unique.values())}
    from urllib.parse import quote
    data['wdqs_links'] = {kind:'https://query.wikidata.org/#'+quote((ROOT/f'queries/zona9/{kind}.rq').read_text(encoding='utf-8'),safe='') for kind in ['map','table']}
    counts,labels={},{}
    for r in unique.values():
        for t in {t['qid']:t for t in r['types']}.values():
            counts[t['qid']]=counts.get(t['qid'],0)+1;labels[t['qid']]=t['label']
    data['type_counts'] = [{'qid':qid,'label':labels[qid],'count':count} for qid,count in sorted(counts.items())]
    (ROOT/'public/data/zona9.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'import': master['report'], 'wikidata_subset': data['counts']}, ensure_ascii=False))


if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('file', type=Path); args = p.parse_args(); build(args.file)
