"""Read-only HTTP validation; no posting, Wikimedia edits, or file publication."""
from pathlib import Path
import json
import urllib.request
from datetime import datetime, timezone

root = Path(__file__).resolve().parents[1]
sources = json.loads((root / 'config/sources.json').read_text(encoding='utf-8'))
team = json.loads((root / 'config/team.json').read_text(encoding='utf-8'))
results = []
for url in [source['url'] for source in sources if source['url']] + [team['repository']]:
    try:
        request = urllib.request.Request(url, headers={'User-Agent': 'MapaVivo educational source link check'})
        with urllib.request.urlopen(request, timeout=12) as response:
            results.append({'url': url, 'status': response.status, 'final_url': response.url})
    except Exception as error:
        results.append({'url': url, 'error': str(error)})
(root / 'public/source-links-validation.json').write_text(json.dumps({'checked_at': datetime.now(timezone.utc).isoformat(), 'links': results}, indent=2), encoding='utf-8')
print(f"{sum(r.get('status') == 200 for r in results)} / {len(results)} links responded with HTTP 200.")
