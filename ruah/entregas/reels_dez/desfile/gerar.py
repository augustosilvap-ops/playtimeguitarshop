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
DC = 5.6              # chamada para ação (Natal na contramão)
D2 = 2.6              # fecho
D0 = 6.6              # abertura em motion (Black Friday x Natal)
TOTAL = round(D0 + D1 + DC + D2, 2)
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
    body = f'''    <p id="ey" class="clip" data-start="0" data-duration="{D1}">Natal na contramão</p>
    <h1 id="hook" class="clip" data-start="0" data-duration="{D1}"><span>Escolha a sua.</span></h1>
{tees}
{nomes}
    <div id="dots" class="clip" data-start="0" data-duration="{D1}">{dots}</div>'''
    return tpl('desfile', css, body, '\n'.join(js))

def cta():
    css = f'''{FONTS}
    @font-face{{font-family:"CZ";src:url("assets/fonts/cinzel900.ttf");font-weight:900}}
    #root{{background:{INK};color:{BONE};font-family:"CG",serif}}
    #bg{{position:absolute;left:{CX-520}px;top:420px;width:1040px;height:1040px;opacity:.06}}
    #bg img{{width:100%;height:100%;object-fit:contain}}
    #ey{{position:absolute;left:0;right:0;top:330px;text-align:center;font:700 28px/1 Lato,sans-serif;letter-spacing:.42em;text-transform:uppercase;opacity:.6}}
    .big{{position:absolute;left:0;right:0;text-align:center;font:900 132px/1 "CZ",serif;letter-spacing:.02em;white-space:nowrap}}
    #l1{{top:440px;font-size:124px}}
    #l2{{top:584px;font-size:80px}}
    #rule{{position:absolute;left:{CX-160}px;top:712px;width:320px;height:2px;background:{BONE};opacity:.5}}
    #de{{position:absolute;left:0;right:0;top:760px;text-align:center;font:400 48px/1 Lato,sans-serif;opacity:.55}}
    #de i{{position:absolute;left:{CX-112}px;top:24px;width:224px;height:3px;background:{BONE}}}
    #por{{position:absolute;left:0;right:0;top:820px;text-align:center;font-weight:500;font-size:190px;line-height:1.05;overflow:hidden}}
    #por span{{display:block}}
    #tl{{position:absolute;left:0;right:0;top:1030px;text-align:center;font-style:italic;font-weight:400;font-size:46px;opacity:.85}}
    #btn{{position:absolute;left:{CX-300}px;top:1112px;width:600px;height:104px;border:2px solid {BONE};overflow:hidden}}
    #fill{{position:absolute;inset:0;background:{BONE};transform-origin:0 50%}}
    #bt{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:22px;font:700 32px/1 Lato,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:{INK}}}
    #arw{{display:inline-block;font-size:40px;letter-spacing:0}}
    #url{{position:absolute;left:0;right:0;top:1240px;text-align:center;font:400 28px/1 Lato,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.6}}'''
    d = DC
    c = lambda tag, id_, inner='', extra='': f'    <{tag} id="{id_}" class="clip" data-start="0" data-duration="{d}"{extra}>{inner}</{tag}>'
    body = '\n'.join([
      c('div', 'bg', '<img id="bgi" src="assets/simbolo.svg" alt="">'),
      c('p', 'ey', 'Coleção 001'),
      c('h2', 'l1', '<span id="l1s" style="display:inline-block">NATAL</span>', ' class="clip big"').replace('class="clip" data-start="0" data-duration="%s" class="clip big"' % d, 'class="clip big" data-start="0" data-duration="%s"' % d),
      c('h2', 'l2', '<span id="l2s" style="display:inline-block">NA CONTRAMÃO.</span>', ' class="clip big"').replace('class="clip" data-start="0" data-duration="%s" class="clip big"' % d, 'class="clip big" data-start="0" data-duration="%s"' % d),
      c('i', 'rule'),
      c('p', 'de', 'R$ 149,90<i id="strike"></i>'),
      c('p', 'por', '<span id="pors">R$ 119,90</span>'),
      c('p', 'tl', 'por tempo limitado'),
      c('div', 'btn', '<i id="fill"></i><span id="bt">Garanta a sua <b id="arw">→</b></span>'),
      c('p', 'url', 'useruah.com · link na bio'),
    ])
    js = '''    tl.fromTo("#bgi",{rotation:-8,scale:.92},{rotation:6,scale:1.04,duration:%(d)s,ease:"none"},0)
      .fromTo("#ey",{opacity:0},{opacity:.6,duration:.4},0)
      .fromTo("#l1s",{x:-700,opacity:0},{x:0,opacity:1,duration:.7,ease:"expo.out"},.05)
      .fromTo("#l2s",{x:700,opacity:0},{x:0,opacity:1,duration:.7,ease:"expo.out"},.2)
      .fromTo("#rule",{scaleX:0},{scaleX:1,duration:.6,ease:"power3.out"},.6)
      .fromTo("#de",{opacity:0,y:12},{opacity:.55,y:0,duration:.45,ease:"power2.out"},1.0)
      .fromTo("#strike",{scaleX:0,transformOrigin:"0 50%%"},{scaleX:1,duration:.35,ease:"power2.in"},1.45)
      .fromTo("#pors",{yPercent:110},{yPercent:0,duration:.7,ease:"power4.out"},1.75)
      .fromTo("#por",{scale:1.08},{scale:1,duration:1.2,ease:"power2.out"},1.75)
      .fromTo("#tl",{opacity:0},{opacity:.85,duration:.5},2.35)
      .fromTo("#btn",{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:"power3.out"},2.7)
      .fromTo("#fill",{scaleX:0},{scaleX:1,duration:.6,ease:"power3.inOut"},2.95)
      .fromTo("#url",{opacity:0},{opacity:.6,duration:.5},3.2)
      .to("#arw",{x:12,duration:.35,ease:"power1.inOut",yoyo:true,repeat:5},3.5)
      .to("#btn",{scale:1.04,duration:.35,ease:"power1.inOut",yoyo:true,repeat:1},3.6);''' % {'d': d}
    return tpl('cta', css, body, js)

def abre():
    d = D0
    css = f"""{FONTS}
    @font-face{{font-family:"CZ";src:url("assets/fonts/cinzel900.ttf");font-weight:900}}
    #root{{background:{INK};color:{BONE};font-family:"CZ",serif}}
    .ln{{position:absolute;left:-200px;right:-200px;text-align:center;white-space:nowrap;font:900 150px/1 "CZ",serif}}
    .ln>span{{display:inline-block}}
    #a1{{top:700px;font-size:190px}} #a2{{top:900px;font-size:128px}}
    #b1{{top:690px;font-size:210px}} #b2{{top:910px;font-size:166px}}
    #st{{position:absolute;left:110px;top:1000px;width:860px;height:12px;background:{BONE};transform-origin:0 50%}}
    #c1{{top:720px;font-size:96px}} #c2{{top:830px;font-size:124px}} #c3{{top:990px;font-size:86px;opacity:.7}}
    #e1{{top:700px;font-size:220px}}
    #e2,#e3{{font:italic 400 60px/1.2 "CG",serif;opacity:.85}}
    #e2{{top:960px}} #e3{{top:1034px}}"""
    c = lambda id_, inner, a, b, extra='': f'    <p id="{id_}" class="clip ln" data-start="{a}" data-duration="{b-a:.2f}"{extra}><span id="{id_}s">{inner}</span></p>'
    body = '\n'.join([
      c('a1', 'VOCÊ', 0, 1.35),
      c('a2', 'ESPERAVA', 0, 1.35),
      c('b1', 'BLACK', 1.35, 2.7),
      c('b2', 'FRIDAY?', 1.35, 2.7),
      '    <i id="st" class="clip" data-start="1.35" data-duration="1.35" data-layout-allow-occlusion></i>',
      c('c1', 'NA', 2.7, 4.1),
      c('c2', 'CONTRAMÃO', 2.7, 4.1),
      c('c3', 'ATÉ NISSO.', 2.7, 4.1),
      c('e1', 'NATAL.', 4.1, d),
      c('e2', 'para celebrar o nascimento', 4.1, d),
      c('e3', 'do Salvador.', 4.1, d),
    ])
    X = 1400
    js = f"""    tl.fromTo("#a1s",{{x:-120}},{{x:0,duration:.5,ease:"expo.out"}},0)
      .fromTo("#a2s",{{x:{X}}},{{x:0,duration:.55,ease:"expo.out"}},.12)
      .to("#a1s",{{x:{-X},duration:.38,ease:"power3.in"}},1.0)
      .to("#a2s",{{x:{X},duration:.38,ease:"power3.in"}},1.0)
      .fromTo("#b1s",{{x:{X}}},{{x:0,duration:.5,ease:"expo.out"}},1.35)
      .fromTo("#b2s",{{x:{-X}}},{{x:0,duration:.5,ease:"expo.out"}},1.43)
      .fromTo("#st",{{scaleX:0}},{{scaleX:1,duration:.25,ease:"power3.in"}},1.95)
      .to(["#b1s","#b2s"],{{opacity:.3,duration:.15}},2.1)
      .to(["#b1s","#b2s"],{{x:{-X},duration:.38,ease:"power3.in",stagger:.05}},2.32)
      .to("#st",{{x:{-X},duration:.38,ease:"power3.in"}},2.32)
      .fromTo("#c1s",{{x:{-X}}},{{x:0,duration:.5,ease:"expo.out"}},2.7)
      .fromTo("#c2s",{{x:{-X}}},{{x:0,duration:.55,ease:"expo.out"}},2.78)
      .fromTo("#c3s",{{x:{-X},opacity:0}},{{x:0,opacity:.7,duration:.55,ease:"expo.out"}},2.9)
      .to(["#c1s","#c2s","#c3s"],{{x:{X},duration:.38,ease:"power3.in",stagger:.04}},3.72)
      .fromTo("#e1s",{{scale:1.6,opacity:0}},{{scale:1,opacity:1,duration:.6,ease:"power4.out"}},4.1)
      .fromTo("#e2s",{{y:40,opacity:0}},{{y:0,opacity:1,duration:.5,ease:"power3.out"}},4.45)
      .fromTo("#e3s",{{y:40,opacity:0}},{{y:0,opacity:1,duration:.5,ease:"power3.out"}},4.57)
      .to(["#e1s","#e2s","#e3s"],{{y:-60,opacity:0,duration:.3,ease:"power3.in"}},6.28);"""
    return tpl('abre', css, body, js)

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
    wh = ''.join(f'\n      <audio id="wh{k}" class="clip" src="assets/whoosh.mp3" data-start="{D0+STEP*k-.15:.2f}" data-duration="1.2" data-track-index="{3+k%2}" data-volume="0.35"></audio>' for k in range(1, 4))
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
      <div id="abre" data-composition-id="abre" data-composition-src="compositions/abre.html" data-start="0" data-duration="{D0}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <audio id="sp0" class="clip" src="assets/whoosh.mp3" data-start="0" data-duration="1.2" data-track-index="5" data-volume="0.3"></audio>
      <audio id="sp1" class="clip" src="assets/whoosh.mp3" data-start="1.3" data-duration="1.2" data-track-index="6" data-volume="0.3"></audio>
      <audio id="sp3" class="clip" src="assets/whoosh.mp3" data-start="2.65" data-duration="1.2" data-track-index="5" data-volume="0.3"></audio>
      <audio id="sp2" class="clip" src="assets/impacto.mp3" data-start="4.05" data-duration="2" data-track-index="6" data-volume="0.45"></audio>
      <div id="desfile" data-composition-id="desfile" data-composition-src="compositions/desfile.html" data-start="{D0}" data-duration="{D1}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <div id="cta" data-composition-id="cta" data-composition-src="compositions/cta.html" data-start="{D0+D1:.2f}" data-duration="{DC}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <div id="fecha" data-composition-id="fecha" data-composition-src="compositions/fecha.html" data-start="{D0+D1+DC:.2f}" data-duration="{D2}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>
      <audio id="trilha" class="clip" src="assets/trilha.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-volume="0.9"></audio>{wh}
      <audio id="wh4" class="clip" src="assets/whoosh.mp3" data-start="{D0+D1-.2:.2f}" data-duration="1.2" data-track-index="3" data-volume="0.35"></audio>
      <audio id="imp" class="clip" src="assets/impacto.mp3" data-start="{D0+D1+1.7:.2f}" data-duration="2" data-track-index="4" data-volume="0.5"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
'''

files = {'index.html': index(), 'compositions/desfile.html': desfile(), 'compositions/fecha.html': fecha(), 'compositions/cta.html': cta(), 'compositions/abre.html': abre()}
for k, v in files.items():
    open(HERE + k, 'w').write(v)
print('ok', TOTAL)
