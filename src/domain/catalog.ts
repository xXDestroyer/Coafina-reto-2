import type { Dataset, Institution } from './types.ts';

export interface Filters { search: string; scope: string; type: string; info: string }
export const nameOf = (r: Institution): string => r.labels.es || r.labels.en || r.qid;
export const isScientific = (r: Institution): boolean => r.scope_roots.length > 0;
export const isGeneric = (r: Institution): boolean => !isScientific(r) && r.types.some(t => t.qid === 'Q33506');
export const fold = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
export const missingFields = (r: Institution): string[] => [
  !r.coordinates.length && 'coordenadas', !r.countries.length && 'país declarado',
  !r.territories.length && 'entidad territorial', !r.addresses.length && 'dirección',
  !r.labels.es && 'etiqueta en español', !r.labels.en && 'etiqueta en inglés',
  !r.descriptions.es && 'descripción en español', !r.descriptions.en && 'descripción en inglés',
].filter((v): v is string => typeof v === 'string');
export function filterRecords(records: Institution[], f: Filters): Institution[] {
  const query = fold(f.search.trim());
  return records.filter(r => {
    if (f.scope === 'science' && !isScientific(r)) return false;
    if (f.scope === 'research' && isScientific(r)) return false;
    if (f.type && !r.types.some(t => t.qid === f.type)) return false;
    if (query && !fold([nameOf(r), r.labels.es, r.labels.en, r.qid, ...r.aliases.es, ...r.aliases.en].join(' ')).includes(query)) return false;
    if (f.info === 'no-coordinates' && r.coordinates.length) return false;
    if (f.info === 'no-description' && r.descriptions.es) return false;
    if (f.info === 'no-address' && r.addresses.length) return false;
    if (f.info === 'no-country' && r.countries.length) return false;
    if (f.info === 'generic' && !isGeneric(r)) return false;
    return true;
  }).sort((a, b) => nameOf(a).localeCompare(nameOf(b), 'es'));
}
export function parseDataset(value: unknown, countryQid: string): Dataset {
  const d = value as Dataset;
  if (!d || d.schema_version !== '1.0' || d.country_qid !== countryQid || d.source !== 'Wikidata' || !Array.isArray(d.records) || !Number.isFinite(Date.parse(d.generated_at))) throw Error('Formato o país de captura inválido.');
  const ids = new Set<string>();
  for (const r of d.records) {
    if (!/^Q[1-9]\d*$/.test(r.qid) || ids.has(r.qid)) throw Error('QID inválido o duplicado en la captura.');
    ids.add(r.qid);
    for (const field of ['types','countries','territories','addresses','websites','coordinates','scope_roots','operators','subjects','images','inception'] as const) {
      if (!Array.isArray(r[field])) throw Error(`Campo requerido inválido: ${field}`);
    }
    if (!r.labels || !r.descriptions || !Array.isArray(r.aliases?.es) || !Array.isArray(r.aliases?.en)) throw Error('Textos de la captura inválidos.');
    for (const c of r.coordinates) {
      if (!Number.isFinite(c.latitude) || !Number.isFinite(c.longitude) || Math.abs(c.latitude) > 90 || Math.abs(c.longitude) > 180) throw Error('Coordenadas inválidas.');
    }
  }
  if (d.counts?.total !== ids.size || !d.wdqs_links?.table || !d.wdqs_links?.map || !Array.isArray(d.type_counts)) throw Error('Metadatos de captura incompletos.');
  return d;
}
export function safeWebUrl(value: string): string | null {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
export function csvValue(value: unknown): string {
  let text = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}
