"""Bilingual museum research DOCX -> preview -> explicitly selected research facts.

Never executes document content or fetches references. No Wikidata writes. Numbered
references are scoped by institution and language. Unknown fields and physical rows
remain in provenance. Same-file imports and applications are idempotent.
"""
import argparse
import copy
import hashlib
import json
import re
import shutil
import unicodedata
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from docx import Document
from docx.table import Table, _Cell
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn

ROOT=Path(__file__).resolve().parents[1]
LOCALIZED={'name','description','exhibitions','collections','accessibility','languages'}
PENDING=re.compile(r'^(?:pendiente|por verificar|por investigar|no disponible|sin dato|n/?a|pending|not available|unknown|to be confirmed|[-—])\.?$',re.I)
RULES=[('qid',r'^(?:qid|wikidata|identificador wikidata)$'),('id',r'^(?:id|identificador interno|internal id|codigo interno)$'),
 ('name',r'^(?:nombre|name|institution name|museum name|nombre institucional|nombre del museo|nombre de la institucion)$'),
 ('institutionType',r'tipo (?:de museo|institucional)|museum type|type of museum|institution type'),
 ('classification',r'clasific|thematic|tematica|disciplin'),('founder',r'fundador|founder'),
 ('foundationYear',r'fundacion|foundation|founded|establishment'),('inauguration',r'inaugur|opening date'),
 ('description',r'descrip|description'),('exhibitions',r'exposicion|exposition|exhibition'),
 ('collections',r'coleccion|collection'),('address',r'direccion|address'),
 ('coordinates',r'coordenad|coordinate'),('latitude',r'^latitud|^latitude'),('longitude',r'^longitud|^longitude'),
 ('locationLink',r'enlace.*ubicacion|location link|map link|ubicacion.*url'),
 ('territory',r'entidad territorial|territorial entity|parroquia|parish|canton|province|provincia'),
 ('hours',r'horario|atencion|opening hours|visiting hours|schedule|days|dias'),
 ('prices',r'tarifa|precio|fee|admission|price|rate|entrada'),('phone',r'telefono|phone|telephone'),
 ('email',r'correo|e-?mail'),('website',r'pagina web|sitio web|website|web site|^web$'),
 ('accessibility',r'accesib|accessib'),('languages',r'idioma|lengua|language'),('operatingStatus',r'funcionamiento|operating status')]


def fold(value): return ''.join(c for c in unicodedata.normalize('NFD',str(value)) if not unicodedata.combining(c)).strip().casefold()
def digest(value): return hashlib.sha256(json.dumps(value,ensure_ascii=False,sort_keys=True,default=str).encode()).hexdigest()
def urls(text): return list(dict.fromkeys(u.rstrip('.,;)]') for u in re.findall(r'https?://[^\s<>"\[\]]+',text)))
def field_name(text):
    key=fold(text).rstrip(':')
    key=re.sub(r'\s*\((?:espanol|ingles|english|spanish)\)\s*$|\s+(?:en|in)\s+(?:espanol|ingles|english|spanish)\s*$','',key)
    return next((name for name,pattern in RULES if re.search(pattern,key)),'additional:'+re.sub(r'\W+','-',key).strip('-'))


def cell_text(tc):
    return '\n'.join(''.join(t.text or '' if t.tag==qn('w:t') else '\n' if t.tag in (qn('w:br'),qn('w:cr')) else '\t' if t.tag==qn('w:tab') else '' for t in p.iter()) for p in tc.iter(qn('w:p'))).strip()
def hyperlinks(element,doc):
    result=[]
    for link in element.iter(qn('w:hyperlink')):
        rel=link.get(qn('r:id'))
        if rel and rel in doc.part.rels:
            target=doc.part.rels[rel].target_ref
            if target.startswith(('https://','http://')): result.append(target)
    return list(dict.fromkeys(result))


def table_rows(table):
    """Respect physical grid spans/vMerge rather than duplicating python-docx cells."""
    carry={}
    for index,tr in enumerate(table._tbl.tr_lst,1):
        values=[];origins=[];column=0
        for tc in tr.tc_lst:
            props=tc.tcPr;span=int(props.gridSpan.val) if props is not None and props.gridSpan is not None else 1
            vertical=props.vMerge if props is not None else None
            value=cell_text(tc)
            if vertical is not None and vertical.val=='continue' and not value: value=carry.get(column,'')
            if vertical is not None: carry[column]=value
            else: carry.pop(column,None)
            for offset in range(span):
                values.append(value if offset==0 else '')
                origins.append({'column':column+offset+1,'span':span,'vertical_merge':vertical.val if vertical is not None else None})
            column+=span
        yield index,values,origins,tr


def parse_value(field,value):
    if not value.strip() or PENDING.fullmatch(value.strip()): return None,'pending'
    if field=='qid':
        return (value.strip(),None) if re.fullmatch(r'Q[1-9]\d*',value.strip()) else (None,'Invalid institutional QID')
    if field in ('latitude','longitude'):
        try:
            number=float(value.replace(',','.'))
            if not -(90 if field=='latitude' else 180)<=number<=(90 if field=='latitude' else 180): raise ValueError()
            return number,None
        except ValueError: return None,'Invalid coordinate component'
    if field=='coordinates':
        match=re.fullmatch(r'\s*\(?\s*(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)\s*\)?\s*',value)
        if match:
            lat,lon=map(float,match.groups())
            if -90<=lat<=90 and -180<=lon<=180:return {'latitude':lat,'longitude':lon},None
        return None,'Coordinates require explicit latitude, longitude; map URLs are retained separately'
    if field=='email' and not all(re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',part) for part in re.split(r'\s*[/;,]\s*',value)):return value,'Email format needs review'
    if field in ('website','locationLink') and not re.match(r'^(https?://|www\.)',value,re.I):return value,'URL format needs review'
    return value,None


def automatic_reference(paragraph,doc,counters):
    """Read decimal OOXML numbering, including inherited styles and start overrides.

    Unsupported numbering is reported rather than guessed as a numbered URL.
    """
    num=paragraph._p.find('./'+qn('w:pPr')+'/'+qn('w:numPr'))
    style=paragraph.style
    while num is None and style is not None:
        num=style.element.find('./'+qn('w:pPr')+'/'+qn('w:numPr'))
        style=style.base_style
    if num is None:return None,None
    nid=num.find(qn('w:numId'));level=num.find(qn('w:ilvl'))
    if nid is None:return None,'Numbered reference without numId'
    nid=nid.get(qn('w:val'));level=level.get(qn('w:val')) if level is not None else '0'
    root=doc.part.numbering_part.element
    definition=next((n for n in root.findall(qn('w:num')) if n.get(qn('w:numId'))==nid),None)
    if definition is None:return None,'Numbering definition missing'
    abstract_id=definition.find(qn('w:abstractNumId'))
    abstract=next((n for n in root.findall(qn('w:abstractNum')) if abstract_id is not None and n.get(qn('w:abstractNumId'))==abstract_id.get(qn('w:val'))),None)
    spec=next((n for n in abstract.findall(qn('w:lvl')) if n.get(qn('w:ilvl'))==level),None) if abstract is not None else None
    override=next((n for n in definition.findall(qn('w:lvlOverride')) if n.get(qn('w:ilvl'))==level),None)
    replacement=override.find(qn('w:lvl')) if override is not None else None
    if replacement is not None:spec=replacement
    fmt=spec.find(qn('w:numFmt')) if spec is not None else None
    if level!='0' or fmt is None or fmt.get(qn('w:val'))!='decimal':return None,'Only single-level decimal references are resolved automatically'
    start=spec.find(qn('w:start'));start_override=override.find(qn('w:startOverride')) if override is not None else None
    if start_override is not None:start=start_override
    key=(nid,level);counters[key]=counters.get(key,int(start.get(qn('w:val'))) - 1 if start is not None else 0)+1
    return counters[key],None


def preview(path,master_path=None,mapping=None):
    with zipfile.ZipFile(path) as archive:
        if sum(i.file_size for i in archive.infolist())>80_000_000: raise ValueError('DOCX exceeds uncompressed research limit')
    from pipeline.word_final import final_format,final_preview
    if final_format(path):return final_preview(path,master_path,mapping)
    raw_hash=hashlib.sha256(path.read_bytes()).hexdigest();doc=Document(path)
    master=json.loads(master_path.read_text(encoding='utf-8')) if master_path and master_path.exists() else {'records':[]}
    known={r['id']:r for r in master['records']};mapping=mapping or {}
    institutions={};current=None;language='es';heading='';general=[];errors=[];reference_mode=False
    numbering={}

    def context(title,explicit_id=None):
        nonlocal current,heading,reference_mode
        heading=title;reference_mode=False
        key=explicit_id or mapping.get(title) or 'unmapped:'+digest(title)[:14]
        if key not in institutions: institutions[key]={'id':key,'name':known.get(key,{}).get('name') or title,'identity_state':'explicit-internal-id' if key in known else 'new-or-unmapped','facts':[],'references':{'es':{},'en':{}},'headings':[],'section_languages':[]}
        current=institutions[key];current['headings'].append(title)
        current['section_languages'].append(language)

    def inspect_heading(text,style=''):
        nonlocal language,reference_mode,current
        if re.search(r'datos generales|general data',text,re.I):current=None;reference_mode=False;return True
        if re.search(r'\b(?:english|ingles|inglés|version en|ficha en)\b',text,re.I): language='en'
        elif re.search(r'\b(?:espanol|español|spanish|version es|ficha es)\b',text,re.I): language='es'
        match=re.search(r'\bEC\d{3,}\b',text,re.I)
        if match and ('http' not in text and len(text)<200 or re.search(r'heading|titulo|título',style,re.I)): context(text,match.group().upper());return True
        if fold(text).rstrip(':') in ('fuentes','references','referencias','sources'):reference_mode=True;return True
        if re.search(r'heading|titulo|título',style,re.I) and re.search(r'museo|museum|planetari|centro cultural',text,re.I) and len(text)<180 and not re.search(r'datos generales|general data|zona ?9|45 museo',text,re.I):context(text);return True
        return False

    def reference(text,link_urls,number=None):
        if current is None:return False
        match=re.match(r'^\s*\[?(\d+)\]?[).:\-]?\s+',text)
        ref=match.group(1) if match else number
        found=urls(text)+link_urls
        if ref and found:
            previous=current['references'][language].get(str(ref))
            entry={'text':text,'urls':list(dict.fromkeys(found))}
            if previous and previous!=entry:errors.append({'institution':current['id'],'error':'Repeated source number with different content','reference':str(ref),'language':language})
            else:current['references'][language][str(ref)]=entry
            return True
        return False

    for block_index,element in enumerate(doc.element.body.iterchildren(),1):
        if element.tag==qn('w:p'):
            paragraph=Paragraph(element,doc);text=paragraph.text.strip();links=hyperlinks(element,doc)
            if not text and not links:continue
            if inspect_heading(text,paragraph.style.name if paragraph.style else ''):continue
            automatic=None
            if reference_mode:
                automatic,number_error=automatic_reference(paragraph,doc,numbering)
                if number_error:errors.append({'institution':current['id'] if current else None,'block':block_index,'error':number_error})
            if reference(text,links,automatic):continue
            general.append({'block':block_index,'institution_context':current['id'] if current else None,'language':language,'text':text,'urls':links})
        elif element.tag==qn('w:tbl'):
            table=Table(element,doc);columns={'variable':0,'information':1,'source':2,'qid':3};last_field=None
            for row_index,values,origins,tr in table_rows(table):
                if not values:continue
                keys=[fold(v) for v in values]
                if any(k in ('variable','field') for k in keys) and any(k in ('informacion','information','value') for k in keys):
                    for i,k in enumerate(keys):
                        if k in ('variable','field'):columns['variable']=i
                        elif k in ('informacion','information','value'):columns['information']=i
                        elif k in ('fuente','source','sources'):columns['source']=i
                        elif k=='qid':columns['qid']=i
                    if 'information' in keys:language='en'
                    continue
                nonempty=[v for v in values if v.strip()]
                links=hyperlinks(tr,doc)
                if len(nonempty)==1 and inspect_heading(nonempty[0]):continue
                get=lambda key:values[columns[key]].strip() if columns[key]<len(values) else ''
                label=get('variable');value=get('information');source=get('source');qid=get('qid')
                if reference(label+' '+value+' '+source,links) and (reference_mode or re.fullmatch(r'\[?\d+\]?[).]?',label)):continue
                if not label and last_field:label=last_field
                field=field_name(label)
                if field=='id' and re.fullmatch(r'EC\d{3,}',value,re.I):
                    previous=current;context(heading or value,value.upper())
                    if previous and previous['id'].startswith('unmapped:'):
                        current['facts'].extend(previous['facts']);current['references']=previous['references'];institutions.pop(previous['id'],None)
                    continue
                if current is None and field=='name' and value and fold(value) not in ('ecuador','quito','distrito metropolitano de quito'):
                    context(value)
                if current is None:
                    general.append({'block':block_index,'row':row_index,'cells':values,'urls':links});continue
                last_field=label
                if not label or field=='additional:':
                    errors.append({'institution':current['id'],'block':block_index,'row':row_index,'error':'Unrecognized variable; physical row retained','cells':values});continue
                if field=='name' and value:current.setdefault('localized',{}).setdefault(language,{})['name']=value
                parsed,error=parse_value(field,value)
                refs=[n for group in re.findall(r'\[([\d\s,;]+)\]',source) for n in re.findall(r'\d+',group)]
                if not refs and re.fullmatch(r'\s*\d+(?:\s*[,;]\s*\d+)*\s*',source):refs=re.findall(r'\d+',source)
                refs=list(dict.fromkeys(refs))
                fact={'field':field,'language':language,'value':parsed,'raw_value':value,'variable':label,'source_text':source,'reference_numbers':refs,
                    'source_urls':list(dict.fromkeys(urls(source)+links)),'qid_values':re.findall(r'\bQ[1-9]\d*\b',qid),
                    'status':'pending' if parsed is None else 'research-unverified','validation_note':error,
                    'provenance':{'file':path.name,'sha256':raw_hash,'block':block_index,'table_row':row_index,'grid':origins,'cells':values,'heading':heading}}
                fact['id']='WF-'+digest([raw_hash,current['id'],language,block_index,row_index,field])[:24]
                current['facts'].append(fact)
                if error and error!='pending':errors.append({'institution':current['id'],'fact':fact['id'],'error':error})

    all_facts=[];conflicts=[];missing_sources=0
    for institution in institutions.values():
        ordinals={}
        for fact in institution['facts']:
            fact['institutionId']=institution['id'];field=fact['field'];lang=fact['language']
            for number in fact['reference_numbers']:
                ref=institution['references'][lang].get(number)
                if ref:fact['source_urls']=list(dict.fromkeys(fact['source_urls']+ref['urls']))
                else:fact.setdefault('unresolved_references',[]).append(number)
            if not fact['source_urls']:missing_sources+=1
            bucket=(field,lang);ordinal=ordinals.get(bucket,0);ordinals[bucket]=ordinal+1
            fact['semantic_key']=':'.join([institution['id'],field,lang if field in LOCALIZED else 'shared',str(ordinal)])
            prior=known.get(institution['id'],{}).get(field)
            fact['previous_master_value']=prior
            fact['change_type']='new-field' if prior is None else 'same' if fold(json.dumps(prior,ensure_ascii=False))==fold(json.dumps(fact['value'],ensure_ascii=False)) else 'modified'
            all_facts.append(fact)
        for field in set(f['field'] for f in institution['facts'])-LOCALIZED:
            by_lang={lang:[f for f in institution['facts'] if f['field']==field and f['language']==lang and f['value'] is not None] for lang in ['es','en']}
            if all(by_lang.values()) and sorted(fold(json.dumps(f['value'],ensure_ascii=False)) for f in by_lang['es'])!=sorted(fold(json.dumps(f['value'],ensure_ascii=False)) for f in by_lang['en']):
                c={'institutionId':institution['id'],'field':field,'kind':'possible-bilingual-contradiction-or-format-difference','fact_ids':[f['id'] for group in by_lang.values() for f in group]};conflicts.append(c)
                for group in by_lang.values():
                    for f in group:f['conflict']=True
        institution['bilingual']=all(any(f['language']==lang for f in institution['facts']) for lang in ['es','en'])
        qids=set(q for f in institution['facts'] if f['field'] in ('qid','name') for q in (f['qid_values'] if f['field']=='name' else [f['value']]) if isinstance(q,str) and re.fullmatch(r'Q[1-9]\d*',q))
        institution['qid_candidates']=sorted(qids)
    if not institutions:errors.append({'error':'No institutional sections recognized. Inspect headings and column mapping before applying.'})
    report={'institutions':len(institutions),'recognized_ids':sum(i in known for i in institutions),'new_or_unmapped':sum(i not in known for i in institutions),'bilingual':sum(i['bilingual'] for i in institutions.values()),'facts':len(all_facts),'pending_fields':sum(f['value'] is None for f in all_facts),'qid_pending':sum(not i['qid_candidates'] for i in institutions.values()),'conflicts':len(conflicts),'sources_recovered':sum(len({url for f in i['facts'] for url in f['source_urls']}) for i in institutions.values()),'facts_without_source_url':missing_sources,'suspected_duplicate_sections':sum(any(i['section_languages'].count(lang)>1 for lang in ['es','en']) for i in institutions.values()),'new_fields':sum(f['change_type']=='new-field' for f in all_facts),'modified_fields':sum(f['change_type']=='modified' for f in all_facts),'errors':len(errors),'changes_pending_approval':len(all_facts)}
    result={'version':'1.0','document':{'file':path.name,'sha256':raw_hash,'license':'unverified-local-only'},'institutions':list(institutions.values()),'general_sections':general,'conflicts':conflicts,'errors':errors,'report':report}
    result['previewId']=digest(result)
    return result


def apply_preview(preview_data,decisions,master,existing=None):
    original=copy.deepcopy(preview_data);identifier=original.pop('previewId')
    if digest(original)!=identifier or decisions.get('previewId')!=identifier:raise ValueError('Preview changed or decisions belong to another preview')
    reviewer=str(decisions.get('reviewer','')).strip()
    if not reviewer:raise ValueError('A real reviewer must explicitly select research changes')
    result=copy.deepcopy(existing or {'version':'1.0','facts':[],'history':[]})
    ids={r['id'] for r in master['records']};all_facts={f['id']:f for i in preview_data['institutions'] for f in i['facts']}
    accepted=decisions.get('accept',[])
    if not accepted:raise ValueError('No selected facts; nothing applied')
    for choice in accepted:
        fact=all_facts.get(choice['factId'])
        if not fact or fact['institutionId'] not in ids:raise ValueError('Unknown fact or institution: map internal identity before applying')
        if fact['value'] is None:raise ValueError('Pending/invalid value cannot become documented information')
        if not (fact['source_urls'] or fact.get('source_scope')=='institution' and fact.get('source_context_urls')) or fact.get('unresolved_references'):raise ValueError('Resolve source evidence before applying')
        justification=str(choice.get('justification','')).strip()
        if not justification:raise ValueError('Every selected change needs justification')
        if fact.get('conflict') and not choice.get('resolveConflict'):raise ValueError('Bilingual difference requires an explicit choice')
        if any(f['id']==fact['id'] for f in result['facts']):continue
        protected=[f for f in result['facts'] if f.get('institutionId')==fact['institutionId'] and f.get('field')==fact['field'] and f.get('verification')=='verified' and not f.get('supersededBy')]
        if protected and not choice.get('replaceVerified'):raise ValueError('Verified field protected across importer versions; explicit replacement review required')
        old=[f for f in result['facts'] if f['semantic_key']==fact['semantic_key'] and not f.get('supersededBy')]
        if any(f.get('verification')=='verified' for f in old) and not choice.get('replaceVerified'):raise ValueError('Verified value protected; explicit review of replacement required')
        at=datetime.now(timezone.utc).isoformat()
        for previous in old:previous['supersededBy']=fact['id']
        consulted=choice.get('consultedAt')
        if consulted:datetime.fromisoformat(consulted.replace('Z','+00:00'))
        new=copy.deepcopy(fact);new.update(conflictResolved=bool(choice.get('resolveConflict',False)),verification='documented-not-verified',review={'reviewer':reviewer,'at':at,'justification':justification},consultedAt=consulted,historical=bool(choice.get('historical',True)),evidenceChecked=bool(choice.get('evidenceChecked',False)))
        result['facts'].append(new);result['history'].append({'previewId':identifier,'factId':fact['id'],'reviewer':reviewer,'at':at,'justification':justification})
    return result


def main():
    p=argparse.ArgumentParser();sub=p.add_subparsers(dest='command',required=True)
    pre=sub.add_parser('preview');pre.add_argument('file',type=Path);pre.add_argument('--mapping',type=Path)
    app=sub.add_parser('apply');app.add_argument('preview',type=Path);app.add_argument('--decisions',type=Path,required=True)
    args=p.parse_args();folder=ROOT/'data/research/zona9';folder.mkdir(parents=True,exist_ok=True);master_path=folder/'master.json'
    if args.command=='preview':
        data=preview(args.file,master_path,json.loads(args.mapping.read_text(encoding='utf-8')) if args.mapping else None)
        versions=folder/'word-originals';versions.mkdir(exist_ok=True);copy=versions/(data['document']['sha256']+'-'+args.file.name)
        if not copy.exists():shutil.copy2(args.file,copy)
        (versions/(data['previewId']+'.preview.json')).write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
        (folder/'word-preview.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
        print(json.dumps(data['report'],ensure_ascii=False));print('Preview only; no institutional value has been applied.')
    else:
        target=folder/'word-research.json';existing=json.loads(target.read_text(encoding='utf-8')) if target.exists() else None
        result=apply_preview(json.loads(args.preview.read_text(encoding='utf-8')),json.loads(args.decisions.read_text(encoding='utf-8')),json.loads(master_path.read_text(encoding='utf-8')),existing)
        if target.exists():
            versions=folder/'versions';versions.mkdir(exist_ok=True);(versions/(digest(existing)+'-word-research.json')).write_bytes(target.read_bytes())
        temporary=folder/'word-research.tmp';temporary.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8');temporary.replace(target)
        print(f"{len(result['facts'])} research facts retained. No automatic verification or Wikidata edits.")


if __name__=='__main__':main()
