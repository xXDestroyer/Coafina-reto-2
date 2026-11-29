"""Generated DOCX fixtures are SYNTHETIC, never research about real institutions."""
import copy
import json
import tempfile
import unittest
from pathlib import Path
from docx import Document
from pipeline.word_import import preview,apply_preview,automatic_reference,parse_value,table_rows
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


def fixture(path):
    doc=Document();doc.add_heading('Datos generales Ecuador · TEST ONLY',1)
    doc.add_paragraph('Contexto de demostración, no investigación real.')
    for internal,lang,name,url in [('EC901','Español','Museo de prueba SOLO DEMOSTRACIÓN','https://example.org/es-one'),('EC901','English','Demonstration museum TEST ONLY','https://example.org/en-one'),('EC902','Español','Segundo museo SOLO DEMOSTRACIÓN','https://example.org/es-two')]:
        doc.add_heading(internal+' · '+name+' · '+lang,1)
        t=doc.add_table(rows=1,cols=4)
        for c,v in zip(t.rows[0].cells,['VARIABLE','INFORMACIÓN' if lang=='Español' else 'INFORMATION','FUENTE','QID']):c.text=v
        for label,value,qid in [('Nombre' if lang=='Español' else 'Name',name,''),('Descripción' if lang=='Español' else 'Description','TEXTO DE DEMOSTRACIÓN' if lang=='Español' else 'DEMONSTRATION TEXT',''),('Dirección' if lang=='Español' else 'Address','Dirección ficticia A' if lang=='Español' else 'Different fictional address B',''),('Fundador' if lang=='Español' else 'Founder','PERSONA FICTICIA','Q999999999'),('Coordenadas','Pendiente','')]:
            row=t.add_row().cells
            for c,v in zip(row,[label,value,'[1]',qid]):c.text=v
        a=t.add_row();b=t.add_row();a.cells[0].text='Horarios' if lang=='Español' else 'Opening hours';a.cells[1].text='Martes: 10:00–12:00';a.cells[2].text='[1]';b.cells[1].text='Domingo: 09:00–11:00';b.cells[2].text='[1]';a.cells[0].merge(b.cells[0])
        doc.add_paragraph('Referencias' if lang=='Español' else 'References');doc.add_paragraph('1. '+url)
    doc.save(path)


class WordImportTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.folder=Path(self.temp.name);self.path=self.folder/'SYNTHETIC-TEST-ONLY.docx';fixture(self.path)
        self.master={'records':[{'id':'EC901','name':'DEMONSTRATION','address':'OLD TEST VALUE'},{'id':'EC902','name':'DEMONSTRATION TWO'}]}
        self.masterpath=self.folder/'master.json';self.masterpath.write_text(json.dumps(self.master),encoding='utf-8')
        self.data=preview(self.path,self.masterpath)
    def tearDown(self):self.temp.cleanup()

    def test_bilingual_identity_is_one_internal_record_and_general_is_separate(self):
        self.assertEqual(self.data['report']['institutions'],2)
        self.assertEqual(self.data['report']['bilingual'],1)
        self.assertTrue(self.data['general_sections'])
        self.assertFalse(self.data['institutions'][0]['qid_candidates']) # Founder QID is not institution QID.

    def test_vertical_merge_subrows_and_local_references(self):
        first,second=self.data['institutions']
        hours=[f for f in first['facts'] if f['field']=='hours' and f['language']=='es']
        self.assertEqual(len(hours),2);self.assertIn('Domingo',hours[1]['value'])
        self.assertEqual(hours[1]['source_urls'],['https://example.org/es-one'])
        english=next(f for f in first['facts'] if f['field']=='name' and f['language']=='en')
        self.assertEqual(english['source_urls'],['https://example.org/en-one'])
        self.assertEqual(second['facts'][0]['source_urls'],['https://example.org/es-two'])

    def test_contradictions_and_pending_values_are_not_silently_resolved(self):
        self.assertTrue(any(c['field']=='address' for c in self.data['conflicts']))
        self.assertTrue(any(f['value'] is None for i in self.data['institutions'] for f in i['facts'] if f['field']=='coordinates'))

    def test_repeat_import_and_apply_are_idempotent(self):
        self.assertEqual(self.data,preview(self.path,self.masterpath))
        fact=next(f for f in self.data['institutions'][0]['facts'] if f['field']=='name')
        decisions={'previewId':self.data['previewId'],'reviewer':'SYNTHETIC TEST ONLY','accept':[{'factId':fact['id'],'justification':'SYNTHETIC TEST ONLY'}]}
        one=apply_preview(self.data,decisions,self.master);two=apply_preview(self.data,decisions,self.master,one)
        self.assertEqual(one,two);self.assertEqual(one['facts'][0]['verification'],'documented-not-verified')

    def test_verified_data_and_conflicting_values_need_explicit_review(self):
        fact=next(f for f in self.data['institutions'][0]['facts'] if f['field']=='address')
        decision={'previewId':self.data['previewId'],'reviewer':'SYNTHETIC TEST ONLY','accept':[{'factId':fact['id'],'justification':'SYNTHETIC TEST ONLY'}]}
        with self.assertRaises(ValueError):apply_preview(self.data,decision,self.master)
        decision['accept'][0]['resolveConflict']=True
        old=copy.deepcopy(fact);old['id']='old-SYNTHETIC';old['verification']='verified';existing={'version':'1.0','facts':[old],'history':[]}
        with self.assertRaises(ValueError):apply_preview(self.data,decision,self.master,existing)
        self.assertEqual(existing['facts'][0]['verification'],'verified')
        existing['facts'][0]['semantic_key']='LEGACY-PARSER-SHARED-KEY'
        with self.assertRaises(ValueError):apply_preview(self.data,decision,self.master,existing)

    def test_modified_preview_is_rejected(self):
        changed=copy.deepcopy(self.data);changed['institutions'][0]['name']='tampered TEST ONLY'
        with self.assertRaises(ValueError):apply_preview(changed,{'previewId':self.data['previewId'],'reviewer':'TEST','accept':[]},self.master)

    def test_numbering_style_and_explicit_start_override(self):
        doc=Document();p=doc.add_paragraph('https://example.org/SYNTHETIC',style='List Number')
        root=doc.part.numbering_part.element;definition=root.findall(qn('w:num'))[-1]
        nid=definition.get(qn('w:numId'));abstract_id=definition.find(qn('w:abstractNumId')).get(qn('w:val'))
        abstract=next(a for a in root.findall(qn('w:abstractNum')) if a.get(qn('w:abstractNumId'))==abstract_id)
        abstract.find(qn('w:lvl')).find(qn('w:numFmt')).set(qn('w:val'),'decimal')
        override=OxmlElement('w:lvlOverride');override.set(qn('w:ilvl'),'0');start=OxmlElement('w:startOverride');start.set(qn('w:val'),'7');override.append(start);definition.append(override)
        props=p._p.get_or_add_pPr();num=OxmlElement('w:numPr');numid=OxmlElement('w:numId');numid.set(qn('w:val'),nid);num.append(numid);props.append(num)
        counter={};self.assertEqual(automatic_reference(p,doc,counter),(7,None));self.assertEqual(automatic_reference(p,doc,counter),(8,None))
        inherited=doc.add_paragraph('TEST ONLY',style='List Number');self.assertIsInstance(automatic_reference(inherited,doc,{})[0],int)

    def test_horizontal_spans_and_invalid_coordinates_are_retained_for_review(self):
        doc=Document();table=doc.add_table(rows=1,cols=4);table.cell(0,0).text='TEST ONLY';table.cell(0,0).merge(table.cell(0,1))
        _,values,grid,_=next(table_rows(table));self.assertEqual(values[:2],['TEST ONLY','']);self.assertEqual(grid[0]['span'],2)
        self.assertIsNone(parse_value('coordinates','190, 500')[0]);self.assertIsNone(parse_value('latitude','100')[0]);self.assertEqual(parse_value('coordinates','-0.2, -78.5')[0],{'latitude':-.2,'longitude':-78.5})
