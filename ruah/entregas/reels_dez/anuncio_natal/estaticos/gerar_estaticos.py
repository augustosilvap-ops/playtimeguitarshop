# Gera o carrossel (1080x1080) e o estático (1080x1350 e 1080x1920) da campanha Natal na contramão.
import pathlib
BONE, INK = '#EEEAE1', '#0E0E0E'
A = '../assets'
P = [('c1','Ruach','preta',BONE,INK),('c2','We Carry The Spirit','off-white',INK,BONE),
     ('c3','O Invisível Move','preta',BONE,INK),('c4','What Do You Carry?','branca',INK,BONE)]
CSS = f'''@font-face{{font-family:CG;src:url(fonts/cg300n.ttf);font-weight:300}}
@font-face{{font-family:CG;src:url(fonts/cg500n.ttf);font-weight:500}}
@font-face{{font-family:CG;src:url(fonts/cg400i.ttf);font-weight:400;font-style:italic}}
@font-face{{font-family:CZ;src:url(fonts/cinzel900.ttf);font-weight:900}}
@font-face{{font-family:J;src:url(fonts/Jost-400-normal.woff2);font-weight:400}}
@font-face{{font-family:J;src:url(fonts/Jost-500-normal.woff2);font-weight:500}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{background:#555}}
.pg{{position:relative;overflow:hidden;font-family:CG,serif}}
.ey{{font:500 24px/1 J,sans-serif;letter-spacing:.42em;text-transform:uppercase;opacity:.6}}
.cz{{font:900 1em/1 CZ,serif;letter-spacing:.02em;white-space:nowrap}}
.de{{position:relative;display:inline-block;font:400 40px/1 J,sans-serif;opacity:.55}}
.de:after{{content:"";position:absolute;left:-6px;right:-6px;top:50%;height:3px;background:currentColor}}
.por{{font-weight:500;line-height:1}}
.it{{font-style:italic;font-weight:400}}
.tee{{object-fit:contain;filter:drop-shadow(0 26px 34px rgba(0,0,0,.30))}}
.sym{{position:absolute;opacity:.06}}
.c{{text-align:center}}
'''
def page(w,h,inner,bg,fg,name):
    return f'<div class="pg" id="{name}" style="width:{w}px;height:{h}px;background:{bg};color:{fg}">{inner}</div>'

pages = []
# ---- carrossel 1080x1080
pages.append(page(1080,1080,f'''
<img class="sym" src="{A}/simbolo.svg" style="left:190px;top:120px;width:700px;height:910px">
<p class="ey c" style="position:absolute;top:150px;left:0;right:0">Coleção 001</p>
<p class="c" style="position:absolute;top:220px;left:0;right:0;font:300 56px/1.1 CG,serif">Você esperava <span style="position:relative">Black Friday?<i style="position:absolute;left:-6px;right:-6px;top:55%;height:3px;background:{BONE}"></i></span></p>
<p class="cz c" style="position:absolute;top:340px;left:0;right:0;font-size:150px">NATAL.</p>
<p class="c it" style="position:absolute;top:520px;left:0;right:0;font-size:46px;opacity:.85">para celebrar o nascimento do Salvador.</p>
<i style="position:absolute;left:400px;top:620px;width:280px;height:2px;background:{BONE};opacity:.5"></i>
<p class="c" style="position:absolute;top:668px;left:0;right:0;font:400 34px/1.3 J,sans-serif;opacity:.8">Toda a Coleção 001</p>
<p class="c" style="position:absolute;top:720px;left:0;right:0"><span class="de">R$ 149,90</span></p>
<p class="c por" style="position:absolute;top:782px;left:0;right:0;font-size:132px">R$ 119,90</p>
<p class="ey c" style="position:absolute;top:960px;left:0;right:0;opacity:.7">Arraste →</p>
''',INK,BONE,'car1'))
for i,(img,nm,cor,bg,fg) in enumerate(P):
    pages.append(page(1080,1080,f'''
<p class="ey" style="position:absolute;top:70px;left:80px">0{i+1} / 04</p>
<p class="ey" style="position:absolute;top:70px;right:80px">Natal na contramão</p>
<img class="tee" src="{A}/{img}.png" style="position:absolute;left:220px;top:120px;width:640px;height:640px">
<p class="c" style="position:absolute;top:790px;left:0;right:0;font-weight:500;font-size:66px;line-height:1">{nm}</p>
<p class="c" style="position:absolute;top:874px;left:0;right:0;font:400 28px/1 J,sans-serif;letter-spacing:.04em;opacity:.7">Camiseta oversized {cor} · 100% algodão</p>
<p class="c" style="position:absolute;top:934px;left:0;right:0"><span class="de" style="font-size:34px;margin-right:26px;top:-8px">R$ 149,90</span><span class="por" style="font-size:72px">R$ 119,90</span></p>
''',bg,fg,f'car{i+2}'))
pages.append(page(1080,1080,f'''
<img class="sym" src="{A}/simbolo.svg" style="left:190px;top:120px;width:700px;height:910px">
<p class="ey c" style="position:absolute;top:170px;left:0;right:0">Coleção 001</p>
<p class="c it" style="position:absolute;top:240px;left:0;right:0;font-size:84px;line-height:1.1">Vista o que<br>você carrega.</p>
<i style="position:absolute;left:400px;top:470px;width:280px;height:2px;background:{BONE};opacity:.5"></i>
<p class="c" style="position:absolute;top:510px;left:0;right:0"><span class="de">R$ 149,90</span></p>
<p class="c por" style="position:absolute;top:570px;left:0;right:0;font-size:150px">R$ 119,90</p>
<p class="c it" style="position:absolute;top:740px;left:0;right:0;font-size:42px;opacity:.85">por tempo limitado</p>
<div style="position:absolute;left:260px;top:820px;width:560px;height:100px;background:{BONE};color:{INK};display:flex;align-items:center;justify-content:center;font:500 30px/1 J,sans-serif;letter-spacing:.24em;text-transform:uppercase">Garanta a sua →</div>
<p class="ey c" style="position:absolute;top:958px;left:0;right:0;letter-spacing:.2em">useruah.com</p>
''',INK,BONE,'car6'))

# ---- estático: grade 2x2, cada peça no fundo certo
def grade(x,y,w,h):
    ordem = [P[0],P[1],P[3],P[2]]  # xadrez: bone/preto em cima, preto/bone embaixo
    out=[]
    for k,(img,nm,cor,bg,fg) in enumerate(ordem):
        cx, cy = x+(k%2)*w, y+(k//2)*h
        s = min(w,h)*0.80
        out.append(f'''<div style="position:absolute;left:{cx}px;top:{cy}px;width:{w}px;height:{h}px;background:{bg};color:{fg}">
<img class="tee" src="{A}/{img}.png" style="position:absolute;left:{(w-s)/2:.0f}px;top:{h*0.04:.0f}px;width:{s:.0f}px;height:{s:.0f}px">
<p class="c" style="position:absolute;left:0;right:0;bottom:{h*0.06:.0f}px;font-weight:500;font-size:34px">{nm}</p></div>''')
    return '\n'.join(out)
def topo(top, size1, size2):
    return f'''<p class="ey c" style="position:absolute;top:{top}px;left:0;right:0">Coleção 001 · Natal na contramão</p>
<p class="cz c" style="position:absolute;top:{top+50}px;left:0;right:0;font-size:{size1}px">AQUI NÃO TEVE</p>
<p class="cz c" style="position:absolute;top:{top+50+size1*1.12:.0f}px;left:0;right:0;font-size:{size2}px">BLACK FRIDAY.</p>'''
def preco(top, big):
    return f'''<p class="c" style="position:absolute;top:{top}px;left:0;right:0;white-space:nowrap"><span class="it" style="font-size:44px;opacity:.85;margin-right:22px">Tem Natal:</span><span class="de" style="margin-right:22px;top:-6px">R$ 149,90</span><span class="por" style="font-size:{big}px">R$ 119,90</span></p>'''
pages.append(page(1080,1350,f'''{topo(64,64,64)}
{grade(0,280,540,440)}
{preco(1192,84)}
<p class="ey c" style="position:absolute;top:1300px;left:0;right:0;font-size:20px;letter-spacing:.2em">Por tempo limitado · useruah.com</p>
''',INK,BONE,'est_4x5'))
pages.append(page(1080,1920,f'''<img class="sym" src="{A}/simbolo.svg" style="left:470px;top:110px;width:140px;height:182px;opacity:.5">
{topo(330,78,78)}
{preco(560,96)}
{grade(0,700,540,460)}
<p class="it c" style="position:absolute;top:1652px;left:0;right:0;font-size:44px;opacity:.85">por tempo limitado</p>
<p class="ey c" style="position:absolute;top:1730px;left:0;right:0;letter-spacing:.2em">useruah.com</p>
''',INK,BONE,'est_9x16'))
pathlib.Path('estaticos.html').write_text(f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{"".join(pages)}</body></html>')
print('ok', len(pages))
