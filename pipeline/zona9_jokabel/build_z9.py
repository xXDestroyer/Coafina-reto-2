"""Entregables de Jokabel para Mapa Vivo · Zona 9 (DMQ).
Lee: inv.json (hoja «Inventario DMQ» del libro del equipo), word.json (Word bilingüe de
Cynthia) y wd_live.json (Wikidata en vivo, 28-11-2026). Escribe en out/.
"""
import json, csv, os, urllib.parse, glob, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.formatting.rule import FormulaRule

H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(H, 'out', 'deliverables', 'zona9'); os.makedirs(OUT, exist_ok=True)
QOUT = os.path.join(H, 'out', 'queries', 'zona9'); os.makedirs(QOUT, exist_ok=True)
inv = {d['ID']: d for d in json.load(open(os.path.join(H, 'inv.json')))}
word = {}
for r in json.load(open(os.path.join(H, 'word.json'))):
    word.setdefault(r['id'], r)
live = json.load(open(os.path.join(H, 'wd_live.json')))
det = {r[0]: dict(zip(['qid', 'es', 'en', 'des', 'den', 'types', 'coord', 'country', 'admin', 'addr', 'web'], r)) for r in live['det']}
detected = {q: via for q, via in live['dmq']}
RUN = '2026-11-29T03:46Z (28-11-2026, 22:46 hora de Lima)'
DIR = 'Directorio Nacional de Museos 2019 (Ministerio de Turismo / Ministerio de Cultura y Patrimonio)'
DIR_URL = 'https://www.turismo.gob.ec/wp-content/uploads/2019/01/Directorio-Nacional-de-Museos-2019.pdf'

# ---------- Conciliación (decisión manual) ----------
# estado: confirmado = mismo nombre + misma ciudad/operador; probable = la ficha describe la sede
# o el edificio, no el museo; sin-ficha = no se encontró tras búsqueda por etiqueta y texto completo.
RECON = {
 'EC114': ('Q2822134', 'confirmado', 'La ficha mezcla editorial y museo (P31 editorial + museo). Conviene separar.'),
 'EC116': ('Q18416960', 'confirmado', ''), 'EC120': ('Q23020418', 'confirmado', ''), 'EC121': ('Q5640065', 'confirmado', ''),
 'EC122': ('Q18416972', 'confirmado', ''), 'EC127': ('Q6033890', 'confirmado', ''), 'EC130': ('Q6034022', 'confirmado', 'Misma sede: EPN, Ladrón de Guevara.'),
 'EC133': ('Q19896440', 'confirmado', ''), 'EC136': ('Q122840060', 'confirmado', ''), 'EC145': ('Q23816850', 'confirmado', ''),
 'EC152': ('Q111164741', 'confirmado', 'Ficha sin P131 ni coordenadas: invisible en consultas territoriales.'),
 'EC158': ('Q17374407', 'confirmado', ''), 'EC159': ('Q5334343', 'confirmado', 'Ficha sin P131 ni coordenadas: invisible en consultas territoriales.'),
 'EC167': ('Q111109459', 'confirmado', 'Sin coordenadas.'), 'EC173': ('Q21869596', 'confirmado', ''),
 'EC117': ('Q126546688', 'confirmado', 'NUEVO QID: «Palacio del Antiguo Círculo Militar», palacio y museo en Quito (no estaba en el libro).'),
 'EC160': ('Q56324110', 'confirmado', 'NUEVO QID: Museo Numismático del Ecuador (no estaba en el libro). El edificio es Q17505822.'),
 'EC164': ('Q131313857', 'confirmado', 'NUEVO QID: P31 «edificio de museo», por eso no aparece como museo.'),
 'EC154': ('Q18418370', 'confirmado', 'NUEVO QID: P31 centro cultural.'),
 'EC150': ('Q56569631', 'confirmado', 'NUEVO QID: P31 organización. Comparte dirección con Q23072880 (Museo Ecuatoriano de Ciencias Naturales) y Q60812562 (Herbario Nacional).'),
 'EC139': ('Q2581892', 'probable', 'NUEVO QID: la ficha describe el observatorio; el directorio registra el museo que funciona en él.'),
 'EC170': ('Q116753992', 'probable', 'NUEVO QID: ficha del sitio arqueológico; el museo de sitio no tiene ficha propia.'),
 'EC132': ('Q62593087', 'probable', 'NUEVO QID: ficha de la biblioteca; el museo funciona dentro.'),
 'EC147': ('Q5758380', 'probable', 'Ficha de la catedral; el museo funciona dentro.'),
 'EC148': ('Q3075573', 'probable', 'Ficha de la iglesia; el museo funciona dentro.'),
 'EC156': ('Q6021392', 'probable', 'Ficha del monasterio; el museo funciona dentro.'),
 'EC129': (None, 'sin-ficha', 'No es el Museo Ecuatoriano de Ciencias Naturales (Q23072880): este es el museo del Instituto Nacional Mejía.'),
 'EC169': (None, 'sin-ficha', 'No es QCAZ (PUCE, Q22111683): este es el museo de la Universidad Central.'),
}
TAX = {'CN01': 'Física', 'CN02': 'Química', 'CN03': 'Biología', 'CN04': 'Astronomía', 'CN05': 'Ciencias de la Tierra', 'CN07': 'Paleontología e historia natural', 'CN08': 'Ecología', 'CA01': 'Medicina y salud', 'CA02': 'Ingeniería', 'CA06': 'Transporte', 'CA08': 'Tecnología espacial', 'CF01': 'Matemáticas', 'CS02': 'Antropología', 'CS03': 'Economía', 'CS05': 'Arqueología', 'CS06': 'Historia', 'PL': 'Planetario'}

def fields(q):
    d = det.get(q)
    if not d: return None
    f = {'P17 país': bool(d['country']), 'Etiqueta y descripción es': bool(d['es'] and d['des']), 'Etiqueta y descripción en': bool(d['en'] and d['den']),
         'P131 territorio': bool(d['admin']), 'P6375 dirección': bool(d['addr']), 'P625 coordenadas': bool(d['coord']),
         'Tipo específico': any(t and not t.startswith('museo (Q33506)') for t in d['types'].split('; '))}
    return f

rows = []
for ec, d in sorted(inv.items()):
    q, st, note = RECON.get(ec, (d.get('QID candidato'), 'sin-ficha' if not d.get('QID candidato') else 'confirmado', ''))
    if q is None and ec not in RECON: st, note = 'sin-ficha', 'Sin ficha tras búsqueda por etiqueta, texto completo y país Ecuador (28-11-2026).'
    f = fields(q) if q else None
    sci = d['Núcleo oficial preliminar'] in ('Candidato núcleo científico', 'Revisar núcleo científico')
    rows.append(dict(id=ec, museo=d['Museo'], alcance=d['Alcance educativo DMQ'], nucleo=d['Núcleo oficial preliminar'], codigos=d['Códigos temáticos candidatos'] or '',
        tipologia=d['Tipología 2019'], pagina=d['Página PDF'], qid=q or '', qid_libro=d.get('QID candidato') or '', estado=st, nota=note,
        detectado=('sí · ' + detected[q]) if q in detected else ('no' if q else '—'),
        p31=(det[q]['types'] if q in det else ''), oficial='no' if q else '—', campos=(sum(f.values()) if f else None), f=f, sci=sci,
        parroquia=(word.get(ec, {}).get('Entidad Territorial (Parroquia)', {}) or {}).get('val', ''), word='sí' if ec in word else 'no'))

# ---------- Propuestas (10) ----------
P = [
 dict(id='Z9-01', qid='Q6034022', external_id='zona9:EC130', name='Museo de Historia Natural Gustavo Orcés V.', property='P31', current_value='Q33506 (museo)', proposed_value='Q1970365 (museo de historia natural)',
      extra='Añadir también P131 = Q2900 (Quito) y descripción es «museo de historia natural de la Escuela Politécnica Nacional en Quito».',
      source_urls=[DIR_URL, 'https://www.epn.edu.ec/museo/'], evidence=f'{DIR}, p. 170: tipología «Ciencias e Historia Natural», interior de la EPN. Sitio institucional de la EPN.',
      justification='Museo científico con clase genérica: queda fuera del alcance oficial y además no tiene P131.', impact='Entra al alcance oficial (0 → 1)', identity=True),
 dict(id='Z9-02', qid='Q2581892', external_id='zona9:EC139', name='Observatorio Astronómico de Quito', property='P31', current_value='Q1254933 (observatorio astronómico)', proposed_value='añadir Q26958712 (museo astronómico) o crear ficha del museo con P276 = Q2581892',
      extra='Añadir descripción es/en (no tiene ninguna).', source_urls=[DIR_URL, 'https://oaq.epn.edu.ec/'], evidence=f'{DIR}, p. 179: «Museo del Observatorio Astronómico», Ciencia y Tecnología, Parque La Alameda.',
      justification='El museo existe y está documentado, pero no está modelado como museo. La opción de modelado se consulta al WikiProject.', impact='Entra al alcance oficial', identity=True),
 dict(id='Z9-03', qid='Q5334343', external_id='zona9:EC159', name='Museo Nacional de Medicina Eduardo Estrella', property='P31', current_value='Q17431399 (museo nacional)', proposed_value='añadir Q3329663 (museo médico)',
      extra='Añadir P131 = Q2900 (Quito) y P6375 «Calles Sodiro y Valparaíso, antiguo Hospital Eugenio Espejo». Sin P131 ni P625 ninguna consulta territorial lo encuentra.',
      source_urls=[DIR_URL, 'https://www.salud.gob.ec/la-historia-y-evolucion-de-la-medicina-nacional-en-un-solo-museo/'], evidence=f'{DIR}, p. 199: Historia / Ciencia y Tecnología. Ministerio de Salud Pública.',
      justification='Museo de historia de la medicina, invisible por clase y por territorio.', impact='Entra al alcance oficial y al DMQ', identity=True),
 dict(id='Z9-04', qid='Q22111683', external_id=None, name='Museo de Zoología QCAZ (PUCE)', property='P31', current_value='Q33506 (museo)', proposed_value='Q26959059 (museo zoológico)',
      extra='Añadir etiqueta es «Museo de Zoología QCAZ», P131 = Q2900 y descripción es/en. No tiene P131 ni coordenadas.', source_urls=['http://bioweb.puce.edu.ec/QCAZ'],
      evidence='Sitio institucional BIOWEB de la Pontificia Universidad Católica del Ecuador (colección QCAZ). No figura en el directorio 2019: también es una omisión del directorio.',
      justification='Colección zoológica universitaria con clase genérica y sin ubicación.', impact='Entra al alcance oficial y al DMQ', identity=True),
 dict(id='Z9-05', qid='Q23072880', external_id='zona9:EC150', name='Museo Ecuatoriano de Ciencias Naturales', property='P31', current_value='Q33506 (museo)', proposed_value='Q1970365 (museo de historia natural)',
      extra='Añadir etiqueta es (solo tiene inglés). Revisar con el WikiProject la relación con INABIO (Q56569631), que comparte dirección, mediante P1366/P1365.',
      source_urls=[DIR_URL, 'http://inabio.biodiversidad.gob.ec'], evidence=f'{DIR}, p. 190: INABIO, «Ciencias e Historia Natural», Rumipamba 341, la misma dirección de la ficha Q23072880.',
      justification='Museo de ciencias naturales clasificado como museo genérico y sin etiqueta en español.', impact='Entra al alcance oficial', identity=False),
 dict(id='Z9-06', qid='Q131313857', external_id='zona9:EC164', name='Museo Templo de la Patria', property='P31', current_value='Q24699794 (edificio de museo)', proposed_value='añadir Q33506 (museo) o museo militar (Q2772772)',
      extra='La clase «edificio de museo» describe la construcción, no la institución.', source_urls=[DIR_URL], evidence=f'{DIR}, p. 204: Museo Templo de la Patria, Historia, Cima de La Libertad.',
      justification='Museo invisible para cualquier consulta de museos. Es complementario (historia), no núcleo científico.', impact='Entra al inventario de museos del DMQ', identity=True),
 dict(id='Z9-07', qid='Q111164741', external_id='zona9:EC152', name='Museo Jacinto Jijón y Caamaño', property='P131', current_value='(sin valor)', proposed_value='Q2900 (Quito)',
      extra='Añadir P6375 «Av. 12 de Octubre 1076 y Vicente Ramón Roca» y descripción en.', source_urls=[DIR_URL], evidence=f'{DIR}, p. 192: dirección en Quito (edificio de la PUCE).',
      justification='Sin territorio ni coordenadas la ficha no aparece en ningún mapa del DMQ.', impact='Entra al inventario del DMQ', identity=True),
 dict(id='Z9-08', qid='Q17374407', external_id='zona9:EC158', name='Museo Nacional del Ecuador (MuNa)', property='P131', current_value='(sin valor)', proposed_value='Q2900 (Quito)',
      extra='Añadir descripción es «museo nacional en Quito, Ecuador» y P6375 «Av. Patria, entre Av. 12 de Octubre y Av. 6 de Diciembre».', source_urls=[DIR_URL], evidence=f'{DIR}, p. 198.',
      justification='El museo más grande del DMQ tiene solo 3 de 7 campos del marco de completitud.', impact='Mejora la completitud (3 → 6 de 7)', identity=True),
 dict(id='Z9-09', qid=None, external_id='zona9:EC162', name='Centro Cultural – Planetario del Instituto Geográfico Militar', property='P31', current_value='(sin ficha en Wikidata)', proposed_value='crear ficha: P31 Q148319 (planetario), P17 Q736, P131 Q2900, P6375 «Seniergues E4-676 y Gral. Telmo Paz y Miño», P137 Instituto Geográfico Militar',
      extra='Sería el primer planetario del DMQ en Wikidata.', source_urls=[DIR_URL, 'https://www.exteriores.gob.es/Embajadas/quito/es/Comunicacion/Noticias/Paginas/Articulos/Exposici%C3%B3n-Astr%C3%B3nomas.aspx', 'https://www.fddb.org/domes/planetario-igm/'],
      evidence=f'{DIR}, p. 202: Ciencia y Tecnología, sector El Dorado. Embajada de España (mayo de 2024): exposición en el Planetario del IGM, Seniergues E4-676. Fulldome Database: domo de 23,5 m y 350 butacas.',
      justification='Planetario activo sin ficha: el DMQ tiene hoy 0 planetarios en Wikidata.', impact='Crea el primer registro del alcance oficial con planetario', identity=True),
 dict(id='Z9-10', qid=None, external_id='zona9:EC151', name='Museo Interactivo de Ciencia (MIC)', property='P31', current_value='(sin ficha en Wikidata)', proposed_value='crear ficha: P31 Q3499307 (centro de ciencias), P17 Q736, P131 Q2900, P6375 «Sincholagua y Av. Maldonado, Chimbacalle», P137 Fundación Museos de la Ciudad',
      extra='', source_urls=[DIR_URL, 'https://www.e-revistes.uji.es/index.php/diferents/article/view/6817/7889', 'https://fundacionmuseosquito.gob.ec/museo-interactivo-de-ciencia/'],
      evidence=f'{DIR}, p. 191: Ciencia y Tecnología. Robledo y Jáuregui (2023), «Museos y sociedad: los desafíos del Museo Interactivo de Ciencia (MIC), Quito», revista Diferents n.º 8, Universitat Jaume I.',
      justification='Principal museo de ciencia del DMQ y sin ficha en Wikidata.', impact='Crea un registro del alcance oficial', identity=True),
]
proposals = []
for p in P:
    proposals.append({
        'id': p['id'], 'qid': p['qid'], 'external_id': p['external_id'], 'institution_name': p['name'], 'property': p['property'],
        'current_value': p['current_value'], 'proposed_value': p['proposed_value'], 'additional_changes': p['extra'],
        'source_urls': p['source_urls'], 'evidence': p['evidence'], 'justification': p['justification'], 'expected_impact': p['impact'],
        'source_date': '2019 (directorio) / consulta 2026-11-28', 'provenance': 'Jokabel Rojas · auditoría Zona 9 · WDQS 2026-11-28',
        'status': 'pending-review', 'reviewer': 'Jokabel Rojas', 'reviewed_at': '2026-11-28',
        'review_history': [{'reviewer': 'Jokabel Rojas', 'reviewed_at': '2026-11-28', 'justification': 'Propuesta preparada; pendiente de revisión de fuentes con Cynthia.', 'status': 'pending-review', 'proposed_value': p['proposed_value']}],
        'identity_confirmed': p['identity'], 'independent_source_confirmed': len(p['source_urls']) > 1, 'source_content_checked': False,
        'contributions': [], 'note': 'No se ha editado Wikidata. Edición manual después de la revisión del equipo.'})
json.dump(proposals, open(os.path.join(OUT, 'propuestas-zona9.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(OUT, 'propuestas-zona9.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['id', 'qid', 'external_id', 'institucion', 'propiedad', 'valor_actual', 'valor_propuesto', 'cambios_adicionales', 'fuentes', 'evidencia', 'justificacion', 'impacto', 'estado'])
    for p in proposals: w.writerow([p['id'], p['qid'] or '', p['external_id'] or '', p['institution_name'], p['property'], p['current_value'], p['proposed_value'], p['additional_changes'], ' | '.join(p['source_urls']), p['evidence'], p['justification'], p['expected_impact'], p['status']])

# ---------- Conciliación CSV ----------
with open(os.path.join(OUT, 'conciliacion-qid-dmq.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['id', 'museo', 'alcance_educativo', 'nucleo_cientifico', 'tipologia_2019', 'pagina_directorio', 'qid_libro', 'qid_conciliado', 'estado', 'detectado_por_consulta_dmq', 'p31_actual', 'campos_7', 'nota'])
    for r in rows: w.writerow([r['id'], r['museo'], r['alcance'], r['nucleo'], r['tipologia'], r['pagina'], r['qid_libro'], r['qid'], r['estado'], r['detectado'], r['p31'], '' if r['campos'] is None else r['campos'], r['nota']])

# ---------- Conteos ----------
with_q = [r for r in rows if r['qid']]
conf = [r for r in with_q if r['estado'] == 'confirmado']
new_q = [r for r in with_q if not r['qid_libro']]
counts = [
 ('Alcance oficial en Wikidata (museo de ciencias + planetarios) en el DMQ', 0, 'Consulta dmq-05'),
 ('Museos/otras clases de museo detectados en el DMQ por territorio o coordenadas', 19, 'Consulta dmq-05'),
 ('  de ellos con coordenadas (visibles en el mapa)', 17, 'Consulta dmq-05'),
 ('Fichas de museos de Quito que ninguna consulta territorial encuentra (sin P131 ni P625)', 3, 'Q22111683, Q5334343, Q111164741'),
 ('Registros del directorio 2019 en el cantón Quito (libro del equipo)', len(rows), 'Inventario DMQ'),
 ('  incluidos por alcance educativo', sum(1 for r in rows if r['alcance'].startswith('Incluido')), 'Inventario DMQ'),
 ('  candidatos o a revisar como núcleo científico', sum(1 for r in rows if r['sci']), 'Inventario DMQ'),
 ('Registros con QID conciliado', len(with_q), 'conciliacion-qid-dmq.csv'),
 ('  confirmados', len(conf), ''),
 ('  probables (la ficha describe el edificio o la sede)', len(with_q) - len(conf), ''),
 ('  QID nuevos que no estaban en el libro', len(new_q), ''),
 ('Registros sin ficha en Wikidata', len(rows) - len(with_q), ''),
 ('Núcleo científico sin ficha en Wikidata', sum(1 for r in rows if r['sci'] and not r['qid']), 'posibles omisiones'),
 ('Fichas de museos DMQ con los 7 campos completos', 0, 'Consulta dmq-03 (22 fichas)'),
 ('Promedio de campos completos por ficha (de 7)', 4.2, 'Consulta dmq-03'),
 ('Propuestas de mejora con QID o ficha nueva', len(proposals), 'propuestas-zona9.json'),
]
with open(os.path.join(OUT, 'conteos-y-completitud.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['indicador', 'valor', 'fuente']); w.writerows(counts)
D03 = [["Q22111683","Museo de Zoología QCAZ",1,0,0,0,0,0,0],["Q23816850","Museo Fray Pedro Gocial San Francisco",1,0,0,1,0,0,0],["Q111164741","Museo Jacinto Jijón y Caamaño",1,1,0,0,0,0,0],["Q6034022","Museo de Historia Natural Gustavo Orcés V.",1,0,1,0,0,1,0],["Q17374407","Museo Nacional del Ecuador",1,0,1,0,0,1,0],["Q18416960","Museo Alberto Mena Caamaño",1,0,1,0,0,1,0],["Q18416972","Museo Casa de Sucre",1,0,1,0,0,1,0],["Q5334343","Museo Nacional de Medicina del Ecuador",1,1,1,0,0,0,1],["Q111109459","Museo Arqueológico Weilbauer",1,1,0,1,0,0,1],["Q23072880","Museo Ecuadoriano de Ciencias Naturales",1,0,0,1,1,1,0],["Q122840060","Museo de sitio La Florida",1,1,0,1,0,1,0],["Q22671183","Cinemateca Nacional del Ecuador",1,0,1,1,0,1,1],["Q126546688","Palacio del Antiguo Círculo Militar",1,0,1,1,0,1,1],["Q130397525","Convento de San Diego",1,0,1,1,0,1,1],["Q19896440","Museo de la Ciudad (Quito)",1,0,1,1,1,1,0],["Q21869596","Museo de sitio Intiñán",1,1,1,1,0,1,0],["Q23020418","Museo Camilo Egas",1,1,1,1,0,1,0],["Q56324110","Museo Numismático del Ecuador",1,1,1,1,0,1,0],["Q2822134","Abya Yala",1,1,1,1,0,1,1],["Q6033890","Museo de Arte Precolombino Casa del Alabado",1,1,1,1,0,1,1],["Q23759598","Panóptico de Quito",1,1,1,1,0,1,1],["Q5640065","La Capilla del Hombre",1,1,1,1,1,1,0]]
with open(os.path.join(OUT, 'completitud-fichas-dmq.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['qid', 'ficha', 'P17_pais', 'es_etiqueta_descripcion', 'en_etiqueta_descripcion', 'P131_territorio', 'P6375_direccion', 'P625_coordenadas', 'tipo_especifico', 'campos_7'])
    for r in D03: w.writerow(r + [sum(r[2:])])

# ---------- Consultas + enlaces ----------
links = {}
for f in sorted(glob.glob(os.path.join(H, 'q', '*.rq'))):
    name = os.path.basename(f); txt = open(f).read()
    open(os.path.join(QOUT, name), 'w').write(txt)
    links[name] = {'wdqs': 'https://query.wikidata.org/#' + urllib.parse.quote(txt, safe=''), 'embed': 'https://query.wikidata.org/embed.html#' + urllib.parse.quote(txt, safe='')}
json.dump({'generated_at': RUN, 'queries': links}, open(os.path.join(OUT, 'wdqs-links.json'), 'w'), ensure_ascii=False, indent=1)
json.dump({'rows': rows, 'proposals': proposals, 'counts': counts, 'd03': D03, 'links': links, 'run': RUN, 'det': det}, open(os.path.join(H, 'page-data.json'), 'w'), ensure_ascii=False, default=str)

# ---------- Excel ----------
F = 'Arial'; DARK = '1F3A5F'; ACC = 'E8EEF5'; GREY = '5F6B7A'
thin = Side(style='thin', color='D5DEE8')
def header(ws, n):
    for i in range(1, n + 1):
        c = ws.cell(1, i); c.font = Font(name=F, bold=True, color='FFFFFF', size=10); c.fill = PatternFill('solid', fgColor=DARK)
        c.alignment = Alignment(wrap_text=True, vertical='center'); c.border = Border(bottom=thin)
def body(ws, r0, r1, n):
    for r in range(r0, r1 + 1):
        for i in range(1, n + 1):
            c = ws.cell(r, i); c.font = Font(name=F, size=9); c.alignment = Alignment(wrap_text=True, vertical='top'); c.border = Border(bottom=thin)
def link(c, url):
    c.hyperlink = url; c.font = Font(name=F, size=9, color='1D4ED8', underline='single')
wb = Workbook(); ws = wb.active; ws.title = 'Resumen'
ws['A1'] = 'Mapa Vivo · Zona 9 (Distrito Metropolitano de Quito) · Auditoría Wikidata'; ws['A1'].font = Font(name=F, bold=True, size=15, color=DARK)
ws['A2'] = f'Responsable: Jokabel Rojas · Consultas WDQS: {RUN} · Fuente externa: {DIR}'; ws['A2'].font = Font(name=F, size=9, color=GREY)
ws.append([]); ws.append(['Indicador', 'Valor', 'Fuente']); r0 = ws.max_row
for c in range(1, 4):
    x = ws.cell(r0, c); x.font = Font(name=F, bold=True, color='FFFFFF', size=10); x.fill = PatternFill('solid', fgColor=DARK)
live_rows = {'Registros con QID conciliado': f'=COUNTIF(Conciliación!H2:H62,"Q*")', '  confirmados': '=COUNTIF(Conciliación!I:I,"confirmado")', '  probables (la ficha describe el edificio o la sede)': '=COUNTIF(Conciliación!I:I,"probable")',
             'Registros sin ficha en Wikidata': '=COUNTIF(Conciliación!I:I,"sin-ficha")', 'Propuestas de mejora con QID o ficha nueva': '=COUNTA(Propuestas!A2:A11)',
             'Fichas de museos DMQ con los 7 campos completos': '=COUNTIF(Completitud!J:J,7)', 'Promedio de campos completos por ficha (de 7)': '=ROUND(AVERAGE(Completitud!J2:J23),1)'}
for lab, val, src in counts:
    ws.append([lab, live_rows.get(lab, val), src])
body(ws, r0 + 1, ws.max_row, 3)
for r in range(r0 + 1, ws.max_row + 1): ws.cell(r, 2).alignment = Alignment(horizontal='center'); ws.cell(r, 2).font = Font(name=F, size=10, bold=True)
n = ws.max_row + 2
for i, t in enumerate(['Hallazgo principal', 'En el DMQ, ninguna ficha de Wikidata pertenece hoy a la jerarquía de museo de ciencias o planetario: el alcance oficial es 0.',
    'Hay al menos 8 instituciones científicas reales en el directorio y en Wikidata que no entran: 5 con fichas mal clasificadas o incompletas y 3+ sin ficha (MIC, Planetario IGM, Yaku…).',
    'La consulta territorial con P131+ desde el territorio agota el tiempo de WDQS (504). Las consultas dmq-01…05 usan P131 o coordenadas y responden en 5–30 s.',
    'Ninguna edición se ha hecho en Wikidata: las 10 propuestas están en revisión con Cynthia.']):
    c = ws.cell(n + i, 1, t); c.font = Font(name=F, size=10, bold=(i == 0), color=DARK if i == 0 else '222222')
ws.column_dimensions['A'].width = 80; ws.column_dimensions['B'].width = 14; ws.column_dimensions['C'].width = 34

ws = wb.create_sheet('Conciliación')
cols = [('ID', 8), ('Museo (directorio 2019)', 36), ('Alcance educativo', 18), ('Núcleo científico', 18), ('Tipología 2019', 24), ('Página', 7), ('QID en el libro', 12), ('QID conciliado', 12), ('Estado', 11), ('Detectado por consulta DMQ', 15), ('P31 actual en Wikidata', 28), ('Campos /7', 8), ('Nota', 50)]
ws.append([c[0] for c in cols]); header(ws, len(cols))
for r in rows: ws.append([r['id'], r['museo'], r['alcance'], r['nucleo'], r['tipologia'], r['pagina'], r['qid_libro'], r['qid'], r['estado'], r['detectado'], r['p31'], r['campos'], r['nota']])
body(ws, 2, ws.max_row, len(cols))
for i, (_, wdt) in enumerate(cols, 1): ws.column_dimensions[get_column_letter(i)].width = wdt
for r in range(2, ws.max_row + 1):
    q = ws.cell(r, 8).value
    if q: link(ws.cell(r, 8), f'https://www.wikidata.org/wiki/{q}')
N = ws.max_row
ws.conditional_formatting.add(f'I2:I{N}', FormulaRule(formula=['I2="sin-ficha"'], fill=PatternFill('solid', fgColor='FDE2E2')))
ws.conditional_formatting.add(f'I2:I{N}', FormulaRule(formula=['I2="probable"'], fill=PatternFill('solid', fgColor='FFF3D6')))
ws.conditional_formatting.add(f'G2:H{N}', FormulaRule(formula=['AND($G2="",$H2<>"")'], fill=PatternFill('solid', fgColor='E3F4E8')))
ws.freeze_panes = 'C2'; ws.auto_filter.ref = f'A1:{get_column_letter(len(cols))}{N}'

ws = wb.create_sheet('Completitud')
cc = ['QID', 'Ficha', 'P17 país', 'es etiqueta+descr.', 'en etiqueta+descr.', 'P131 territorio', 'P6375 dirección', 'P625 coordenadas', 'Tipo específico', 'Campos /7']
ws.append(cc); header(ws, len(cc))
for i, r in enumerate(D03, 2):
    ws.append(r + [f'=SUM(C{i}:I{i})']); link(ws.cell(i, 1), f'https://www.wikidata.org/wiki/{r[0]}')
body(ws, 2, ws.max_row, len(cc))
ws.append(['Total con el campo', ''] + [f'=SUM({get_column_letter(c)}2:{get_column_letter(c)}23)' for c in range(3, 10)] + ['=ROUND(AVERAGE(J2:J23),1)'])
for c in range(1, 11): ws.cell(ws.max_row, c).font = Font(name=F, size=9, bold=True)
ws.conditional_formatting.add('C2:I23', FormulaRule(formula=['C2=0'], fill=PatternFill('solid', fgColor='FDE2E2')))
for i, wdt in enumerate([12, 40, 9, 11, 11, 10, 10, 11, 10, 9], 1): ws.column_dimensions[get_column_letter(i)].width = wdt
ws.freeze_panes = 'C2'

ws = wb.create_sheet('Propuestas')
pc = [('ID', 7), ('QID', 11), ('ID externo', 12), ('Institución', 30), ('Propiedad', 9), ('Valor actual', 24), ('Valor propuesto', 40), ('Cambios adicionales', 40), ('Evidencia', 46), ('Fuentes', 40), ('Justificación', 36), ('Impacto', 22), ('Estado', 14), ('Revisión Cynthia', 16), ('Fecha edición Wikidata', 14)]
ws.append([c[0] for c in pc]); header(ws, len(pc))
for p in proposals:
    ws.append([p['id'], p['qid'] or '(nueva)', p['external_id'] or '', p['institution_name'], p['property'], p['current_value'], p['proposed_value'], p['additional_changes'], p['evidence'], '\n'.join(p['source_urls']), p['justification'], p['expected_impact'], 'pending-review', '', ''])
body(ws, 2, ws.max_row, len(pc))
for r in range(2, ws.max_row + 1):
    q = ws.cell(r, 2).value
    if q and q.startswith('Q'): link(ws.cell(r, 2), f'https://www.wikidata.org/wiki/{q}')
    for c in (14, 15): ws.cell(r, c).fill = PatternFill('solid', fgColor='FFF7D6')
for i, (_, wdt) in enumerate(pc, 1): ws.column_dimensions[get_column_letter(i)].width = wdt
ws.cell(ws.max_row + 2, 1, 'Completar a mano (amarillo): «Revisión Cynthia» con el resultado de su verificación y la fecha cuando se haga la edición. Ejemplo: «Fuente confirmada 29-11» · «2026-11-30».').font = Font(name=F, size=9, italic=True, color=GREY)
ws.freeze_panes = 'D2'

ws = wb.create_sheet('Omisiones')
oc = [('ID', 8), ('Museo', 40), ('Núcleo científico', 18), ('Códigos Mapa Vivo', 18), ('Tipología 2019', 26), ('Página', 7), ('Acción', 40)]
ws.append([c[0] for c in oc]); header(ws, len(oc))
for r in rows:
    if r['sci'] and (not r['qid'] or r['estado'] == 'probable'):
        ws.append([r['id'], r['museo'], r['nucleo'], r['codigos'], r['tipologia'], r['pagina'], 'Crear ficha nueva' if not r['qid'] else 'Modelar el museo dentro de ' + r['qid']])
ws.append(['—', 'Museo de Zoología QCAZ (PUCE)', 'Candidato', 'CN03', '(no está en el directorio 2019)', '', 'Existe en Wikidata (Q22111683): omisión del directorio'])
ws.append(['—', 'Herbario Nacional del Ecuador', 'Revisar', 'CN03', '(no está en el directorio 2019)', '', 'Existe en Wikidata (Q60812562) como herbario'])
ws.append(['—', 'Jardín Botánico de Quito', 'Revisar', 'CN03; CN08', '(no está en el directorio 2019)', '', 'Existe en Wikidata (Q5926850) como jardín botánico'])
body(ws, 2, ws.max_row, len(oc))
for i, (_, wdt) in enumerate(oc, 1): ws.column_dimensions[get_column_letter(i)].width = wdt

ws = wb.create_sheet('Consultas SPARQL')
ws.append(['Archivo', 'Qué hace', 'Resultado 28-11-2026', 'WDQS']); header(ws, 4)
desc = {'dmq-01-mapa-museos-por-capa.rq': ('Mapa compartible: museos del DMQ por capa (oficial / genérico)', '17 puntos, 0 en alcance oficial'),
        'dmq-02-tabla-con-y-sin-coordenadas.rq': ('Tabla compartible con y sin coordenadas', '19 filas, 2 sin coordenadas'),
        'dmq-03-completitud-estermann.rq': ('Completitud de 7 campos por ficha', '22 fichas; 0 completas'),
        'dmq-04-cientificos-fuera-de-la-consulta.rq': ('Instituciones científicas conciliadas que la consulta oficial no ve', '9 fichas; 0 en alcance oficial'),
        'dmq-05-conteos-oficiales.rq': ('Conteos por capa', 'Oficial 0 · genérico 19 (17 con coordenadas)')}
for name, l in links.items():
    ws.append([f'queries/zona9/{name}', *desc[name], 'Abrir']); link(ws.cell(ws.max_row, 4), l['wdqs'])
body(ws, 2, ws.max_row, 4)
for r in range(2, ws.max_row + 1): link(ws.cell(r, 4), links[ws.cell(r, 1).value.split('/')[-1]]['wdqs'])
for i, wdt in enumerate([44, 60, 34, 10], 1): ws.column_dimensions[get_column_letter(i)].width = wdt

ws = wb.create_sheet('Metodología')
M = [('Territorio', 'Distrito Metropolitano de Quito (Q2466472) y Quito urbano (Q2900). No se usa la provincia de Pichincha como sustituto.'),
     ('Detección', 'Una ficha entra si (a) tiene P131 hacia Q2900 o Q2466472, o (b) tiene coordenadas dentro del rectángulo envolvente del límite oficial del DMQ (PUGS 2024): −0,60…0,28 de latitud y −78,95…−78,16 de longitud. Después cada punto se comprueba contra el polígono del límite.'),
     ('Clases', 'Inventario: P31/P279* museo (Q33506), planetario (Q148319) o museo de ciencias (Q588140). Alcance oficial: solo Q588140 y Q148319 con sus subclases.'),
     ('Por qué no P131+', 'La consulta que parte del territorio y recorre P131+ dio 502/504 en WDQS el 28-11-2026. Partir de los museos de Ecuador y comprobar P131/P131* responde en 5–30 s.'),
     ('Conciliación', 'Cada registro del directorio se buscó por etiqueta (wbsearchentities) y por texto completo con haswbstatement:P17=Q736. La identidad se decidió a mano: «confirmado» (mismo nombre y misma sede), «probable» (la ficha describe el edificio o la sede del museo), «sin ficha».'),
     ('Completitud', 'Marco de Beat Estermann: país, etiqueta y descripción en es, en en, entidad territorial, dirección, coordenadas y tipo específico. 7 campos.'),
     ('Fuentes', f'{DIR} ({DIR_URL}); Word bilingüe del equipo (45 fichas, Cynthia); libro Mapa_Vivo_Zona_9_Quito.xlsx; sitios institucionales y artículos citados en cada propuesta.'),
     ('Fechas', f'Consultas WDQS: {RUN}. Directorio: 2019 (histórico, falta confirmar vigencia). Fuentes web: consulta 28-11-2026.'),
     ('Límites', 'No se infieren coordenadas ni identidades por nombre. Las coordenadas del Word que vienen de Google Maps no se usan como fuente para Wikidata. Ninguna edición automática.')]
ws.append(['Tema', 'Detalle']); header(ws, 2)
for a, b in M: ws.append([a, b])
body(ws, 2, ws.max_row, 2); ws.column_dimensions['A'].width = 18; ws.column_dimensions['B'].width = 120
for s in wb.worksheets: s.sheet_view.showGridLines = False
xl = os.path.join(OUT, 'Matriz_Auditoria_Zona9_DMQ.xlsx'); wb.save(xl)
print('ok', len(rows), 'filas;', len(with_q), 'con QID;', len(new_q), 'nuevos;', len(proposals), 'propuestas')
