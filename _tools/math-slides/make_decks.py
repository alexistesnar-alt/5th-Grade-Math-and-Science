"""Makes the math lesson slides for the class website from the Illustrative Mathematics / Kendall Hunt decks (CC BY-NC 4.0)."""
import json,re,os,copy,sys
from pptx import Presentation
from pptx.util import Emu,Pt
SRC='/tmp/im/src/'; OUT='/tmp/im/out/'
text=json.load(open('/tmp/im/text.json'))
SKIP={'8.10','8.11'}                    # unlike denominators that are not related: past NC.5.NF.1
def act(k,n): return [x[0] for x in text[k] if f'Activity {n}' in x[3]]
def warm(k): return [x[0] for x in text[k] if 'Warm-up' in x[3]]
DROP={k:[x[0] for x in v if x[1]=='cool'] for k,v in text.items()}   # the cool-down is the exit quiz
DROP['3.5']+=act('3.5',2)               # BCS map: Activity 1 only
DROP['7.3']+=act('7.3',2)               # BCS map: warm-up and Activity 1
DROP['6.17']+=[x[0] for x in text['6.17'][2:-1] if 'Activity 2' not in x[3]]  # BCS map: Activity 2 only
DROP['7.6']+=[9]; DROP['7.7']+=[5,7]    # diagrams that put parallelograms inside trapezoids (NC: exactly one pair)
DROP['4.10']+=[6,7,9,10]                # worked answers for the 4-digit version
def shapes(sh):
    for s in sh:
        yield s
        if s.shape_type==6: yield from shapes(s.shapes)
def sub(slide,pairs):
    n=0
    for s in shapes(slide.shapes):
        if not s.has_text_frame: continue
        for p in s.text_frame.paragraphs:
            t=''.join(r.text for r in p.runs)
            for a,b in pairs:
                if a in t:
                    t=t.replace(a,b); p.runs[0].text=t; n+=1
                    for r in p.runs[1:]: r.text=''
    return n
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from PIL import Image; import io,zipfile
plt.rcParams['mathtext.fontset']='stix'
fg=plt.figure(figsize=(2,1.2)); fg.text(.5,.5,r'$\frac{2}{3}+\frac{5}{12}$',fontsize=40,ha='center',va='center'); fg.savefig('/tmp/im/frac.png',dpi=200,transparent=True,bbox_inches='tight',pad_inches=.03)
FW,FH=Image.open('/tmp/im/frac.png').size
def slim(f):
    z=zipfile.ZipFile(f); o=io.BytesIO(); w=zipfile.ZipFile(o,'w',zipfile.ZIP_DEFLATED,compresslevel=9)
    for i in z.infolist():
        b=z.read(i)
        if '/media/' in i.filename and len(b)>60000 and i.filename.lower().endswith(('png','jpg','jpeg')):
            im=Image.open(io.BytesIO(b)); fmt=im.format; im.thumbnail((1500,1500)); q=io.BytesIO()
            if fmt=='PNG': (im.convert('RGBA').quantize(256,method=Image.Quantize.FASTOCTREE) if im.mode in('RGBA','LA','P') else im.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG)).save(q,'PNG',optimize=True)
            else: im.convert('RGB').save(q,'JPEG',quality=82,optimize=True)
            if q.tell()<len(b)*.9: b=q.getvalue()
        w.writestr(i.filename,b)
    w.close(); open(f,'wb').write(o.getvalue())
def process(k):
    p=Presentation(SRC+k+'.pptx'); S=list(p.slides); L=p.slides._sldIdLst; ids=list(L)
    if k=='4.10':
        print('4.10 edits',sub(S[4],[('There were 4,704 people at the record breaking folk dance in Peru.','There are 704 people in a folk dance show.'),('were there?','are there?')]),
              sub(S[7],[('4,704 people participate in the Peruvian folk dance.','704 people are in the folk dance show.')]))
    if k=='6.8':                         # BCS map: make the denominators in number 3 related
        for i,nm in ((5,'273'),(6,'285')):
            for x in S[i].shapes:
                if ';%s;'%nm in x.name:
                    part,rid=S[i].part.get_or_add_image_part('/tmp/im/frac.png'); x._element.blipFill.blip.rEmbed=rid
                    w0=x.width; h0=x.height; x.width=int(w0*1.12); x.height=int(x.width*FH/FW); x.top+=(h0-x.height)//2; print('6.8 fraction changed on slide',i+1)
    for s in S:                          # teacher notes come out
        for r in list(s.part.rels.values()):
            if r.reltype.endswith('/notesSlide'): s.part.drop_rel(r.rId)
    for i in sorted(set(DROP[k])): 
        e=ids[i-1]; p.part.drop_rel(e.rId); L.remove(e)
    el=p.part._element
    for f in el.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}embeddedFontLst'): el.remove(f)
    for r in list(p.part.rels.values()):
        if r.reltype.endswith('/font'): p.part.drop_rel(r.rId)
    # say what changed, on the license slide
    last=list(p.slides)[-1]
    for s in shapes(last.shapes):
        if s.has_text_frame and 'slide deck is copyright' in s.text_frame.text:
            q=copy.deepcopy(s.text_frame.paragraphs[0]._p); s.text_frame._txBody.append(q)
            P=s.text_frame.paragraphs[-1]
            for r in P.runs[1:]: r._r.getparent().remove(r._r)
            for x in list(P._p):
                if x.tag.endswith('}hlinkClick'): P._p.remove(x)
            P.runs[0].text='Changes made for this class: the cool-down slide and teacher notes were removed'+(', and some slides were removed or edited to match the NC standards and the district curriculum map.' if len(set(DROP[k]))>1 else '.')
    p.core_properties.author='Kendall Hunt Publishing; Illustrative Mathematics'
    p.save(OUT+k+'.pptx'); slim(OUT+k+'.pptx'); return len(p.slides)
if __name__=='__main__':
    n=0
    for k in text:
        if k in SKIP: continue
        n+=process(k)
    print('decks',len(os.listdir(OUT)),'slides',n)
