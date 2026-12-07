# Reel "Desfile" (1080x1920): as 4 camisetas giram em leque, o fundo muda com a peça da frente.
# Rodar: python3 gerar.py  (escreve index.html e compositions/*.html)
import os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
W, H = 1080, 1920
INK, BONE = '#0E0E0E', '#EEEAE1'
PECAS = [  # (imagem, nome, sub, fundo, tinta)
  ('c1', 'Ruach', 'Camiseta oversized preta', BONE, INK),
  ('c2', 'We Carry The Spirit', 'Camiseta oversized off-white', INK, BONE),
  ('c3', 'O Invisível Move', 'Camiseta oversized preta', BONE, INK),
  ('c4', 'What Do You Carry?', 'Camiseta oversized branca', INK, BONE),
]
STEP = 2.8            # tempo de cada peça na frente
SWAP = 0.85           # duração da troca
D1 = STEP * 4 + 0.2   # cena do desfile
D2 = 3.4              # fecho
TOTAL = round(D1 + D2, 2)
CX, CY, TW = 540, 810, 590   # centro e largura da peça da frente
# slots: 0 frente, 1 direita, 2 fundo, 3 esquerda
SLOTS = [
  dict(x=0, y=0, scale=1, rotation=0, opacity=1, z=4),
  dict(x=330, y=-60, scale=.6, rotation=8, opacity=1, z=3),
  dict(x=0, y=-150, scale=.44, rotation=0, opacity=.85, z=1),
  dict(x=-330, y=-60, scale=.6, rotation=-8, opacity=1, z=2),
]
FONTS = '''@font-face{font-family:"CG";src:url("assets/fonts/cg300n.ttf");font-weight:300}
    @font-face{font-family:"CG";src:url("assets/fonts/cg500n.ttf");font-weight:500}
    @font-face{font-family:"CG";src:url("assets/fonts/cg300i.ttf");font-weight:300;font-style:italic}
    @font-face{font-family:"CG";src:url("assets/fonts/cg400i.ttf");font-weight:400;font-style:italic}'''

def sv(s):
    return f'x:{s["x"]},y:{s["y"]},scale:{s["scale"]},rotation:{s["rotation"]},opacity:{s["opacity"]}'

def desfile():
    tees = '\n'.join(
        f'    <div id="t{i+1}" class="tee"><img src="assets/{p[0]}.png" alt=""></div>' for i, p in enumerate(PECAS))
    nomes = '\n'.join(
        f'    <div id="n{i+1}" class="nm"><h2><span>{p[1]}</span></h2><p>{p[2]} · R$ 119,90</p></div>' for i, p in enumerate(PECAS))
    dots = ''.join(f'<i id="d{i+1}"></i>' for i in range(4))
    js = []
    for i in range(4):  # posição inicial
        s = SLOTS[i % 4]
        js.append(f'    tl.set("#t{i+1}",{{{sv(s)},zIndex:{s["z"]}}},0);')
    js.append(f'    tl.set("#n1",{{opacity:1}},0).set("#d1",{{opacity:1,scaleX:1.6}},0);')
    # leve flutuação contínua na peça da frente
    for k in range(1, 4):
        t = STEP * k
        for i in range(4):
            s = SLOTS[(i - k) % 4]
            js.append(f'    tl.to("#t{i+1}",{{{sv(s)},duration:{SWAP},ease:"power3.inOut"}},{t:.2f}).set("#t{i+1}",{{zIndex:{s["z"]}}},{t+SWAP*.45:.2f});')
        bg, ink = PECAS[k][3], PECAS[k][4]
        js.append(f'    tl.to("#root",{{backgroundColor:"{bg}",color:"{ink}",duration:.35,ease:"power1.inOut"}},{t+.25:.2f});')
        js.append(f'    tl.to("#n{k} h2 span",{{yPercent:-110,duration:.4,ease:"power3.in"}},{t:.2f}).to("#n{k} p",{{opacity:0,duration:.3}},{t:.2f}).set("#n{k}",{{opacity:0}},{t+.45:.2f});')
        js.append(f'    tl.set("#n{k+1}",{{opacity:1}},{t+.45:.2f}).fromTo("#n{k+1} h2 span",{{yPercent:110}},{{yPercent:0,duration:.6,ease:"power3.out"}},{t+.45:.2f}).fromTo("#n{k+1} p",{{opacity:0}},{{opacity:.75,duration:.5}},{t+.6:.2f});')
        js.append(f'    tl.to("#d{k}",{{opacity:.3,scaleX:1,duration:.4}},{t:.2f}).to("#d{k+1}",{{opacity:1,scaleX:1.6,duration:.4}},{t:.2f});')
    # respiração da peça da frente em cada pausa
    for k in range(4):
        t0 = STEP * k + (SWAP if k else 0)
        js.append(f'    tl.to("#t{k+1} img",{{y:-14,duration:{STEP-SWAP:.2f},ease:"sine.inOut",yoyo:true,repeat:1}},{t0:.2f});')
    js.append(f'    tl.fromTo("#hook span",{{yPercent:110}},{{yPercent:0,duration:.7,ease:"power3.out"}},0.05);')
    css = f'''{FONTS}
    #root{{background:{BONE};color:{INK};font-family:"CG",serif}}
    .tee{{position:absolute;left:{CX-TW/2}px;top:{CY-TW*0.56:.0f}px;width:{TW}px;height:{TW*1.12:.0f}px;transform-origin:50% 50%}}
    .tee img{{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 30px 40px rgba(0,0,0,.28))}}
    #ey{{position:absolute;left:0;right:0;top:300px;text-align:center;font:700 28px/1 Lato,sans-serif;letter-spacing:.42em;text-transform:uppercase;opacity:.6}}
    #hook{{position:absolute;left:0;right:0;top:342px;text-align:center;font-weight:300;font-size:92px;line-height:1.1;overflow:hidden}}
    #hook span{{display:block;font-style:italic}}
    .nm{{position:absolute;left:0;right:0;top:1142px;text-align:center;opacity:0}}
    .nm h2{{margin:0;font-weight:500;font-size:64px;line-height:1.05;overflow:hidden}}
    .nm h2 span{{display:block}}
    .nm p{{margin:10px 0 0;font:400 28px/1.3 Lato,sans-serif;letter-spacing:.04em;opacity:.75}}
    #dots{{position:absolute;left:0;right:0;top:1290px;display:flex;justify-content:center;gap:14px}}
    #dots i{{display:block;width:34px;height:3px;background:currentColor;opacity:.3;transform-origin:50% 50%}}'''
    body = f'''    <p id="ey" class="clip" data-start="0" data-duration="{D1}">RUAH · Drop 001</p>
    <h1 id="hook" class="clip" data-start="0" data-duration="{D1}"><span>Escolha a sua.</span></h1>
{tees}
{nomes}
    <div id="dots" class="clip" data-start="0" data-duration="{D1}">{dots}</div>'''
    return tpl('desfile', css, body, '\n'.join(js))

def fecha():
    css = f'''{FONTS}
    #root{{background:{INK};color:{BONE};font-family:"CG",serif}}
    #sb{{position:absolute;left:{CX-90}px;top:620px;width:180px;height:180px}}
    #sb img{{width:100%;height:100%;object-fit:contain}}
    #fe-t{{position:absolute;left:0;right:0;top:860px;text-align:center;font-weight:300;font-style:italic;font-size:84px;line-height:1.05;overflow:hidden}}
    #fe-t span{{display:block}}
    #fe-u{{position:absolute;left:0;right:0;top:1060px;text-align:center;font:700 30px/1 Lato,sans-serif;letter-spacing:.32em;text-transform:uppercase}}
    #fe-l{{position:absolute;left:0;right:0;top:1116px;text-align:center;font:400 28px/1 Lato,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.55}}'''
    body = f'''    <div id="sb" class="clip" data-start="0" data-duration="{D2}"><img id="sbi" src="assets/simbolo.svg" alt=""></div>
    <h2 id="fe-t" class="clip" data-start="0" data-duration="{D2}"><span>We carry the spirit.</span></h2>
    <p id="fe-u" class="clip" data-start="0" data-duration="{D2}">useruah.com</p>
    <p id="fe-l" class="clip" data-start="0" data-duration="{D2}">Link na bio</p>'''
    js = '''    tl.fromTo("#sbi",{opacity:0,scale:.85},{opacity:1,scale:1,duration:.8,ease:"power3.out"},0.05)
      .fromTo("#fe-t span",{yPercent:110},{yPercent:0,duration:.8,ease:"power3.out"},0.35)
      .fromTo("#fe-u",{opacity:0},{opacity:1,duration:.5},0.6)
      .fromTo("#fe-l",{opacity:0},{opacity:.55,duration:.5},0.75);'''
    return tpl('fecha', css, body, js)

def tpl(cid, css, body, js):
    return f'''<template>
  <style>
    #root{{position:absolute;inset:0;overflow:hidden}}
    {css}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}" data-layout-allow-overflow data-layout-allow-overlap>
{body}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{js}
    window.__timelines["{cid}"] = tl;
  </script>
</template>
'''

def index():
    wh = ''.join(f'\n      <audio id="wh{k}" class="clip" src="assets/whoosh.mp3" data-start="{STEP*k-.15:.2f}" data-duration="1.2" data-track-index="{3+k%2}" data-volume="0.35"></audio>' for k in range(1, 4))
    return f'''<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: {W}px; height: {H}px; overflow: hidden; background: {INK}; }}
      #root {{ position: relative; width: 100%; height: 100%; background: {INK}; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">
      <div id="desfile" data-composition-id="desfile" data-composition-src="compositions/desfile.html" data-start="0" data-duration="{D1}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <div id="fecha" data-composition-id="fecha" data-composition-src="compositions/fecha.html" data-start="{D1}" data-duration="{D2}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <audio id="trilha" class="clip" src="assets/trilha.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-volume="0.9"></audio>{wh}
      <audio id="wh4" class="clip" src="assets/whoosh.mp3" data-start="{D1-.2:.2f}" data-duration="1.2" data-track-index="3" data-volume="0.35"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
'''

files = {'index.html': index(), 'compositions/desfile.html': desfile(), 'compositions/fecha.html': fecha()}
for k, v in files.items():
    open(HERE + k, 'w').write(v)
print('ok', TOTAL)
