import json,html,re
e=html.escape;F='file:///tmp/claude-0/s/496490466005/scratchpad/'
o=json.load(open('app.json'));D=o['D']
fonts=re.search(r'<style>(.*?)@page',open('livro/livro2.html').read(),re.S).group(1)
css=fonts+"""@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}body{font:400 11.4pt/1.46 Ba;color:#1b1716}
.p{width:210mm;height:297mm;padding:13mm 17mm 20mm;position:relative;break-after:page;overflow:hidden;display:flex;flex-direction:column}
h1,h2{font-family:An;font-weight:400;text-transform:uppercase}h1{font-size:27pt;line-height:1.2;color:#b8231f;transform:skewX(-5deg);transform-origin:left bottom;margin:4mm 0 2mm}
h2{font-size:14pt;line-height:1.2;color:#b8231f;margin:5mm 0 1.6mm}small{font:700 10.5pt/1 BC;letter-spacing:.14em;text-transform:uppercase}
.k{display:flex;justify-content:space-between;border-bottom:1.6pt solid #b8231f;padding-bottom:2.4mm}.k small:first-child{color:#b8231f}.l{font-weight:600;font-size:12.4pt}
.b{display:grid;grid-template-columns:1fr 62mm;gap:8mm}ol{padding-left:6mm}li{margin-bottom:1.3mm;padding-left:1mm}li::marker{font-family:An;color:#b8231f}
.q li{font-size:12.6pt;font-weight:500;margin-bottom:2.2mm}.x{border:1.3pt solid #b8231f;padding:4mm 5mm;margin-top:5mm}.x h2{margin-top:0}
.n{flex:1;overflow:hidden;margin-top:4mm;min-height:0}.n i{display:block;height:8.4mm;border-bottom:.5pt solid #b8231f77}
footer{position:absolute;left:17mm;right:17mm;bottom:9mm;display:flex;justify-content:space-between;color:#7a5a50}footer small{font-size:9pt}"""
pg=[]
for s in D['ser']:
    I=o['IDEIAS'][str(s['n'])];d=s['din']
    pg.append(f"""<section class=p><div class=k><small>Folha da célula</small><small>{D['fases'][s['fase']]['nome']}, palavra {s['n']} de 18</small></div><h1>{e(s['nome'])}</h1><p class=l>{e(s['tema'])}</p>
<h2>1. Quebre o gelo: {e(d['nome'])} ({d['min']} min)</h2><p><b>Material:</b> {e(d['mat'])}</p><ol>{''.join(f'<li>{e(x)}</li>' for x in d['passos'])}</ol><p><b>Amarre assim:</b> {e(d['amarra'])}</p>
<h2>2. Leiam juntos: {e(s['ref'])}</h2><p>Para ler durante a semana: {e('; '.join(s['comp']))}.</p>
<h2>3. Conversem</h2><ol class=q>{''.join(f'<li>{e(x)}</li>' for x in s['per'])}</ol>
<div class=x><h2>4. Desafio da semana</h2><p>{e(s['desafio'])}</p></div><h2>5. Orem uns pelos outros</h2><p>{e(I['ora'])}</p>
<div class=n><small>Pedidos de oração</small>{'<i></i>'*16}</div><footer><small>Arena Jovem</small><small>Uma Geração com Propósito</small></footer></section>""")
open('livro/celula.html','w').write(f"<!doctype html><html lang=pt-BR><meta charset=utf-8><title>Folhas da célula | Arena Jovem</title><style>{css}</style><body>{''.join(pg)}</body></html>")
