import json,io,re,unicodedata
from pypdf import PdfReader,PdfWriter
from pptx import Presentation
from pptx.util import Emu
o=json.load(open('app.json'));D=o['D'];M='/home/user/playtimeguitarshop/arena-jovem/public/m/'
def corta(src,ini,q,out,tit):
    w=PdfWriter();r=PdfReader(src)
    for i in range(ini,ini+q):w.add_page(r.pages[i])
    w.add_metadata({'/Title':tit,'/Author':'Arena Jovem'});w.compress_identical_objects(remove_identicals=True,remove_orphans=True);w.write(out)
R=PdfReader('livro/livro2.pdf');T=[''.join((p.extract_text() or '').split()) for p in R.pages]
for s in D['ser']:
    n=s['n'];ini=next(i for i,t in enumerate(T) if f"SÁBADO{n}DE18" in t)
    ok=all(f"SERMÃO{n}" in T[ini+k] for k in(2,3,4));assert ok,(n,ini)
    corta('livro/livro2.pdf',ini,5,f'site/baixar/estudos/Arena_Jovem_Palavra_{n:02d}_Estudo.pdf',f"Palavra {n}: {s['nome']}")
    corta('livro/celula.pdf',n-1,1,f'site/baixar/celula/Arena_Jovem_Palavra_{n:02d}_Celula.pdf',f"Folha da célula {n}: {s['nome']}")
    P=Presentation();P.slide_width,P.slide_height=Emu(12192000),Emu(6858000);P.core_properties.title=s['nome'];P.core_properties.author='Arena Jovem'
    key=lambda a:0 if 'titulo' in a else 1 if 'leitura' in a else 1+int(a[-1]) if 'ponto' in a else 8 if 'desafio' in a else 9
    for a in sorted([a for a in s['art'] if a.startswith('telao')],key=key):
        sl=P.slides.add_slide(P.slide_layouts[6]);pic=sl.shapes.add_picture(f'{M}p{n}/{a}.jpg',0,0,P.slide_width,P.slide_height)
        k=key(a);nt={0:s['tema'],1:f"{s['ref']}\n\n{s['ctx']}",8:s['desafio'],9:s['frase']}.get(k) or '\n\n'.join(s['pontos'][k-2]);alt={0:s['nome'],1:'Leitura: '+s['ref'],8:'Desafio: '+s['desafio'],9:s['frase']}.get(k) or s['pontos'][k-2][0]
        pic._element.nvPicPr.cNvPr.set('descr',alt);sl.notes_slide.notes_text_frame.text=nt
    P.save(f'site/baixar/slides/Arena_Jovem_Palavra_{n:02d}_Slides.pptx')
import shutil;shutil.copy('livro/livro2.pdf','site/baixar/livro/Arena_Jovem_Livro_da_Serie.pdf');shutil.copy('livro/celula.pdf','site/baixar/livro/Arena_Jovem_Folhas_da_Celula.pdf');shutil.copy('Redes_Sociais_Arena_Jovem/LEGENDAS.txt','site/baixar/livro/Arena_Jovem_Legendas_Redes.txt')
