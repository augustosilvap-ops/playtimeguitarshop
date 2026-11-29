"""RUAH · catálogo de atacado (PDF A4). Monta as páginas das peças em catalogo_atacado.html e gera o PDF + prévias.
Uso: python3 gerar_catalogo.py   →  ruah/entregas/atacado/RUAH_catalogo_atacado.pdf"""
import os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(HERE, '../../..'))
OUT = os.path.join(RAIZ, 'ruah/entregas/atacado'); MOT = os.path.join(RAIZ, 'augusto/src/motion')
# regra da marca: peça preta em fundo bone (lt), peça clara em fundo preto (dk)
P = [('01_RUACH', 'RUACH', 'Preta', 'lt', 'Ruach é Espírito, sopro e vento. A peça que dá nome à marca: o sopro atravessando as costas, o hebraico no centro.'),
     ('02_WE_CARRY_THE_SPIRIT', 'We Carry the Spirit', 'Off-white', 'dk', 'A assinatura da marca nas costas. Clara, limpa e fácil de combinar.'),
     ('03_INVISIVEL_MOVE', 'Invisível Move', 'Preta', 'lt', 'O que não se vê é o que move. Tipografia forte e nuvens em contraste com o preto.'),
     ('04_WHAT_DO_YOU_CARRY', 'What Do You Carry?', 'Branca', 'dk', 'Uma pergunta nas costas que puxa conversa: "It\'s not what we wear. It\'s what we carry."')]
def pagina(i, d, n, c, bg, t):
    f = f'../../fotos_produtos/{d}/{d[:2]}'
    return f'''<section class="pg {bg} prod"><img class="big" src="{f}_2_modelo_costas.jpg">
 <div class="col"><div class="lab">Peça {i:02d} / 04</div><div class="h" style="margin-top:4mm;font-size:24pt">{n}</div>
  <div class="it" style="font-size:12.5pt;margin-top:4mm">{t}</div><div class="ln"></div>
  <div class="lab">Cor</div><div class="p" style="margin-top:1mm">{c}</div>
  <div class="lab" style="margin-top:5mm">Tamanhos</div><div class="sz"><span>P</span><span>M</span><span>G</span><span>GG</span></div>
  <ul><li>Oversized · 100% algodão · feita no Brasil</li><li>Estampa em DTF nas costas e RUAH com o sopro no peito</li><li>Gola canelada · etiqueta estampada</li><li>Versículo por dentro · tag "We carry the spirit"</li></ul>
  <div class="th"><img src="{f}_1_modelo_frente.jpg"><img src="{f}_5_detalhe.jpg"></div>
  <div class="tag">Revenda sugerida R$ 149,90</div></div>
 <div class="foot" style="left:128mm"><span>RUAH · Coleção 001</span><span>{i + 2:02d}</span></div></section>
'''
html = open(os.path.join(HERE, 'catalogo_atacado.html')).read().replace('__PRODUTOS__', ''.join(pagina(i, *p) for i, p in enumerate(P, 1)))
tmp = os.path.join(HERE, '_cat.html'); open(tmp, 'w').write(html); os.makedirs(OUT, exist_ok=True)
try: subprocess.run(['node', os.path.join(HERE, 'pdf.cjs'), tmp, f'{OUT}/RUAH_catalogo_atacado.pdf', f'{OUT}/previa_pagina_%d.png'], check=True, cwd=MOT)
finally: os.remove(tmp)
print('ok', OUT)
