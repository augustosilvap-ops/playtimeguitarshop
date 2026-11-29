"""RUAH · catálogo para lojistas (PDF A4) — v2 "grife" (29/11): lookbook com foto em página inteira, muito respiro,
Cormorant + Cinzel, linhas finas, preço de atacado em cada peça, condições e política para lojistas (preço mínimo etc.).
Regra da marca: peça preta em página bone, peça clara em página preta. Estampas usadas como estão (fotos oficiais).
Uso: python3 gerar_catalogo.py → ruah/entregas/atacado/RUAH_catalogo_atacado.pdf + previa_pagina_NN.png"""
import os, subprocess, glob
HERE = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(HERE, '../../..'))
OUT = os.path.join(RAIZ, 'ruah/entregas/atacado'); MOT = os.path.join(RAIZ, 'augusto/src/motion')
FX = '../../fotos_produtos'
FAIXAS = [('10 a 29 peças', '84,90', '65,00'), ('30 a 59 peças', '79,90', '70,00'), ('60 peças ou mais', '74,90', '75,00')]
REVENDA = '149,90'
P = [('01_RUACH', 'Ruach', 'Preta', 'lt', 'Espírito, sopro e vento. A peça que dá nome à marca: o sopro atravessando as costas e o hebraico ao centro.'),
     ('02_WE_CARRY_THE_SPIRIT', 'We Carry the Spirit', 'Off-white', 'dk', 'A assinatura da casa, escrita nas costas. Clara, limpa, para todos os dias.'),
     ('03_INVISIVEL_MOVE', 'Invisível Move', 'Preta', 'lt', 'O que não se vê é o que move. Tipografia monumental e nuvens em contraste com o preto.'),
     ('04_WHAT_DO_YOU_CARRY', 'What Do You Carry?', 'Branca', 'dk', 'Uma pergunta que puxa conversa. It’s not what we wear. It’s what we carry.')]
CSS = r"""
@font-face{font-family:Cz;font-weight:700;src:url('../../fontes/cinzel700.ttf')}@font-face{font-family:Cz;font-weight:900;src:url('../../fontes/cinzel900.ttf')}
@font-face{font-family:CG;font-weight:300;src:url('../../fontes/cg300n.ttf')}@font-face{font-family:CG;font-weight:500;src:url('../../fontes/cg500n.ttf')}
@font-face{font-family:CG;font-style:italic;font-weight:300;src:url('../../fontes/cg300i.ttf')}@font-face{font-family:CG;font-style:italic;font-weight:400;src:url('../../fontes/cg400i.ttf')}
@font-face{font-family:CM;font-weight:700;src:url('../../fontes/corm700.ttf')}
@page{size:210mm 297mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}
body{font-variant-numeric:lining-nums;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;font-family:CG;font-weight:500}
.dk{background:#0A0A0A;color:#EEEAE1}.lt{background:#F3EFE8;color:#15120F}
.cap{font:700 6.8pt Cz;letter-spacing:.42em;text-transform:uppercase}
.mut{opacity:.55}
.ti{font:italic 300 40pt/1.05 CG;letter-spacing:-.005em}
.nm{font:700 22pt/1.1 Cz;letter-spacing:.14em;text-transform:uppercase}
.tx{font:500 10.5pt/1.65 CG}
.hr{height:0;border-top:.3mm solid currentColor;opacity:.22}
.folio{position:absolute;left:18mm;right:18mm;bottom:12mm;display:flex;justify-content:space-between}
.full{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.row{display:flex;justify-content:space-between;align-items:baseline;padding:3.4mm 0;border-bottom:.3mm solid rgba(128,120,110,.28)}
.row .k{font:500 10pt CG}.row .v{font:500 10pt CG;opacity:.8}
.price{font:300 30pt CG;letter-spacing:.01em}
.price small{font:700 6.8pt Cz;letter-spacing:.42em;margin-right:3mm;vertical-align:middle;opacity:.6}
"""
def folio(n, txt='RUAH · Coleção 001', cls=''):
    return f'<div class="folio cap mut {cls}"><span>{txt}</span><span>— {n:02d}</span></div>'
pages = []
# 01 capa
pages.append(f'''<section class="pg dk"><img src="../../marca/logos/logo-bone.png" style="position:absolute;left:50%;top:118mm;width:92mm;transform:translateX(-50%)">
<div class="cap" style="position:absolute;left:0;right:0;top:152mm;text-align:center;opacity:.7">Coleção 001 &nbsp;—&nbsp; Carry</div>
<div style="position:absolute;left:0;right:0;bottom:26mm;text-align:center"><div style="font:italic 300 13pt CG;opacity:.8">Catálogo para lojistas</div>
<div class="cap mut" style="margin-top:5mm">Curitiba · Brasil · 2026</div></div></section>''')
# 02 manifesto
pages.append(f'''<section class="pg lt"><div style="position:absolute;left:0;right:0;top:44mm;text-align:center;font:300 150pt/1 CG;opacity:.06">רוח</div>
<div style="position:absolute;left:24mm;right:24mm;top:96mm"><div class="cap mut">A casa</div>
<div class="ti" style="margin-top:9mm">Não é sobre o que vestimos.<br>É sobre o que carregamos.</div>
<div class="hr" style="width:18mm;margin:11mm 0"></div>
<p class="tx" style="max-width:118mm">RUAH — רוח — é a palavra hebraica para Espírito, sopro e vento. Fazemos streetwear cristão com acabamento de grife: peças oversized de linhas contidas, tipografia forte e uma mensagem em cada estampa.</p>
<p class="tx" style="max-width:118mm;margin-top:4mm">Para quem vive a fé e se veste bem. Um público jovem, que compra pela mensagem e volta pela peça.</p></div>
<div style="position:absolute;left:24mm;bottom:30mm;font:italic 400 12pt CG;opacity:.7">We carry the spirit.</div>{folio(2)}</section>''')
# 03 a peça (detalhes)
det = ''.join(f'<div><img src="{FX}/{d}/{d[:2]}_5_detalhe.jpg" style="width:100%;height:72mm;object-fit:cover;display:block"></div>' for d, *_ in P)
specs = [('Modelagem', 'Oversized'), ('Tecido', '100% algodão'), ('Origem', 'Feita no Brasil'), ('Estampa', 'DTF · costas e RUAH com o sopro no peito'),
         ('Gola', 'Canelada'), ('Etiqueta', 'Estampada por dentro, não coça · marca na barra'), ('Por dentro', 'Um versículo diferente em cada estampa · tag “We carry the spirit”'),
         ('Embalagem', 'Saquinho zip com a logo, feito para reutilizar')]
pages.append(f'''<section class="pg lt"><div style="position:absolute;left:18mm;right:18mm;top:22mm"><div class="cap mut">A peça</div>
<div class="ti" style="margin-top:7mm;font-size:30pt">O mesmo padrão em todas.</div></div>
<div style="position:absolute;left:18mm;right:18mm;top:62mm;display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm">{det}</div>
<div style="position:absolute;left:18mm;right:18mm;top:146mm">{''.join(f'<div class="row"><span class="k cap" style="font-size:6.5pt">{k}</span><span class="v">{v}</span></div>' for k, v in specs)}</div>{folio(3)}</section>''')
# peças: página de foto + página de ficha
n = 4
for i, (d, nome, cor, bg, txt) in enumerate(P, 1):
    f = f'{FX}/{d}/{d[:2]}'
    pages.append(f'<section class="pg {bg}"><img class="full" src="{f}_2_modelo_costas.jpg"><div class="folio cap" style="color:#fff;opacity:.85;text-shadow:0 1px 6px rgba(0,0,0,.4)"><span>{nome}</span><span>— {n:02d}</span></div></section>'); n += 1
    linhas = ''.join(f'<div class="row"><span class="k">{q}</span><span class="v" style="font:300 15pt CG;opacity:1">R$ {v}</span></div>' for q, v, _ in FAIXAS)
    pages.append(f'''<section class="pg {bg}"><div style="position:absolute;left:24mm;right:24mm;top:26mm">
<div class="cap mut">Peça {i:02d} &nbsp;/&nbsp; 04</div><div class="nm" style="margin-top:8mm">{nome}</div>
<div style="font:italic 300 14pt/1.45 CG;margin-top:6mm;max-width:130mm;opacity:.9">{txt}</div>
<div style="display:flex;gap:4mm;margin-top:12mm"><img src="{f}_1_modelo_frente.jpg" style="width:52mm;height:65mm;object-fit:cover"><img src="{f}_5_detalhe.jpg" style="width:52mm;height:65mm;object-fit:cover"></div>
<div style="display:flex;gap:16mm;margin-top:9mm"><div><div class="cap mut">Cor</div><div class="tx" style="margin-top:1.5mm">{cor}</div></div>
<div><div class="cap mut">Tamanhos</div><div class="tx" style="margin-top:1.5mm;letter-spacing:.2em">P · M · G · GG</div></div></div></div>
<div style="position:absolute;left:24mm;right:24mm;bottom:30mm"><div class="cap mut" style="margin-bottom:2mm">Preço de atacado, por peça</div>{linhas}
<div style="margin-top:7mm;display:flex;justify-content:space-between;align-items:baseline"><span class="cap mut">Preço mínimo de revenda</span><span class="price">R$ {REVENDA}</span></div></div>{folio(n)}</section>'''); n += 1
# condições
G = 'display:grid;grid-template-columns:1fr 38mm 30mm 34mm;align-items:baseline'
tab = ''.join(f'<div style="{G};padding:5mm 0;border-bottom:.3mm solid rgba(128,120,110,.28)"><span style="font:500 12pt CG">{q}</span><span style="font:300 20pt CG;text-align:right">R$ {v}</span><span class="tx" style="text-align:right;opacity:.75">R$ {REVENDA}</span><span class="tx" style="text-align:right;opacity:.75">R$ {m}</span></div>' for q, v, m in FAIXAS)
cond = [('Pedido mínimo', '10 peças por pedido, misturando estampas e tamanhos à vontade.'),
        ('Pagamento', 'Primeiro pedido: valor integral no fechamento, por Pix ou transferência. A partir do segundo: 50% para confirmar e 50% antes do envio.'),
        ('Envio', 'De Curitiba para todo o Brasil. Frete por conta do lojista, cotado no fechamento.'),
        ('Prazo', 'Combinado no fechamento de cada pedido.'),
        ('Reposição', 'Sem quantidade mínima para repor estampas que já estão na sua loja.'),
        ('Embalagem', 'Cada peça no saquinho zip com a logo, pronta para a vitrine.')]
pages.append(f'''<section class="pg lt"><div style="position:absolute;left:24mm;right:24mm;top:26mm"><div class="cap mut">Condições</div>
<div class="ti" style="margin-top:7mm">A partir de 10 peças.</div>
<div style="{G};margin-top:12mm" class="cap mut"><span>Quantidade</span><span style="text-align:right">Por peça</span><span style="text-align:right">Revenda</span><span style="text-align:right">Sua margem</span></div>
<div class="hr" style="margin-top:3mm"></div>{tab}
<div style="margin-top:14mm;display:grid;grid-template-columns:1fr 1fr;column-gap:12mm;row-gap:8mm">{''.join(f'<div><div class="cap">{k}</div><div class="tx" style="margin-top:2mm;opacity:.85">{v}</div></div>' for k, v in cond)}</div></div>{folio(n)}</section>'''); n += 1
# política para lojistas
pol = [('Preço mínimo de revenda', f'Fora das campanhas oficiais, as peças RUAH são vendidas a partir de R$ {REVENDA}, na loja física e na internet.'),
       ('Promoções', 'Seguem o calendário da marca: a RUAH define as datas e o preço de cada campanha e avisa os lojistas com antecedência. Promoções por conta própria não são permitidas.'),
       ('Imagem da marca', 'Use as fotos oficiais que enviamos. As estampas e a logo não podem ser alteradas, recortadas ou redesenhadas.'),
       ('Exposição', 'Exponha as peças junto de marcas e produtos de mesmo padrão, dobradas ou em cabide, sempre limpas e passadas.'),
       ('Sem consignação', 'Trabalhamos somente com pedido pago, sem consignação.'),
       ('Parceria', 'Avise antes de usar o nome RUAH em anúncios pagos. Divulgamos as lojas parceiras no nosso Instagram.')]
pages.append(f'''<section class="pg dk"><div style="position:absolute;left:24mm;right:24mm;top:26mm"><div class="cap mut">Política para lojistas</div>
<div class="ti" style="margin-top:7mm">Para a marca chegar<br>inteira até o cliente.</div>
<div style="margin-top:14mm">{''.join(f'<div style="display:grid;grid-template-columns:14mm 1fr;padding:5.5mm 0;border-bottom:.3mm solid rgba(238,234,225,.16)"><span style="font:300 15pt CG;opacity:.6">{k:02d}</span><div><div class="cap">{t}</div><div class="tx" style="margin-top:2mm;opacity:.85">{v}</div></div></div>' for k, (t, v) in enumerate(pol, 1))}</div></div>{folio(n)}</section>'''); n += 1
# contato
pages.append(f'''<section class="pg dk"><div style="position:absolute;left:24mm;right:24mm;top:40mm"><div class="cap mut">Como pedir</div>
<div class="ti" style="margin-top:7mm">Escolha as peças.<br>Fale com a gente.</div>
<div class="tx" style="margin-top:10mm;max-width:120mm;opacity:.85">Envie pelo WhatsApp a lista de estampas e tamanhos. Respondemos com o valor do pedido e a cotação do frete.</div>
<div class="hr" style="width:18mm;margin:14mm 0 10mm"></div><div class="cap mut">Atendimento a lojistas</div>
<div style="font:300 30pt CG;margin-top:4mm">(41) 98861-1035</div>
<div class="tx" style="margin-top:3mm;opacity:.7">contato@useruah.com &nbsp;·&nbsp; @ruahwear_ &nbsp;·&nbsp; useruah.com</div></div>
<img src="../../marca/logos/logo-bone.png" style="position:absolute;left:50%;bottom:34mm;width:56mm;transform:translateX(-50%)">
<div style="position:absolute;left:0;right:0;bottom:24mm;text-align:center;font:italic 400 11pt CG;opacity:.6">We carry the spirit.</div></section>''')
html = f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>RUAH · Catálogo para lojistas</title><style>{CSS}</style></head><body>{"".join(pages)}</body></html>'
tmp = os.path.join(HERE, '_cat.html'); open(tmp, 'w').write(html); os.makedirs(OUT, exist_ok=True)
for f in glob.glob(f'{OUT}/previa_pagina_*.png'): os.remove(f)
try: subprocess.run(['node', os.path.join(HERE, 'pdf.cjs'), tmp, f'{OUT}/RUAH_catalogo_atacado.pdf', f'{OUT}/previa_pagina_%d.png'], check=True, cwd=MOT)
finally: os.remove(tmp)
print('ok', OUT, len(pages), 'páginas')
