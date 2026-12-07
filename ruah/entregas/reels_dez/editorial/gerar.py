import os, sys
import os
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
FONTS = '''@font-face{font-family:"CG";src:url("assets/fonts/cg300n.ttf");font-weight:300;font-style:normal}
    @font-face{font-family:"CG";src:url("assets/fonts/cg500n.ttf");font-weight:500;font-style:normal}
    @font-face{font-family:"CG";src:url("assets/fonts/cg300i.ttf");font-weight:300;font-style:italic}
    @font-face{font-family:"CG";src:url("assets/fonts/cg400i.ttf");font-weight:400;font-style:italic}'''
INK = '#0E0E0E'; BONE = '#EEEAE1'; CREAM = '#F2ECE4'
PECAS = [
  dict(id='p1', n='01', nome='Ruach.', sub='Camiseta oversized preta', dark=True),
  dict(id='p2', n='02', nome='We Carry The Spirit.', sub='Camiseta oversized off-white', dark=False),
  dict(id='p3', n='03', nome='O Invisível Move.', sub='Camiseta oversized preta', dark=True),
  dict(id='p4', n='04', nome='What Do You Carry?', sub='Camiseta oversized', dark=False),
]
SPEC = 'Oversized · 100% algodão · Feita no Brasil'
ABRE, CENA, FECHA = 2.4, 3.2, 2.6
TOTAL = round(ABRE + 4 * CENA + FECHA, 2)

def scene(cid, w, h, css, body, js, dur):
    return f'''<template>
  <style>
    {FONTS}
    #root{{position:absolute;inset:0;overflow:hidden;font-family:"CG",serif}}
    .ph{{position:absolute;overflow:hidden}}
    .ph img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
    .ey{{font:700 28px/1 Lato,sans-serif;letter-spacing:.42em;text-transform:uppercase}}
    .mask{{overflow:hidden;display:block}}
    .mask>span{{display:block}}
    {css}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{w}" data-height="{h}" data-layout-allow-overflow data-layout-allow-overlap>
{body}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{js}
    window.__timelines["{cid}"] = tl;
  </script>
</template>
'''

def clip(tag, id_, dur, inner='', cls='', attrs=''):
    return f'    <{tag} id="{id_}" class="clip {cls}" data-start="0" data-duration="{dur}" {attrs}>{inner}</{tag}>'

# ---------- DESKTOP ----------
def abre(w, h, mob):
    d = ABRE
    fs = 150 if not mob else 132
    css = f'''#root{{background:{INK};color:{CREAM}}}
    #ab-t{{position:absolute;left:0;right:0;top:{h/2-fs*1.1:.0f}px;text-align:center;font-weight:300;font-size:{fs}px;line-height:1.05}}
    #ab-t em{{font-style:italic;font-weight:400}}
    #ab-e{{position:absolute;left:0;right:0;top:{h/2+fs*1.35:.0f}px;text-align:center;opacity:.6}}'''
    body = '\n'.join([
      clip('h2', 'ab-t', d, '<span class="mask"><span id="ab-l1">Vestir é</span></span><span class="mask"><span id="ab-l2"><em>declarar.</em></span></span>'),
      clip('p', 'ab-e', d, 'RUAH · Drop 001', 'ey'),
    ])
    js = f'''    tl.fromTo("#ab-l2",{{yPercent:105}},{{yPercent:0,duration:.9,ease:"power3.out"}},.35)
      .fromTo("#ab-e",{{opacity:0}},{{opacity:.6,duration:.6,ease:"power2.out"}},.8)
      .to(["#ab-l1","#ab-l2"],{{yPercent:-105,duration:.45,ease:"power3.in",stagger:.05}},{d-.55:.2f})
      .to("#ab-e",{{opacity:0,duration:.3}},{d-.45:.2f});'''
    return scene('abre', w, h, css, body, js, d)

def fecha(w, h, mob):
    d = FECHA
    css = f'''#root{{background:{INK};color:{CREAM}}}
    #fe-s{{position:absolute;left:50%;top:{h/2-150:.0f}px;width:90px;margin-left:-45px}}
    #fe-t{{position:absolute;left:0;right:0;top:{h/2-10:.0f}px;text-align:center;font-weight:300;font-size:{96 if not mob else 92}px;line-height:1.05}}
    #fe-t em{{font-style:italic;font-weight:400}}'''
    body = '\n'.join([
      clip('img', 'fe-s', d, '', '', 'src="assets/simbolo.svg" alt=""').replace('></img>', '>'),
      clip('h2', 'fe-t', d, '<span class="mask"><span id="fe-l">We carry <em>the spirit.</em></span></span>'),
    ])
    js = f'''    tl.fromTo("#fe-s",{{opacity:0,y:16}},{{opacity:1,y:0,duration:.8,ease:"power2.out"}},.1)
      .fromTo("#fe-l",{{yPercent:105}},{{yPercent:0,duration:.9,ease:"power3.out"}},.3)
      .to(["#fe-s","#fe-t"],{{opacity:0,duration:.5,ease:"power2.in"}},{d-.6:.2f});'''
    return scene('fecha', w, h, css, body, js, d)

def peca_split(p, w, h, flip):
    """Fundo bone para peca preta (ou preto para clara); costas em 4:5 de um lado, nome do outro."""
    d = CENA; cid = p['id']
    field = BONE if p['dark'] else INK; ink = INK if p['dark'] else CREAM
    pw = int(h * .8)
    px = w - pw if flip else 0
    tx = 120 if flip else pw + 130
    tw = w - pw - 250
    dw = 380  # detalhe pequeno
    dx = (pw + 130) if flip is False else 120
    css = f'''#root{{background:{field};color:{ink}}}
    #{cid}-a{{left:{px}px;top:0;width:{pw}px;height:{h}px}}
    #{cid}-tx{{position:absolute;left:{tx}px;top:{h*.25:.0f}px;width:{tw}px}}
    #{cid}-n{{margin:28px 0 0;font-weight:500;font-size:132px;line-height:.98;letter-spacing:-.01em}}
    #{cid}-s{{margin:30px 0 0;font-style:italic;font-weight:400;font-size:46px;line-height:1.2;opacity:.85}}
    #{cid}-r{{width:120px;height:2px;background:currentColor;opacity:.35;margin:54px 0 30px}}
    #{cid}-sp{{opacity:.7;letter-spacing:.3em;white-space:nowrap;font-size:20px}}'''
    body = '\n'.join([
      clip('div', f'{cid}-a', d, f'<img id="{cid}-ai" src="assets/{p["n"]}_2_costas.jpg" alt="">', 'ph'),
      clip('div', f'{cid}-tx', d,
        f'<p class="ey mask"><span id="{cid}-e">Drop 001 · {p["n"]} / 04</span></p>'
        f'<h2 id="{cid}-n" class="mask"><span id="{cid}-nl">{p["nome"]}</span></h2>'
        f'<p id="{cid}-s" class="mask"><span id="{cid}-sl">{p["sub"]}</span></p>'
        f'<i id="{cid}-r" style="display:block"></i><p id="{cid}-sp" class="ey">{SPEC}</p>'),
    ])
    side = 'inset(0% 0% 0% 100%)' if flip else 'inset(0% 100% 0% 0%)'
    js = f'''    tl.fromTo("#{cid}-a",{{clipPath:"{side}"}},{{clipPath:"inset(0% 0% 0% 0%)",duration:.9,ease:"expo.out"}},0)
      .fromTo("#{cid}-ai",{{scale:1.12}},{{scale:1.0,duration:{d:.2f},ease:"none"}},0)
      .fromTo("#{cid}-e",{{yPercent:110}},{{yPercent:0,duration:.7,ease:"power3.out"}},.25)
      .fromTo("#{cid}-nl",{{yPercent:105}},{{yPercent:0,duration:.85,ease:"power3.out"}},.35)
      .fromTo("#{cid}-sl",{{yPercent:110}},{{yPercent:0,duration:.75,ease:"power3.out"}},.5)
      .fromTo("#{cid}-r",{{scaleX:0,transformOrigin:"0 50%"}},{{scaleX:1,duration:.8,ease:"power3.out"}},.6)
      .fromTo("#{cid}-sp",{{opacity:0}},{{opacity:.7,duration:.6}},.75);'''
    return scene(cid, w, h, css, body, js, d)

def peca_tri(p, w, h):
    """Triptico em tela cheia: frente | costas | detalhe."""
    d = CENA; cid = p['id']
    pw = w // 3
    css = f'''#root{{background:{INK};color:{CREAM}}}
    #{cid}-1{{left:0;top:0;width:{pw}px;height:{h}px}}
    #{cid}-2{{left:{pw}px;top:0;width:{pw}px;height:{h}px}}
    #{cid}-3{{left:{pw*2}px;top:0;width:{w-pw*2}px;height:{h}px}}
    #{cid}-g{{position:absolute;left:0;top:{h*.6:.0f}px;width:{pw}px;height:{h*.4:.0f}px;background:linear-gradient(180deg,rgba(14,14,14,0),rgba(14,14,14,.72))}}
    #{cid}-c{{position:absolute;left:56px;bottom:56px;width:{pw-100}px;color:{CREAM}}}
    #{cid}-n{{margin:18px 0 0;font-weight:500;font-size:60px;line-height:1}}'''
    imgs = [f'{p["n"]}_1_frente.jpg', f'{p["n"]}_2_costas.jpg', f'{p["n"]}_5_detalhe.jpg']
    body = '\n'.join([clip('div', f'{cid}-{i+1}', d, f'<img id="{cid}-i{i+1}" src="assets/{im}" alt="">', 'ph') for i, im in enumerate(imgs)] + [
      clip('div', f'{cid}-g', d),
      clip('div', f'{cid}-c', d, f'<p class="ey mask"><span id="{cid}-e">{p["n"]} / 04</span></p><h2 id="{cid}-n" class="mask"><span id="{cid}-nl">{p["nome"]}</span></h2>'),
    ])
    js = f'''    tl.fromTo(["#{cid}-1","#{cid}-2","#{cid}-3"],{{clipPath:"inset(100% 0% 0% 0%)"}},{{clipPath:"inset(0% 0% 0% 0%)",duration:.85,ease:"expo.out",stagger:.12}},0)
      .fromTo(["#{cid}-i1","#{cid}-i2","#{cid}-i3"],{{scale:1.14}},{{scale:1.0,duration:{d:.2f},ease:"none"}},0)
      .fromTo("#{cid}-g",{{opacity:0}},{{opacity:1,duration:.6}},.4)
      .fromTo("#{cid}-e",{{yPercent:110}},{{yPercent:0,duration:.6,ease:"power3.out"}},.55)
      .fromTo("#{cid}-nl",{{yPercent:105}},{{yPercent:0,duration:.8,ease:"power3.out"}},.65);'''
    return scene(cid, w, h, css, body, js, d)

def peca_mob(p, w, h):
    """Vertical: cartao com o nome (fundo oposto a peca) -> frente -> costas -> detalhe, fotos limpas."""
    d = CENA; cid = p['id']
    t0, t1, t2 = 1.0, 1.75, 2.5
    field = BONE if p['dark'] else INK; ink = INK if p['dark'] else CREAM
    css = f'''#root{{background:{INK};color:{CREAM}}}
    .ph{{left:0;top:0;width:{w}px;height:{h}px}}
    #{cid}-k{{position:absolute;inset:0;background:{field};color:{ink}}}
    #{cid}-c{{position:absolute;left:80px;right:80px;top:{h/2-150:.0f}px;text-align:center}}
    #{cid}-n{{margin:22px 0 0;font-weight:500;font-size:92px;line-height:1.02}}
    #{cid}-s{{margin:18px 0 0;font-style:italic;font-weight:400;font-size:42px;opacity:.8}}'''
    body = '\n'.join([
      f'    <div id="{cid}-k" class="clip" data-start="0" data-duration="{t0}"><div id="{cid}-c"><p class="ey mask"><span id="{cid}-e">{p["n"]} / 04</span></p><h2 id="{cid}-n" class="mask"><span id="{cid}-nl">{p["nome"]}</span></h2><p id="{cid}-s" class="mask"><span id="{cid}-sl">{p["sub"]}</span></p></div></div>',
      f'    <div id="{cid}-1" class="clip ph" data-start="{t0}" data-duration="{t1-t0:.2f}"><img id="{cid}-i1" src="assets/{p["n"]}_1_frente.jpg" alt=""></div>',
      f'    <div id="{cid}-2" class="clip ph" data-start="{t1}" data-duration="{t2-t1:.2f}"><img id="{cid}-i2" src="assets/{p["n"]}_2_costas.jpg" alt=""></div>',
      f'    <div id="{cid}-3" class="clip ph" data-start="{t2}" data-duration="{d-t2:.2f}"><img id="{cid}-i3" src="assets/{p["n"]}_5_detalhe.jpg" alt=""></div>',
    ])
    js = f'''    tl.fromTo("#{cid}-e",{{yPercent:110}},{{yPercent:0,duration:.45,ease:"power3.out"}},.05)
      .fromTo("#{cid}-nl",{{yPercent:105}},{{yPercent:0,duration:.55,ease:"power3.out"}},.1)
      .fromTo("#{cid}-sl",{{yPercent:110}},{{yPercent:0,duration:.5,ease:"power3.out"}},.2)
      .fromTo("#{cid}-1",{{clipPath:"inset(100% 0% 0% 0%)"}},{{clipPath:"inset(0% 0% 0% 0%)",duration:.5,ease:"expo.out"}},{t0})
      .fromTo("#{cid}-i1",{{scale:1.12}},{{scale:1.03,duration:{t1-t0:.2f},ease:"none"}},{t0})
      .fromTo("#{cid}-i2",{{scale:1.08}},{{scale:1.0,duration:{t2-t1:.2f},ease:"none"}},{t1})
      .fromTo("#{cid}-i3",{{scale:1.0}},{{scale:1.1,duration:{d-t2:.2f},ease:"none"}},{t2});'''
    return scene(cid, w, h, css, body, js, d)

def index(w, h):
    hosts = []; t = 0
    for cid, dur in [('abre', ABRE)] + [(p['id'], CENA) for p in PECAS] + [('fecha', FECHA)]:
        hosts.append(f'      <div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" data-start="{t:.2f}" data-duration="{dur}" data-track-index="1" data-track-kind="graphics" data-width="{w}" data-height="{h}"></div>')
        t = round(t + dur, 2)
    return f'''<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={w}, height={h}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: {w}px; height: {h}px; overflow: hidden; background: {INK}; }}
      #root {{ position: relative; width: 100%; height: 100%; background: {INK}; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="{w}" data-height="{h}">
{chr(10).join(hosts)}
      <audio id="trilha" class="clip" src="assets/trilha.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-volume="0.9"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
'''

for proj, w, h, mob in [('editorial', 1080, 1920, True)]:
    root = BASE + proj + '/'
    files = {'index.html': index(w, h), 'compositions/abre.html': abre(w, h, mob), 'compositions/fecha.html': fecha(w, h, mob)}
    for i, p in enumerate(PECAS):
        if mob:
            files[f'compositions/{p["id"]}.html'] = peca_mob(p, w, h)
        elif p['dark']:
            files[f'compositions/{p["id"]}.html'] = peca_split(p, w, h, flip=(i == 2))
        else:
            files[f'compositions/{p["id"]}.html'] = peca_tri(p, w, h)
    for k, v in files.items():
        open(root + k, 'w').write(v)
print('ok', TOTAL)
