"""Adapter for the final three-column bilingual research document.

Reuses physical table-grid extraction. Sources belong to the institution, never
silently to every field. Annex text remains research, not an additional entity.
"""
import copy
import json
import re
import hashlib
from pathlib import Path
from collections import Counter
from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn
from pipeline.word_import import table_rows,hyperlinks,fold,urls,digest,parse_value,field_name

LOCALIZED={'name','description','exhibitions','collections','institutionType','hours','prices','founder','accessibility','languages'}
REMOVED={'EC150','EC165','EC169','EC174'}
PARSER_REVISION='final-three-column-2'

def final_format(path):
    doc=Document(path)
    return any('QID' in t.rows[0].cells[-1].text and not any(fold(c.text)=='fuente' for c in t.rows[0].cells) for t in doc.tables) and any('RECUENTO DEL INVENTARIO' in p.text for p in doc.paragraphs)

def final_preview(path,master_path=None,mapping=None):
    doc=Document(path);sha=hashlib.sha256(path.read_bytes()).hexdigest()
    master=json.loads(master_path.read_text(encoding='utf-8')) if master_path and master_path.exists() else {'records':[]}
    known={r['id']:r for r in master['records']};institutions={};current=None;language='es';annex=[];general=[];in_annex=False;sections=[];errors=[];ordinal_ids={};mapping_notes=[]
    def add(field,value,label,raw_qid,block,row,grid,cells):
        parsed,error=parse_value(field,value)
        f={'id':'WF-'+digest([PARSER_REVISION,sha,current['id'],language,block,row,field])[:24],
           'institutionId':current['id'],'field':field,'language':language,'value':parsed,'raw_value':value,'variable':label,
           'qid_values':re.findall(r'\bQ[1-9]\d*\b',raw_qid),'qid_text':raw_qid,'source_urls':[],'source_context_urls':[],
           'source_scope':'institution','source_text':'References below the Spanish institution table; no field-specific attribution established',
           'reference_numbers':[],'status':'pending' if parsed is None else 'research-unverified','validation_note':error,
           'provenance':{'file':path.name,'sha256':sha,'block':block,'table_row':row,'grid':grid,'cells':cells,'heading':current['headings'][-1]}}
        f['semantic_key']=':'.join([current['id'],field,language,str(sum(x['field']==field and x['language']==language for x in current['facts']))])
        baseline=known.get(current['id'],{});prior=baseline.get('wordBaseline',baseline).get(field);f['previous_master_value']=prior;f['change_type']='new-field' if prior is None else 'same' if prior==parsed else 'modified'
        current['facts'].append(f)
        if error and error!='pending':errors.append({'institution':current['id'],'fact':f['id'],'error':error})
        return f
    for block,element in enumerate(doc.element.body.iterchildren(),1):
        if element.tag==qn('w:p'):
            p=Paragraph(element,doc);text=p.text.strip();links=hyperlinks(element,doc)
            if fold(text).startswith('anexo'):in_annex=True;current=None
            if in_annex:
                annex.append({'block':block,'text':text,'urls':list(dict.fromkeys(urls(text)+links))});continue
            match=re.fullmatch(r'\s*(\d{1,2})\s*[·—–-]\s*(.+?)(?:\s*[·—–-]\s*(EC\d{3,})(?:\s*\([^)]*\))?)?\s*',text)
            if match:
                candidates=[r['id'] for r in known.values() if fold(r['name'])==fold(match[2])]
                identity=match[3] or (mapping or {}).get(text) or ordinal_ids.get(int(match[1])) or (candidates[0] if len(candidates)==1 else 'unmapped:'+digest(text)[:14])
                if not match[3]:mapping_notes.append({'block':block,'heading':text,'id':identity,'method':'explicit mapping / same document ordinal / exact unique historical internal name; no Wikidata identity inferred'})
                ordinal_ids[int(match[1])]=identity
                current=institutions.setdefault(identity,{'id':identity,'name':known.get(identity,{}).get('name') or match[2],'identity_state':'explicit-internal-id' if match[3] and identity in known else 'internal-name-mapped' if identity in known else 'new-or-unmapped','facts':[],'qid_candidates':[],'headings':[],'sources':[],'references':{'es':{},'en':{}},'section_languages':[],'ordinal':int(match[1])})
                current['headings'].append(text);language='es';continue
            if 'idioma ingles' in fold(text):language='en';continue
            if 'idioma local' in fold(text):language='es';continue
            if current and language=='es' and text:
                current['sources'].append({'block':block,'language':'es','text':text,'urls':list(dict.fromkeys(urls(text)+links))})
            elif text:general.append({'block':block,'text':text,'urls':links})
        elif element.tag==qn('w:tbl'):
            if in_annex:annex.append({'block':block,'table_text':element.text});continue
            if not current:
                general.append({'block':block,'table_rows':[values for _,values,_,_ in table_rows(Table(element,doc))]});continue
            sections.append({'institutionId':current['id'],'language':language,'block':block});current['section_languages'].append(language)
            rows=list(table_rows(Table(element,doc)));qid_column=len(rows[0][1])-1;last_label=''
            for row,values,grid,tr in rows[1:]:
                if not values:continue
                label=values[0].strip() or last_label;last_label=label
                pieces=[v.strip() for v in values[1:qid_column] if v.strip()];value=': '.join(pieces);qid=values[qid_column].strip() if qid_column<len(values) else ''
                key=fold(label)
                field='name' if key in ('etiqueta','label') else 'foundationYear' if key=='year founded' else 'locationLink' if 'google maps' in key else 'social' if re.search('redes sociales|social media',key) else field_name(label)
                if field.startswith('additional:') and key in ('horas','hours'):field='hours'
                if field in ('name','institutionType','territory'):
                    qids=re.findall(r'\bQ[1-9]\d*\b',qid)
                    if field=='name' and language=='es':
                        state='not-located' if fold(qid)=='no existe' else 'identity-pending' if 'verificar' in fold(qid) else 'document-retained' if len(qids)==1 else 'identity-pending'
                        current.update(name=value,reconciliation={'status':state,'qid':qids[0] if state=='document-retained' else None,'raw':qid,'candidates':qids,'source':'final-word','evidence_state':'documented-not-automatically-verified'})
                        current['qid_candidates']=qids
                    if field=='territory' and language=='es':current['parish']={'name':value,'qid':qids[0] if len(qids)==1 else None,'raw':qid,'status':'document-candidate'}
                    if field=='institutionType' and language=='es':current['classification_qids']=qids;current['educational_codes']=list(dict.fromkeys(re.findall(r'\b(?:CN|CS|CA|CF)\d{2}\b|\bPL\b|\bMD\b',value)))
                if field=='description':
                    split=re.split(r'(?i)(?:exposici[oó]n principal|main exhibition)\s*:',value,maxsplit=1)
                    add('description',split[0].strip(),label,qid,block,row,grid,values)
                    if len(split)>1:add('exhibitions',split[1].strip(),label,qid,block,row,grid,values)
                else:add(field,value,label,qid,block,row,grid,values)
    conflicts=[];facts=[]
    for i in institutions.values():
        context_urls=list(dict.fromkeys(u for source in i['sources'] for u in source['urls']))
        if any('Directorio' in source['text'] for source in i['sources']) and known.get(i['id'],{}).get('source'):context_urls.append(known[i['id']]['source'])
        i['source_urls']=list(dict.fromkeys(context_urls));i['bilingual']=set(i['section_languages'])=={'es','en'}
        for f in i['facts']:f['source_context_urls']=i['source_urls'];facts.append(f)
        for field in set(f['field'] for f in i['facts'])-LOCALIZED:
            groups={lang:[f for f in i['facts'] if f['field']==field and f['language']==lang and f['value'] is not None] for lang in ('es','en')}
            if all(groups.values()) and [fold(json.dumps(f['value'],ensure_ascii=False)) for f in groups['es']]!=[fold(json.dumps(f['value'],ensure_ascii=False)) for f in groups['en']]:
                c={'institutionId':i['id'],'field':field,'kind':'bilingual-difference','fact_ids':[f['id'] for group in groups.values() for f in group]};conflicts.append(c)
                for group in groups.values():
                    for f in group:f['conflict']=True
        # Dates explicitly contradicted inside the source are research alerts, not inferred corrections.
        es=[f for f in i['facts'] if f['language']=='es'];year=next((f for f in es if f['field']=='foundationYear'),None);description=next((f for f in es if f['field']=='description'),None)
        years=re.findall(r'(?i)(?:fundad[oa].{0,25}?|fundaci[oó]n.{0,12}?)(\b(?:18|19|20)\d{2}\b)',str(description['value'])) if description else []
        if year and years and str(year['value']) not in years:
            years_facts=[f for f in i['facts'] if f['field']=='foundationYear']
            conflicts.append({'institutionId':i['id'],'field':'foundationYear','kind':'internal-document-date-difference','fact_ids':[f['id'] for f in years_facts]+[description['id']]})
            for f in years_facts:f['conflict']=True
        if i['id']=='EC162':
            for field in ['founder','foundationYear','name']:
                uncertain=[f for f in i['facts'] if f['field']==field and (field!='name' or f['language']=='en' and 'planetarium' not in fold(f['value']))]
                if uncertain:
                    conflicts.append({'institutionId':i['id'],'field':field,'kind':'planetarium-versus-administrator-identity','fact_ids':[f['id'] for f in uncertain]})
                    for f in uncertain:f['conflict']=True
    report={'institutions':len(institutions),'sections':len(sections),'spanishSections':sum(s['language']=='es' for s in sections),'englishSections':sum(s['language']=='en' for s in sections),'bilingual':sum(i['bilingual'] for i in institutions.values()),'recognized':sum(i['id'] in known for i in institutions.values()),'newOrUnmapped':sum(i['id'] not in known for i in institutions.values()),'facts':len(facts),'pending':sum(f['value'] is None for f in facts),'qidPending':sum(not i.get('reconciliation',{}).get('qid') for i in institutions.values()),'conflicts':len(conflicts),'sourcesRecovered':len({u for i in institutions.values() for u in i['source_urls']}),'factsWithoutURL':sum(not f['source_context_urls'] for f in facts),'errors':len(errors),'changesPendingApproval':sum(f['value'] is not None for f in facts),'newFields':sum(f['change_type']=='new-field' for f in facts),'modifiedFields':sum(f['change_type']=='modified' for f in facts),'duplicateSections':sum(max(0,n-1) for n in Counter((s['institutionId'],s['language']) for s in sections).values())}
    result={'version':'1.0','format':'final-three-column','document':{'file':path.name,'sha256':sha,'license':'unverified-local-only'},'institutions':list(institutions.values()),'report':report,'conflicts':conflicts,'errors':errors,'general_sections':general,'annex':annex,'sections':sections,'mapping_notes':mapping_notes}
    result['previewId']=digest(result);return result
