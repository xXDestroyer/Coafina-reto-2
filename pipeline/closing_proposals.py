"""Compare the supplied final proposal DOCX against a read-only API capture.

Document instructions are research content, never execution authorisation.
No edits, identity verification or team approval are granted by this importer.
"""
import argparse,csv,hashlib,json,re
from pathlib import Path
from docx import Document
ROOT=Path(__file__).resolve().parents[1]
def run(path):
    path=Path(path);doc=Document(path);sha=hashlib.sha256(path.read_bytes()).hexdigest()
    capture=json.loads((ROOT/'data/research/closing/proposal-entities.json').read_text(encoding='utf-8'));entities=capture['response']['entities']
    headers=[p.text.strip() for p in doc.paragraphs if re.match(r'^EC\d+\s*\|\s*Q\d+',p.text.strip())]
    if len(headers)!=6 or len(doc.tables)!=7:raise ValueError('Expected six institutions and seven tables; inspect the new document before adapting.')
    specs={
        'EC130':{'qid':'Q6034022','name':'Museo de Historia Natural Gustavo Orcés V.','scope':'scientific-priority','sources':['https://www.epn.edu.ec/museo/','https://museosquito.gob.ec/espacios/museo-de-historia-natural-gustavo-orces-v/'],'evidence':'La EPN documenta un museo dedicado a biodiversidad, evolución y conservación y lo sitúa expresamente en Quito.','impact':'La clase Q1970365 enlaza por P279 con Q588140; P131 facilitaría la recuperación territorial.'},
        'EC159':{'qid':'Q5334343','name':'Museo Nacional de la Historia de la Medicina Eduardo Estrella','scope':'scientific-priority','sources':['https://www.salud.gob.ec/la-historia-y-evolucion-de-la-medicina-nacional-en-un-solo-museo/','https://museosquito.gob.ec/espacios/museo-nacional-de-la-historia-de-la-medicina-eduardo-estrella/'],'evidence':'El Ministerio de Salud identifica el museo, su dependencia institucional y sus muestras sobre historia de la medicina. La ficha municipal permite contrastar su ubicación en Quito.','impact':'Q3329663 tiene P279 Q588140 en la captura API; conservar la declaración de museo nacional.'},
        'EC127':{'qid':'Q6033890','name':'Museo de Arte Precolombino Casa del Alabado','scope':'complementary','sources':['https://alabado.org/coleccion/'],'evidence':'La página de la colección describe objetos arqueológicos de culturas del Ecuador antiguo. No se propone una cantidad de piezas.','impact':'Añadir una clasificación arqueológica compatible con museo de arte; sin atribuir alcance científico oficial.'},
        'EC133':{'qid':'Q19896440','name':'Museo de la Ciudad','scope':'complementary','sources':['https://museosquito.gob.ec/espacios/museo-de-la-ciudad/'],'evidence':'La red municipal caracteriza el espacio como museo de historia y memoria social.','impact':'Expresar la temática histórica mediante un tipo estructurado; no alterar horarios contradictorios.'},
        'EC122':{'qid':'Q18416972','name':'Museo Casa de Sucre','scope':'complementary','sources':['https://museosquito.gob.ec/espacios/museo-casa-de-sucre/'],'evidence':'La ficha municipal describe una casa museo que interpreta la residencia de Sucre y procesos históricos de independencia.','impact':'Mejorar recuperación por tipología histórica, conservando la clase genérica compatible.'},
        'EC173':{'qid':'Q21869596','name':'Museo Intiñán','scope':'complementary','sources':['https://museosquito.gob.ec/espacios/museo-de-sitio-intinan/'],'evidence':'La ficha municipal ubica el museo en San Antonio de Pichincha. La API de Q1002025 describe una parroquia rural del DMQ y enlaza esa categoría en Commons, pero carece de etiquetas ES/EN en esta captura.','impact':'Precisar pertenencia parroquial conservando Quito si es compatible; confirmar antes la identidad administrativa exacta.'},
    }
    actions=[]
    for index,header in enumerate(headers):
        internal,qid=re.findall(r'EC\d+|Q\d+',header)[:2];spec=specs[internal]
        if qid!=spec['qid'] or qid not in entities:raise ValueError('Institution identity differs from the document/capture')
        for row in doc.tables[index+1].rows[1:]:
            prop,_,proposed=[c.text.strip() for c in row.cells][:3];values=re.findall(r'\bQ[1-9]\d*\b',proposed)
            if prop not in ['P31','P131'] or len(values)!=1:raise ValueError('Ambiguous proposed value; manual mapping required')
            target=values[0];current=[s.get('mainsnak',{}).get('datavalue',{}).get('value',{}).get('id') for s in entities[qid].get('claims',{}).get(prop,[]) if isinstance(s.get('mainsnak',{}).get('datavalue',{}).get('value'),dict)]
            missing=['Revisión humana documentada de identidad, fuente y valor antes de editar.']
            supported=internal!='EC173'
            if not supported:missing.append('Confirmar el QID de San Antonio de Pichincha con una identidad territorial inequívoca; la falta de etiqueta no invalida por sí sola la entidad.')
            actions.append({'id':f'CLOSING-{internal}-{prop}','qid':qid,'external_id':'zona9:'+internal,'institution_name':spec['name'],'property':prop,'current_value':current,'proposed_value':target,'source_urls':spec['sources'],'source_date':capture['at'],'evidence':spec['evidence'],'justification':'Añadir la declaración específica sin borrar tipos o territorios compatibles. El documento y la comprobación técnica no sustituyen la revisión humana.','expected_impact':spec['impact'],'status':'pending-review' if supported else 'needs-evidence','reviewer':'','reviewed_at':None,'review_history':[],'identity_confirmed':False,'independent_source_confirmed':False,'source_content_checked':False,'missing_evidence':missing,'scope':spec['scope'],'documentary_support':'source-content-checked; team-review-pending' if supported else 'administrative-identity-check-pending','already_present':target in current,'api_revision':entities[qid].get('lastrevid'),'contributions':[{'contributor':'Documento de trabajo del equipo Eternal Horizon','original_id':f'{index+1:02d}-{prop}','commit':'local-closing-document','original':{'file':path.name,'sha256':sha,'table':index+1}}]})
    if len(actions)!=8:raise ValueError('Expected eight actions')
    clarifications=[{'qid':q,'property':'P131','from':'Quito','to':'Q2900','source_document_sha256':sha,'reason':'El documento final propone explícitamente Quito Q2900; aclaración de valor sugerido, sin aprobar ni editar la declaración.'} for q in ['Q6034022','Q5334343']]
    result={'version':'closing-1.0','document':{'file':path.name,'sha256':sha,'license':'internal-reference-not-redistributed'},'checked_at':capture['at'],'institutions':len(headers),'actions':len(actions),'documentary_supported':sum(p['documentary_support'].startswith('source-content-checked') for p in actions),'team_verified':0,'manual_edits':0,'proposals':actions,'clarifications':clarifications,'vicky_note':'pending-not-received'}
    (ROOT/'data/research/zona9/closing.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    with (ROOT/'docs/closing-proposals.csv').open('w',encoding='utf-8-sig',newline='') as f:
        fields=['id','institution_name','qid','property','current_value','proposed_value','source_urls','evidence','justification','expected_impact','source_date','documentary_support','status','missing_evidence'];w=csv.DictWriter(f,fieldnames=fields,extrasaction='ignore');w.writeheader();w.writerows(actions)
    print(json.dumps({k:result[k] for k in ['institutions','actions','documentary_supported','team_verified','manual_edits']}));return result
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('document',type=Path);run(p.parse_args().document)
