import html,re,data
from doc import *
from extra import X
import json,segno
YT=json.load(open('yt.json'))
F='file:///tmp/claude-0/s/496490466005/scratchpad/'
e=html.escape
def got(l):return ' '.join((f'<span class=w><i class=g>{w[1]}</i>{e(w[2:])}</span>' if w[0]=='*' else e(w)) for w in l.split())
def tit(n):return '<br>'.join(got(l) for l in data.S[n-1]['lin'])
pg=[];num=[0]
def page(c,cls='',foot='',id=''):
    num[0]+=1;f=f"<footer><span>{foot}</span><b>{num[0]}</b></footer>" if foot else ''
    pg.append(f"<section class='p {cls}' {'id='+id if id else ''}>{c}{f}</section>")
FC={'GANHAR':100,'CONSOLIDAR':101,'DISCIPULAR':102,'ENVIAR':103}
page(f"<img class=bg src='{F}livro/b104.jpg'><div class=shade></div><img class=al src='{F}livro/arena_w.png'><div class=bb>Back to Basic &nbsp;•&nbsp; 2027</div><div class=ct><h1>UMA <i class=g>G</i>ERAÇÃO<br>COM <i class=g>P</i>ROPÓSITO</h1><div class=ln></div><p class=c1>18 SERMÕES PARA A JUVENTUDE</p><p class=c2>GANHAR &nbsp;/&nbsp; CONSOLIDAR &nbsp;/&nbsp; DISCIPULAR &nbsp;/&nbsp; ENVIAR</p></div><div class=cb><span class=box>Texto-chave: 1 Timóteo 4:12</span><p>Material de apoio pastoral | Sara Nossa Terra</p></div>",'dark capa')
A=[t for s,t in APR]
bl=[t for s,t in APR if s=='List Bullet']
page(f"<h2 class=h>Apresentação<br>da <i class=g>S</i>érie</h2><p class=lead>{e(A[5])}</p><p>{e(A[6])}</p><div class=obj><h3>Objetivo geral</h3><p>{e(A[8])}</p></div><h3 class=h3>A progressão dos quatro movimentos</h3><div class=mov>"+''.join(f"<div><b>{i+1}</b><h4>{t.split(' — ')[0]}</h4><p>{e(t.split(' — ')[1])}</p></div>" for i,t in enumerate(bl))+"</div>",'',foot='Uma Geração com Propósito')
# paginas: capa1, apres2, sumario3, fase(1)+2/sermao+fecho
mapa={};c=4
for f in FASES:
    mapa[f['nome']]=c;c+=1
    for s in SER:
        if s['fase']==f['nome']:mapa[s['n']]=c;c+=5
    c+=1
mapa['fim']=c
NM={'UOyy3dGbwj0':('Quem Dizes Que Eu Sou','Hillsong em Português'),'wSKKEAnLTDw':('Ousado Amor','Isaias Saad'),'3q-pRKf-VaQ':('Teu Amor Não Falha','Nívea Soares'),'Z6cONvRUFZQ':('Me Atraiu','Gabriela Rocha'),'SdkWBHLHTgg':('Uma Nova História','Fernandinho'),'zdrrD218jJE':('Tudo Entregarei','Fernandinho'),'ePdRgBWhvog':('É Tudo Sobre Você','Morada'),'GW3gAF1KPB4':('Aos Pés da Cruz','Kleber Lucas'),'oMneWx9IPts':('Rei dos Reis','Hillsong em Português'),'JCWaAmj6mpM':('Eu e Minha Casa','André Valadão'),'0RjojWKqsFY':('Para Onde Eu Irei?','Morada'),'lSwiHA8gymg':('Me Ama','Diante do Trono'),'mZ9yZYo9Mmk':('Bondade de Deus','Isaias Saad'),'0H6WYzM0TMg':('Deserto','Maria Marçal'),'4MFsMX0Hf-g':('Alto Preço','Asaph Borba'),'Tqdi6BZUWr4':('Raridade','Anderson Freire'),'W8EeUk5AAng':('Alto Preço','Fernandinho e Asaph Borba'),'1XqHlWsMThA':('Oceanos','Ana Nóbrega'),'YKOU5lqwxHc':('Coração Igual ao Teu','Diante do Trono'),'f2cacKcu0-8':('Parecido com Jesus','Central Rise Music'),'v8gaG2ed01I':('A Bênção','Gabriel Guedes e Nívea Soares'),'etth2UZZusg':('Corpo e Família','Eli Soares e Késia Soares'),'pSkxHCu5Ov4':('Abraão','Rebeca Carvalho'),'BhpWV94vj68':('Espírito Santo','Fernanda Brum'),'wdtxqAjWjEU':('Eis-me Aqui','Valesca Mayssa'),'Ig0EOe1-550':('Legado','Entremontes'),
'UnsRdoDRCwo':('Jesus conversa com a mulher samaritana','The Chosen Brasil • 8 min'),'RyLPobPhp5o':('A pesca maravilhosa (Lucas 5)','The Chosen Brasil • 5 min'),'Fu8qJoH_U1k':('Jesus envia os discípulos de dois em dois','The Chosen Brasil • 8 min'),'hUhWnfLF23w':('Vão e façam discípulos (Fábio Coelho)','Cortes JesusCopy • 15 min'),'dnyWEwTKLXk':('O Filho Pródigo: Lucas 9–19','BibleProject Português • 5 min'),'44bx1LrABag':('O dia de Pentecostes: Atos 1–7','BibleProject Português • 6 min')}
DU={'1eSlWcmPxH4':8,'ubXUcaXu8bQ':9,'ygryRtR76bI':6,'w5rkwQb3cFM':10,'OjB3aTBrgS8':8,'bKIiCTvr8CA':9,'CEj_5Bu1yjc':6,'VskOdIySJQI':9,'UdP2LsHsAyY':10,'HEjuHQagEfY':7,'AxTyLu521XU':8,'HgQeAMIJZ8Q':9,'VaZdOfekgo8':8,'YLVke-OMX4s':6,'ONmEVxdC29s':5,'x-ZTE0q6Uh4':4}
def med(i,k):
    t,a=NM.get(i) or (YT[i][0].split(' ||')[0],f'BibleProject Português • {DU[i]} min')
    u='https://youtu.be/'+i;q=segno.make(u,error='m').svg_inline(border=0,dark='#140c0b',scale=1,omitsize=True)
    return f"<a class=md href='{u}'><span class=qr>{q}</span><span><small>{k}</small><b>{e(t)}</b><em>{e(a)}</em></span></a>"
APP=json.load(open('app.json'))['IDEIAS']
def apoio(s):
    n=s['n'];x=X[n];hd=lambda t:f"<div class=ah><span>Para enriquecer a palavra</span><span>Sermão {n}</span></div><h2 class=at>{t}</h2>"
    w=''.join(f"<div class=wd><div class=wo><b class={'he' if p[2][0]=='H' else 'gr'}>{e(p[0])}</b><i>{e(p[1])}</i><span>{e(p[3])}<br>Strong {e(p[2])}</span></div><div><p class=ws>{e(p[4])}</p><p>{e(p[5])}</p></div></div>" for p in x['pal'])
    es=''.join(f"<div class=es><b>{e(a)}</b><p>{e(b)}</p></div>" for a,b in x['est'])
    page(f"<div class=in>{hd('Por dentro do <i class=g>T</i>exto')}<h3 class=ak>Contexto</h3><p class=cx>{e(x['ctx'])}</p><h3 class=ak>No original</h3>{w}<h3 class=ak>Estudos complementares</h3>{es}</div>",'ser ap',foot=e(s['nome']))
    d=x['din']
    page(f"<div class=in>{hd('Da palavra à <i class=g>P</i>rática')}<div class=dn><small>Dinâmica</small><h3>{e(d[0])}</h3><div class=dm><span><b>Tempo</b> {e(d[1])}</span><span><b>Material</b> {e(d[2])}</span></div><ol>{''.join('<li>'+e(z)+'</li>' for z in d[3])}</ol><p class=am><b>Amarre assim:</b> {e(d[4])}</p></div><h3 class=ak>Para conversar na célula</h3><ol class=pg>{''.join('<li>'+e(z)+'</li>' for z in x['per'])}</ol><h3 class=ak>Música e vídeo</h3><div class=mv>{''.join(med(i,'Música') for i in x['mus'])}{''.join(med(i,'Vídeo') for i in x['vid'])}</div></div>",'ser ap',foot=e(s['nome']))
    I=APP[str(n)];sb=lambda t,z:f"<div class=ib><small>{t}</small><p>{e(z)}</p></div>"
    page(f"<div class='in id{' ap5' if len(s['pontos'])>4 else ''}'>{hd('Ideias para <i class=g>P</i>regar')}{sb('Para começar',I['ab'])}"+''.join(f"<div class=ip><b>{i+1}</b><div><h4>{e(s['pontos'][i][0])}</h4><p><strong>Ilustração:</strong> {e(a)}</p><p><strong>Aplicação:</strong> {e(b)}</p></div></div>" for i,(a,b) in enumerate(I['pts']))+f"<div class=cu><small>Cuidado ao pregar</small><p>{e(I['cui'])}</p></div><div class=ig>{sb('Apelo',I['ape'])}{sb('Oração final',I['ora'])}</div></div>",'ser ap',foot=e(s['nome']))
ENF={'GANHAR':('1–6','Consciência missionária'),'CONSOLIDAR':('7–10','Cultura de cuidado'),'DISCIPULAR':('11–14','Formação de discípulos'),'ENVIAR':('15–18','Multiplicação e envio')}
t="<h2 class=h>Organização dos<br>18 <i class=g>S</i>ábados</h2><div class=idx>"
for f in FASES:
    a,b=ENF[f['nome']];t+=f"<div class=ix><a class=ih href='#f{f['n']}'><h3>{f['nome']}</h3><span>Sábados {a} &nbsp;•&nbsp; {b}</span></a>"
    for s in SER:
        if s['fase']==f['nome']:t+=f"<a class=ir href='#s{s['n']}'><b>{s['n']}</b><span>{e(s['nome'])}</span><em>{e(s['ref'])}</em><u>{mapa[s['n']]}</u></a>"
    t+="</div>"
page(t+"</div>",'',foot='Uma Geração com Propósito')
for f in FASES:
    assert num[0]+1==mapa[f['nome']]
    q=dict(x.split(': ',1) for x in f['intro']);k=[x.split(': ',1) for x in f['intro']]
    up=lambda x:e(x[0].upper()+x[1:])
    page(f"<img class=bg src='{F}livro/b{FC[f['nome']]}.jpg'><div class=shade2></div><div class=fa>FASE {f['n']}</div><h1 class=ft><i class=g>{f['nome'][0]}</i>{f['nome'][1:]}</h1><div class=fi><div class=pq><small>{e(k[1][0])}</small><p>{up(k[1][1])}</p></div><div class=two><div><small>{e(k[0][0])}</small><p>{up(k[0][1])}</p></div><div><small>{e(k[2][0])}</small><p>{up(k[2][1])}</p></div></div></div>",'dark fase',id=f"f{f['n']}")
    for s in SER:
        if s['fase']!=f['nome']:continue
        n=s['n'];assert num[0]+1==mapa[n];P_=[f"<div class=pt><b>{i+1}</b><div><h3>{e(h)}</h3>"+''.join(f"<p>{e(x)}</p>" for _,x in b)+"</div></div>" for i,(h,b) in enumerate(s['pontos'])]
        L=len(data.S[n-1]['lin']);m=max(len(x.replace('*','')) for x in data.S[n-1]['lin'])
        sz=min(56,1080/m,56 if L==2 else 41);c=3 if len(P_)>4 else 2
        page(f"<div class=top><img src='{F}livro/b{n}.jpg'><div class=sh></div><div class=kk><span>{s['fase']}</span><span>SÁBADO {n} DE 18</span></div><div class=tt><h2 style='font-size:{sz:.1f}pt' aria-label=\"{e(s['nome'])}\">{tit(n)}</h2><span class=box>{e(s['ref'])}</span></div></div><div class=in><div class=to><div><small>Tema</small><p>{e(s['tema'])}</p></div><div><small>Objetivo</small><p>{e(s['obj'])}</p></div></div>{''.join(P_[:c])}</div>",'ser',foot=e(s['nome']),id=f's{n}')
        page(f"<div class=in>{''.join(P_[c:])}<div class=cc><h3>Conclusão</h3>{''.join('<p>'+e(x)+'</p>' for _,x in s['conc'])}</div><div class=ds><small>Desafio prático</small><p>{e(s['desafio'])}</p></div><div class=fr><small>Frase de impacto</small><p>{e(s['frase'])}</p></div><p class=cp><b>Textos complementares</b> {e(s['comp'])}</p><div class=nt><small>Anotações</small>"+'<i></i>'*22+"</div></div>",'ser b',foot=e(s['nome']))
        apoio(s)
    fe=f['fecho'];li=[x for a,x in fe if a=='List Bullet'];no=[x for a,x in fe if a=='Normal']
    page(f"<img class=bg src='{F}livro/b{FC[f['nome']]}.jpg'><div class=shade3></div><div class=fe><h2><span>Fechamento da fase</span><br><i class=g>{f['nome'][0]}</i>{f['nome'][1:]}</h2>"+''.join(f"<div class=li>{e(x)}</div>" for x in li)+''.join(f"<div class=rs>{'<small>'+e(x.split(': ',1)[0])+'</small><p>'+up(x.split(': ',1)[1])+'</p>' if x.startswith('Resultado') else '<p class=big>'+e(x)+'</p>'}</div>" for x in no)+"</div>",'dark fch')
assert num[0]+1==mapa['fim']
D_=[x for a,x in FIM]
page(f"<h2 class=h>Não termine<br>em <i class=g>V</i>ocê!</h2><small class=kc>Encerramento da série</small><p class=lead>{e(D_[1])}</p><h3 class=h3>{e(D_[8])}</h3>"+''.join(f"<div class=or><b>{i+1}</b><p>{e(x)}</p></div>" for i,x in enumerate(D_[9:12])),'',foot='Uma Geração com Propósito',id='fim')
page(f"<img class=bg src='{F}livro/b105.jpg'><div class=shade2></div><div class=dc><small>{e(D_[2])}</small>"+''.join(f"<p>{e(x)}</p>" for x in D_[3:7])+f"<h2>{e(D_[7])}</h2></div><div class=vf><small>{e(D_[12])}</small><p>{e(D_[13])}</p><img src='{F}livro/arena_w.png'></div>",'dark dec')
page("<h2 class=h>Sobre o material<br>de <i class=g>A</i>poio</h2><p class=lead>As páginas “Para enriquecer a palavra” foram acrescentadas aos sermões. As ideias para pregar são sugestões, para adaptar com a sua voz. O texto original dos 18 sermões não foi alterado.</p>"
+"".join(f"<div class=or><b>{i+1}</b><p>{t}</p></div>" for i,t in enumerate([
"<strong>Use como apoio, não como roteiro.</strong> Escolha uma palavra, uma dinâmica ou um vídeo por sábado. Tudo de uma vez tira o foco da mensagem.",
"<strong>Palavras originais.</strong> Os termos em hebraico e grego foram conferidos nos versículos indicados. A transliteração é aproximada, para ajudar na pronúncia. O sentido final de uma palavra vem sempre da frase e do contexto.",
"<strong>Leia o texto na Bíblia da sua igreja.</strong> As citações curtas são livres e podem variar conforme a tradução.",
"<strong>Músicas e vídeos.</strong> Aponte a câmera do celular para o código ou toque nele no PDF. Ouça e assista tudo antes de usar. Links podem sair do ar. Para exibir em público ou transmitir ao vivo, confira os direitos de uso.",
"<strong>Dinâmicas.</strong> Adapte à idade, ao espaço e ao número de pessoas. Ninguém deve ser obrigado a participar, a se expor ou a ser tocado."]))
+"<h3 class=h3>Fontes</h3><p class=ft2>Textos e léxicos bíblicos: TAHOT, TAGNT, TBESH e TBESG, de STEPBible.org, com base no trabalho da Tyndale House, Cambridge (licença CC BY 4.0). Explicações em português resumidas e adaptadas. Numeração de Strong. Vídeos e músicas: canais indicados em cada página, no YouTube.</p>",'',foot='Uma Geração com Propósito')
css=f"""
@font-face{{font-family:He;src:url({F}lex/_fontsource_noto_serif_hebrew/package/files/noto-serif-hebrew-hebrew-600-normal.woff2)}}
@font-face{{font-family:Gr;src:url({F}lex/_fontsource_noto_serif/package/files/noto-serif-greek-600-normal.woff2);unicode-range:U+0370-03FF}}@font-face{{font-family:Gr;src:url({F}lex/_fontsource_noto_serif/package/files/noto-serif-greek-ext-600-normal.woff2);unicode-range:U+1F00-1FFF}}
@font-face{{font-family:Gr;src:url({F}lex/_fontsource_noto_serif/package/files/noto-serif-latin-600-normal.woff2);unicode-range:U+0000-00FF,U+2000-206F}}
@font-face{{font-family:An;src:url({F}f/anton-latin-400-normal.ttf)}}@font-face{{font-family:Go;src:url({F}f/manufacturing-consent-latin-400-normal.ttf)}}
@font-face{{font-family:BC;font-weight:700;src:url({F}f/barlow-condensed-latin-700-normal.ttf)}}
"""+''.join(f"@font-face{{font-family:Ba;font-weight:{w};src:url({F}livro/n/package/files/barlow-latin-{w}-normal.woff2)}}" for w in(400,500,600,700))+"""
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}
body{font:400 11.3pt/1.5 Ba;color:#1b1716;hyphens:manual}
.p{width:210mm;height:297mm;position:relative;overflow:hidden;background:#f1e9dc;padding:20mm 20mm 22mm;break-after:page}
.dark{background:#0b0707;color:#efe4d2;padding:0}
i.g{font-family:Go;font-style:normal;font-size:1.14em;line-height:0;font-weight:400}.w{white-space:nowrap}
h1,h2,h3,h4{font-family:An;font-weight:400;line-height:1.16;text-transform:uppercase}
small{font:700 10.5pt/1 BC;letter-spacing:.16em;text-transform:uppercase;color:#b8231f;display:block}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:linear-gradient(#0b0707cc,#0b070722 28%,#0b0707aa 52%,#0b0707 88%)}
.shade2{position:absolute;inset:0;background:linear-gradient(#0b070799,#0b070733 25%,#0b0707ee 56%,#0b0707)}
.shade3{position:absolute;inset:0;background:#0b0707cf}
.box{display:inline-block;border:1.6pt solid #d8322b;padding:2.6mm 6mm;font:700 13pt/1 BC;letter-spacing:.14em;text-transform:uppercase}
footer{position:absolute;left:20mm;right:20mm;bottom:10mm;display:flex;justify-content:space-between;align-items:baseline;border-top:.6pt solid #b8231f66;padding-top:2.4mm;font:700 9pt/1 BC;letter-spacing:.12em;text-transform:uppercase;color:#7a5a50}footer b{font:400 13pt/1 An;color:#b8231f}
.al{position:absolute;top:20mm;left:50%;width:62mm;transform:translateX(-50%)}.bb{position:absolute;top:57mm;width:100%;text-align:center;font:700 14pt/1 BC;letter-spacing:.3em;text-transform:uppercase}
.ct{position:absolute;left:0;right:0;top:128mm;text-align:center}.ct h1{font-size:64pt;line-height:1.24;transform:skewX(-5deg);color:#e23a31}.ln{width:46mm;height:1.4mm;background:#d8322b;margin:9mm auto 7mm}
.c1{font:400 21pt/1.2 An;letter-spacing:.03em}.c2{font:700 13pt/1 BC;letter-spacing:.16em;margin-top:5mm;color:#e9a79c}
.cb{position:absolute;bottom:17mm;width:100%;text-align:center}.cb p{margin-top:6mm;font:700 10.5pt/1 BC;letter-spacing:.14em;color:#cdb9a8;text-transform:uppercase}
.h{font-size:40pt;line-height:1.2;color:#b8231f;transform:skewX(-5deg);transform-origin:left bottom;margin-bottom:7mm}
.lead{font-size:13.2pt;font-weight:500;line-height:1.5;margin-bottom:4mm}.h3{font-size:16pt;margin:8mm 0 4mm}
.obj{background:#140c0b;color:#efe4d2;padding:6mm 7mm;margin-top:6mm;border-left:2mm solid #d8322b}.obj h3{color:#ec5046;font-size:14pt;margin-bottom:2mm}
.mov{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.mov div{border:1pt solid #b8231f55;padding:5mm;position:relative}.mov b{position:absolute;right:5mm;top:3mm;font:400 26pt/1 An;color:#b8231f33}.mov h4{font-size:15pt;color:#b8231f;margin-bottom:1.5mm}.mov p{font-size:10.4pt;line-height:1.42}
.ix{margin-bottom:5mm}.ih{display:flex;justify-content:space-between;align-items:center;background:#140c0b;color:#efe4d2;padding:2.2mm 4mm;text-decoration:none}.ih h3{font-size:14pt;color:#ec5046}.ih span{font:700 10pt/1 BC;letter-spacing:.1em;text-transform:uppercase}
.ir{display:flex;align-items:baseline;color:inherit;text-decoration:none;border-bottom:.5pt solid #b8231f33;padding:1.35mm 4mm;font-size:10.2pt;line-height:1.3}.ir b{width:9mm;font:400 12pt/1 An;color:#b8231f}.ir span{flex:1;font-weight:600;padding-right:4mm}.ir em{font:700 10pt/1 BC;font-style:normal;color:#7a5a50}.ir u{width:11mm;text-align:right;text-decoration:none;font:400 11pt/1 An}
.fa{position:absolute;top:118mm;left:20mm;font:700 17pt/1 BC;letter-spacing:.4em;color:#ec5046}.ft{position:absolute;top:124mm;left:20mm;font-size:86pt;line-height:1.3;transform:skewX(-5deg);transform-origin:left bottom}
.fi{position:absolute;left:20mm;right:20mm;top:178mm}.dark small{color:#ec5046;margin-bottom:2.4mm}.pq p{font:400 21pt/1.3 An}.two{display:grid;grid-template-columns:1fr 1fr;gap:9mm;margin-top:10mm;font-size:11pt;line-height:1.48}
.ser{padding:0}.top{height:104mm;position:relative;overflow:hidden;background:#0b0707;color:#f3e8d6}.top img{position:absolute;width:100%;height:100%;object-fit:cover}.sh{position:absolute;inset:0;background:linear-gradient(#0b070790,#0b070722 35%,#0b0707b8)}
.kk{position:absolute;top:11mm;left:20mm;right:20mm;display:flex;justify-content:space-between;font:700 11.5pt/1 BC;letter-spacing:.2em}.kk span:first-child{color:#ff6157}
.tt{position:absolute;left:20mm;right:20mm;bottom:10mm}.tt h2{line-height:1.3;transform:skewX(-5deg);transform-origin:left bottom;margin-bottom:5mm;white-space:nowrap}
.in{padding:8mm 20mm 0}.b .in{padding-top:18mm;height:277mm;display:flex;flex-direction:column}
.to{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-bottom:6.5mm;padding-bottom:6mm;border-bottom:1.2pt solid #b8231f}.to p{margin-top:2.2mm;font-weight:500;font-size:10.8pt;line-height:1.42}
.pt{display:flex;gap:5mm;margin-bottom:5.2mm;font-size:12.3pt}.pt>b{font:400 33pt/1 An;color:#b8231f;width:10mm;flex:none}.cc p,.ds p{font-size:12.3pt}.pt h3{font-size:15.5pt;line-height:1.28;margin-bottom:1.6mm}
.cc{border-top:1.2pt solid #b8231f;padding-top:4.5mm;margin-bottom:5.5mm}.cc h3{font-size:14.2pt;color:#b8231f;margin-bottom:1.6mm}
.ds{border:1.3pt solid #b8231f;padding:4.6mm 6mm;margin-bottom:5mm}.ds p{margin-top:2.2mm;font-weight:600}
.fr{background:#140c0b;color:#f3e8d6;padding:6mm 7mm}.fr small{color:#ec5046}.fr p{font:400 16.5pt/1.36 An;margin-top:2.8mm}
.cp{margin-top:4.5mm;font-size:10.6pt}.cp b{font:700 10.5pt/1 BC;letter-spacing:.12em;text-transform:uppercase;color:#b8231f;margin-right:2mm}
.nt{flex:1;margin-top:5mm;min-height:0;overflow:hidden;}.nt i{display:block;height:8mm;border-bottom:.6pt solid #b8231f66}.nt i:nth-of-type(1){height:6mm}.nt small{background:#f1e9dc;padding-bottom:1mm;display:inline-block;padding-right:3mm}
.fe{position:absolute;left:20mm;right:20mm;top:46mm}.fe h2{font-size:62pt;line-height:1.3;transform:skewX(-5deg);transform-origin:left bottom;margin-bottom:12mm}.fe h2 span{font-size:18pt;color:#ec5046}.li{font:400 17pt/1.36 An;border-left:1.6mm solid #d8322b;padding:0 0 0 6mm;margin-bottom:7mm}.rs{margin-top:13mm;border-top:1pt solid #d8322b88;padding-top:7mm;font-size:13.4pt;line-height:1.5}.big{font:400 22pt/1.42 An}

.ap .in{padding-top:14mm}.ah{display:flex;justify-content:space-between;background:#140c0b;color:#f3e8d6;margin:0 0 6mm;padding:3mm 5mm;font:700 10.5pt/1 BC;letter-spacing:.16em;text-transform:uppercase}.ah span:first-child{color:#ff6157}
.at{font-size:29pt;line-height:1.24;color:#b8231f;transform:skewX(-5deg);transform-origin:left bottom;margin-bottom:4mm}
.ak{font-size:13.5pt;margin:5.6mm 0 2.2mm}.at+.ak{margin-top:0}.cx{font-size:11.8pt;line-height:1.52}
.wd{display:grid;grid-template-columns:48mm 1fr;gap:6mm;border-top:.7pt solid #b8231f66;padding:3.2mm 0;align-items:start}.wo b{display:block;font:600 16pt/1.3 Gr;color:#b8231f}.wo b.he{font:600 21pt/1.3 He;direction:rtl;text-align:left}.wo i{display:block;font-weight:600;font-style:normal;font-size:10.6pt;margin:.4mm 0 1mm}.wo span{font:700 9.6pt/1.35 BC;letter-spacing:.05em;color:#7a5a50;display:block}
.wd p{font-size:11.5pt;line-height:1.46}.ws{font-weight:700;margin-bottom:.8mm}
.es{display:grid;grid-template-columns:42mm 1fr;gap:4mm;padding:1.5mm 0;border-top:.5pt solid #b8231f40;font-size:11.3pt;line-height:1.42}.es b{color:#b8231f}
.dn{background:#140c0b;color:#efe4d2;padding:7mm 8mm;margin-bottom:7mm}.dn small{color:#ec5046}.dn h3{font-size:21pt;margin:2mm 0 2.4mm}.dm{font-size:10.2pt;color:#d9c6b4;display:flex;flex-wrap:wrap;gap:1mm 8mm;margin-bottom:3.4mm}.dm b{color:#ec5046}
ol{padding-left:6.4mm}ol li{margin-bottom:1.6mm;padding-left:1.2mm;font-size:11.8pt;line-height:1.46}ol li::marker{font:400 11.5pt An;color:#d8322b}.am{border-top:.7pt solid #d8322b99;margin-top:3.4mm;padding-top:3.4mm;font-size:11.4pt;font-weight:500}.am b{color:#ec5046}
.mv{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.md{display:flex;gap:4.4mm;align-items:center;border:1pt solid #b8231f66;padding:3.4mm;color:inherit;text-decoration:none}.qr{width:21mm;flex:none;background:#fff;padding:1.6mm;line-height:0}.qr svg{width:100%;height:auto}.md b{display:block;font-size:10.7pt;line-height:1.28;margin:1.4mm 0 .8mm}.md em{font-style:normal;font-size:9.4pt;color:#7a5a50;line-height:1.3;display:block}.md small{font-size:9pt}
.ib{margin-bottom:3mm}.ib p,.cu p{font-size:10.9pt;line-height:1.42;margin-top:1.4mm}.ip{display:flex;gap:4mm;border-top:.7pt solid #b8231f66;padding:2.6mm 0}.ip>b{font:400 22pt/1 An;color:#b8231f;width:7mm;flex:none}.ip h4{font-size:11.6pt;line-height:1.24;margin-bottom:.8mm}.ip p{font-size:10.7pt;line-height:1.4;margin-top:.6mm}.ip strong{color:#b8231f}
.cu{background:#140c0b;color:#efe4d2;padding:4mm 5mm;margin:1.5mm 0 4mm}.cu small{color:#ec5046}.ig{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.ap5 .ip p{font-size:10pt}.ap5 .ip{padding:1.8mm 0}
.ft2{font-size:9.6pt;line-height:1.5}
.kc{margin:-3mm 0 6mm}.or{display:flex;gap:6mm;margin-bottom:5mm;font-size:12pt}.or>b{font:400 30pt/1 An;color:#b8231f;width:10mm;flex:none}
.dc{position:absolute;left:20mm;right:20mm;top:112mm}.dc p{font:400 25pt/1.45 An}.dc h2{font-size:38pt;color:#ec4238;margin-top:6mm}.vf{position:absolute;left:20mm;right:20mm;bottom:18mm;border-top:1pt solid #d8322b88;padding-top:6mm}.vf p{font:700 13pt/1.45 BC;letter-spacing:.05em}.vf img{width:36mm;margin-top:8mm}
"""
open('livro/livro2.html','w').write(f"<!doctype html><html lang=pt-BR><meta charset=utf-8><title>Uma Geração com Propósito — 18 sermões | Arena Jovem</title><style>{css}</style><body>{''.join(pg)}</body></html>");print(num[0],'páginas')
