// Montar o roteiro, ensaiar, pregar pelo celular, apresentar no telão e baixar em Word.
const CAT = {};                                                             // blocos possíveis: { t: título, min, img, base: texto inicial, tp, z: lugar }
function catalogo(s) {
  if (CAT[s.n]) return CAT[s.n];
  const p = `m/p${s.n}/telao-`, g = 'm/geral/', I = IDEIAS[s.n], b = (t, min, z, o = {}) => ({ t, min, z, base: '', ...o }), c = {
    boas: b('Boas-vindas', 2, 0, { img: g + 'momento-01-bem-vindo-ao-arena.jpg' }), abre: b('Vídeo de abertura da série', 1, 0, { tp: 'video' }), louvor: b('Louvor: ' + s.mus.map(m => m[1]).join(', '), 10, 0, { img: g + 'momento-02-louvor.jpg' }), oracao: b('Oração inicial', 2, 0, { img: g + 'momento-04-oracao.jpg' }),
    gancho: b('Abertura da mensagem', 3, 1, { base: I.ab, img: g + 'serie-00-arte-principal.jpg' }), din: b('Dinâmica: ' + s.din.nome, s.din.min, 1, { tp: 'din', base: `Material: ${s.din.mat}\n\n${s.din.passos.join('\n')}\n\nAmarre assim: ${s.din.amarra}` }),
    tit: b('Título e tema', 1, 2, { img: p + 'titulo.jpg', base: s.tema }), lei: b('Leitura: ' + s.ref, 3, 2, { img: p + 'leitura.jpg', base: s.ctx })
  };
  s.pontos.forEach((x, i) => c['pt' + (i + 1)] = b(`${i + 1}. ${x[0]}`, 5, 3, { img: `${p}ponto-${i + 1}.jpg`, base: x[1] }));
  s.per.forEach((x, i) => c['per' + (i + 1)] = b('Conversa: ' + x, 3, 3, { tp: 'per', per: x }));
  return CAT[s.n] = {
    ...c, vid: b('Vídeo: ' + s.vid[0][1], +(s.vid[0][2].match(/(\d+) min/)?.[1] || 6), 3, { tp: 'yt' }), livre: b('Bloco seu', 5, 3, { tp: 'livre' }), des: b('Desafio da semana', 2, 4, { img: p + 'desafio.jpg', base: s.desafio }), conc: b('Conclusão', 3, 4, { img: p + 'titulo.jpg', base: s.conc }), fra: b('Frase final', 1, 4, { img: p + 'frase-final.jpg', base: s.frase }),
    ape: b('Apelo', 5, 5, { img: g + 'momento-07-decida-por-jesus.jpg', base: I.ape }), ora: b('Oração final', 2, 5, { img: g + 'momento-04-oracao.jpg', base: I.ora }), ...(s.n === 18 ? { decl: b('Declaração da série', 3, 5, { img: g + 'fim-05.jpg' }) } : {}),
    ofe: b('Oferta', 4, 6, { img: g + 'momento-05-oferta.jpg' }), avi: b('Avisos', 3, 6, { img: g + 'momento-06-avisos.jpg' }), tchau: b('Até sábado', 1, 6, { img: g + 'momento-09-ate-sabado.jpg' })
  };
}
const modelos = s => { const pt = s.pontos.map((_, i) => 'pt' + (i + 1)), m = Math.ceil(pt.length / 2); return { 'Só a mensagem': ['gancho', 'tit', 'lei', ...pt, 'conc', 'fra', 'ape', 'ora'], 'Com dinâmica': ['din', 'tit', 'lei', ...pt, 'des', 'conc', 'fra', 'ape', 'ora'], 'Com conversa e vídeo': ['gancho', 'tit', 'lei', ...pt.slice(0, m), 'per1', ...pt.slice(m), 'vid', 'des', 'conc', 'fra', 'ape', 'ora'] } };
const novo = (s, k) => { const c = catalogo(s)[k]; return { k, min: c.min, txt: c.base } };
const padrao = s => modelos(s)['Só a mensagem'].map(k => novo(s, k));
const roteiro = s => { const p = P(s.n), c = catalogo(s); p.rot ??= padrao(s); if (p.rot.some(b => !c[b.k])) p.rot = p.rot.filter(b => c[b.k]); return p.rot };
const nomeB = (s, b) => b.k === 'livre' && b.txt.trim() ? b.txt.trim().split('\n')[0].slice(0, 70) : catalogo(s)[b.k].t;
const inclui = (s, k) => { const r = roteiro(s), c = catalogo(s), z = c[k].z; let i = r.findIndex(b => c[b.k].z > z); if (i < 0) i = r.length; r.splice(i, 0, novo(s, k)); return i };
const temNoRoteiro = (s, k, tx) => roteiro(s).some(b => b.k === k && (!tx || b.txt.includes(tx)));
function levar(s, k, pre = '', tx = '') { const r = roteiro(s); let b = r.find(x => x.k === k); if (!b) b = r[inclui(s, k)]; if (tx && !b.txt.includes(tx)) b.txt = (b.txt.trim() ? b.txt.trimEnd() + '\n\n' : '') + pre + tx; salvar(s.n) }
const soma = r => r.reduce((t, b) => t + b.min, 0), fala = t => { const w = t.trim().split(/\s+/).filter(Boolean).length; return w ? `Texto com ${w} ${w === 1 ? 'palavra' : 'palavras'}, cerca de ${Math.max(1, Math.round(w / 130))} min lendo em voz alta.` : 'Escreva aqui o que você vai falar.' };

function abaMontar(el, s) {
  const c = catalogo(s), M = modelos(s), I = IDEIAS[s.n], aberto = new Set();
  const extras = b => { const i = +b.k.match(/^pt(\d+)/)?.[1]; return i ? [['Ilustração', I.pts[i - 1][0]], ['Aplicação', I.pts[i - 1][1]]] : b.k === 'lei' ? s.pal.map(w => ['No original', `${w[1]}: ${w[4]} ${w[5]}`]) : [] };
  const tempo = () => { const t = soma(roteiro(s)), a = P(s.n).alvo || 45, d = t - a; $('#tt').firstChild.data = t; $('#dif').textContent = d > 0 ? `Passou ${d} min do seu tempo.` : d < 0 ? `Sobram ${-d} min.` : 'Fechou certinho no seu tempo.'; $('#dif').style.color = d > 0 ? 'var(--brasa)' : ''; $('#pp').innerHTML = roteiro(s).map(b => `<i style="flex:${b.min || .3}"></i>`).join('') };
  const alto = t => { t.style.height = 'auto'; t.style.height = Math.max(120, t.scrollHeight + 4) + 'px' };
  const des = foco => {
    const r = roteiro(s), y = scrollY;
    el.innerHTML = `<div class="so-cel"><a class="bt" href="#ensaiar${s.n}">Ensaiar</a><a class="bt osso" href="#pregar${s.n}">Pregar</a></div><div class="duas"><div><div class="lin" style="margin-bottom:18px"><b>Comece por um modelo</b>${Object.keys(M).map(k => `<button class="chip" data-m="${k}">${k}, ${M[k].reduce((t, x) => t + c[x].min, 0)} min</button>`).join('')}</div>
    <div class="lin" style="justify-content:space-between;margin-bottom:12px"><h2>Seu roteiro</h2><button class="chip" id="td">${aberto.size ? 'Fechar todos' : 'Abrir todos'}</button></div>
    ${r.map((b, i) => { const nm = esc(nomeB(s, b)), op = aberto.has(b); return `<div class="bl" id="bl${i}"><div class="cab"><div class="ord"><button data-u="${i}" aria-label="Subir ${nm}" ${i ? '' : 'disabled'}>▲</button><button data-d="${i}" aria-label="Descer ${nm}" ${i < r.length - 1 ? '' : 'disabled'}>▼</button></div><button class="ab" data-o="${i}" aria-expanded="${op}">${nm}<small>${op ? 'Toque para fechar' : esc(b.txt.replace(/\s+/g, ' ').slice(0, 140)) || 'Toque para escrever'}</small></button><div class="mn"><input type="number" inputmode="numeric" min="0" max="90" id="mn${i}" data-t="${i}" value="${b.min}" aria-label="Minutos de ${nm}"><small>min</small><button class="x" data-x="${i}" aria-label="Tirar ${nm}">×</button></div></div>
      ${op ? `<div class="corpo"><textarea id="tx${i}" data-n="${i}" maxlength="9000" aria-label="Texto de ${nm}" placeholder="O que você vai falar aqui">${esc(b.txt)}</textarea><small id="fl${i}">${fala(b.txt)}</small><div class="lin">${extras(b).map(([t, x], j) => b.txt.includes(x) ? '' : `<button class="chip" data-e="${i},${j}">Incluir ${t.toLowerCase()}${t === 'No original' ? ': ' + esc(x.split(':')[0]) : ''}</button>`).join('')}${c[b.k].base && b.txt !== c[b.k].base ? `<button class="chip" data-v="${i}">Voltar ao texto original</button>` : ''}</div></div>` : ''}</div>` }).join('')}
    <div class="lin" style="margin-top:18px;flex-wrap:nowrap"><select id="add" aria-label="Bloco para incluir">${Object.entries(c).map(([k, v]) => `<option value="${k}" ${k === 'livre' ? 'selected' : ''}>${esc(v.t.slice(0, 80))}</option>`).join('')}</select><button id="ad" style="flex:none">Incluir bloco</button></div></div>
    <aside class="total"><h3>Tempo total</h3><div class="rel" id="tt">0<span style="font-size:.35em"> min</span></div><div class="partes" id="pp"></div><div class="alvo"><label for="al">Tenho (min)<input type="number" inputmode="numeric" id="al" min="5" max="180" value="${P(s.n).alvo || 45}"></label><p id="dif"></p></div><div class="pilha"><button class="sec" id="aj">Encaixar os pontos no meu tempo</button><a class="bt" href="#ensaiar${s.n}">Ensaiar com cronômetro</a><a class="bt osso" href="#pregar${s.n}">Pregar pelo celular</a><a class="bt sec" href="#apresentar${s.n}">Abrir no telão</a><button class="sec" id="wd">Baixar em Word</button><button class="sec" id="cp">Copiar o texto</button>${NOART ? '' : '<button class="sec" id="tr">Levar para outro aparelho</button>'}</div><p class="sm sinc" data-sinc>${esc(estado)}</p></aside></div>`;
    tempo(); $$('textarea', el).forEach(alto); scrollTo(0, y); if (foco) $(foco, el)?.focus({ preventScroll: true });
    const G = () => salvar(s.n), mv = (i, d) => { [r[i], r[i + d]] = [r[i + d], r[i]]; G(); des(`[data-${d < 0 ? 'u' : 'd'}="${i + d}"]`) };
    $$('[data-u]', el).forEach(b => b.onclick = () => mv(+b.dataset.u, -1)); $$('[data-d]', el).forEach(b => b.onclick = () => mv(+b.dataset.d, 1));
    $$('[data-o]', el).forEach(b => b.onclick = () => { const x = r[b.dataset.o]; aberto.has(x) ? aberto.delete(x) : aberto.add(x); des(`[data-o="${b.dataset.o}"]`) });
    $('#td').onclick = () => { aberto.size ? aberto.clear() : r.forEach(b => aberto.add(b)); des('#td') };
    $$('[data-x]', el).forEach(b => b.onclick = () => { const i = +b.dataset.x, [t] = r.splice(i, 1); G(); des(); aviso('Bloco retirado.', 'Desfazer', () => { roteiro(s).splice(i, 0, t); G(); if (el.isConnected) des() }) });
    $$('[data-t]', el).forEach(b => b.oninput = () => { r[b.dataset.t].min = Math.min(90, Math.max(0, Math.round(+b.value) || 0)); G(); tempo() });
    $$('[data-n]', el).forEach(b => b.oninput = () => { r[b.dataset.n].txt = b.value; $('#fl' + b.dataset.n).textContent = fala(b.value); alto(b); G() });
    $$('[data-e]', el).forEach(b => b.onclick = () => { const [i, j] = b.dataset.e.split(','), x = r[i], [t, v] = extras(x)[j]; x.txt = (x.txt.trim() ? x.txt.trimEnd() + '\n\n' : '') + `${t}: ${v}`; G(); des('#tx' + i) });
    $$('[data-v]', el).forEach(b => b.onclick = () => { const x = r[b.dataset.v], a = x.txt; x.txt = c[x.k].base; G(); des(); aviso('Texto original de volta.', 'Desfazer', () => { x.txt = a; G(); if (el.isConnected) des() }) });
    $$('[data-m]', el).forEach(b => b.onclick = () => { const a = P(s.n).rot; P(s.n).rot = [...M[b.dataset.m].map(k => a.find(x => x.k === k) || novo(s, k)), ...a.filter(x => x.k === 'livre')]; G(); des(); aviso(`Modelo “${b.dataset.m}” aplicado. Seus textos foram mantidos.`, 'Desfazer', () => { P(s.n).rot = a; G(); if (el.isConnected) des() }) });
    $('#ad').onclick = () => { const i = inclui(s, $('#add').value); aberto.add(roteiro(s)[i]); G(); des(); $('#bl' + i).scrollIntoView({ block: 'center' }); $('#tx' + i).focus({ preventScroll: true }) };
    $('#al').oninput = e => { const v = Math.round(+e.target.value); if (v >= 5 && v <= 180) { P(s.n).alvo = v; G(); tempo() } };
    $('#aj').onclick = () => { const pt = r.filter(b => /^pt/.test(b.k)); if (!pt.length) return aviso('Seu roteiro não tem pontos para ajustar.'); const a = pt.map(b => b.min), livre = (P(s.n).alvo || 45) - soma(r) + soma(pt), cada = Math.max(2, Math.floor(livre / pt.length)), sobra = Math.max(0, livre - cada * pt.length); pt.forEach((b, i) => b.min = cada + (i < sobra ? 1 : 0)); G(); des('#aj'); aviso(livre < 2 * pt.length ? 'Mesmo com 2 min por ponto ainda passa. Tire um bloco.' : `Cada ponto ficou com ${cada}${sobra ? ` ou ${cada + 1}` : ''} min.`, 'Desfazer', () => { pt.forEach((b, i) => b.min = a[i]); G(); if (el.isConnected) des() }) };
    $('#wd').onclick = e => word(s, e.target); $('#cp').onclick = () => copiar(texto(s)); if ($('#tr')) $('#tr').onclick = () => trocar(s);
  }; des();
}
function texto(s) { let t = 0; return `${s.nome.toUpperCase()}\n${s.ref}\n\n` + roteiro(s).map(b => { const l = `[${t} min] ${nomeB(s, b)} (${b.min} min)${b.txt ? '\n' + b.txt : ''}`; t += b.min; return l }).join('\n\n') + `\n\nTotal: ${t} min` }
async function copiar(x) { try { await navigator.clipboard.writeText(x); aviso('Roteiro copiado.') } catch { const d = document.createElement('dialog'); d.innerHTML = '<div style="padding:18px;width:min(90vw,700px)"><p>Selecione e copie:</p><textarea style="height:60vh"></textarea><button style="margin-top:12px">Fechar</button></div>'; $('textarea', d).value = x; $('button', d).onclick = () => d.close(); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); $('textarea', d).select() } }
const ROT = /^(Ilustração|Aplicação|No original|Amarre assim|Material): /;
async function word(s, bt) {                                                // .docx mínimo, com títulos de verdade
  const x = t => esc(t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''), run = (t, b) => `<w:r>${b ? '<w:rPr><w:b/></w:rPr>' : ''}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`, par = (t, st) => { const m = !st && t.match(ROT); return `<w:p>${st ? `<w:pPr><w:pStyle w:val="${st}"/></w:pPr>` : ''}${m ? run(m[0], 1) + run(t.slice(m[0].length)) : run(t)}</w:p>` };
  let t = 0; const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', q = quando(P(s.n).data).split(', ').slice(0, 2).join(', ');
  const corpo = par(s.nome, 'Title') + par(`${s.ref}. Arena Jovem, série Uma Geração com Propósito, palavra ${s.n}.${q ? ' ' + q[0].toUpperCase() + q.slice(1) + '.' : ''}`) + par(`Tempo total: ${soma(roteiro(s))} min`) + roteiro(s).map(b => { const h = par(`${nomeB(s, b)} (${b.min} min, começa em ${t} min)`, 'Heading1'); t += b.min; return h + b.txt.split('\n').filter(l => l.trim()).map(l => par(l)).join('') }).join('');
  const est = (id, nm, sz, ant) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${nm}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="${ant}" w:after="100"/>${id === 'Heading1' ? '<w:outlineLvl w:val="0"/>' : ''}</w:pPr><w:rPr><w:b/><w:color w:val="A51F1C"/><w:sz w:val="${sz}"/></w:rPr></w:style>`, X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', e = new TextEncoder();
  const f = { '[Content_Types].xml': '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>', '_rels/.rels': '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>', 'word/_rels/document.xml.rels': '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    'word/styles.xml': `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="26"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${est('Title', 'Title', 48, 0)}${est('Heading1', 'heading 1', 32, 340)}</w:styles>`,
    'word/document.xml': `<w:document ${NS}><w:body>${corpo}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="600" w:footer="600" w:gutter="0"/></w:sectPr></w:body></w:document>` };
  bt.disabled = true; await entregar(zip(Object.entries(f).map(([n, v]) => [n, e.encode(X + v)]), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'), `Arena_Jovem_Roteiro_Palavra_${s.n}.docx`); bt.disabled = false;
}

/* ---------- telas cheias ---------- */
const onde = {};                                                            // lembra em que bloco parou
const abreTela = () => { document.body.style.overflow = 'hidden'; app.innerHTML = '<div class="tela" id="tl"></div>'; return $('#tl') };
const acordado = async () => { try { return await navigator.wakeLock?.request('screen') } catch { } };
function cheia() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => aviso('Use a tecla F11 para tela cheia.')) }
function slides(s) {                                                        // o texto do pregador nunca aparece no telão, só o título do bloco livre
  const c = catalogo(s), pq = 'style="font-size:clamp(20px,2.4vw,38px)"'; return roteiro(s).flatMap(b => {
    const x = c[b.k]; if (x.img) return [{ img: x.img, t: x.t }]; if (x.tp === 'video') return [{ video: 'm/abertura.mp4' }];
    if (x.tp === 'per') return [{ h: `<small ${pq}>Converse com quem está do seu lado</small><h2 style="text-transform:none">${esc(x.per)}</h2>` }];
    if (x.tp === 'din') return [{ h: `<small ${pq}>Dinâmica</small><h1>${esc(s.din.nome)}</h1>` }, { h: `<h2 style="margin-bottom:24px">${esc(s.din.nome)}</h2><div data-crono="${b.min}"></div>` }];
    if (x.tp === 'yt') return [{ h: `<h2>${esc(s.vid[0][1])}</h2><p style="font-size:clamp(18px,1.8vw,30px);margin:16px 0">${esc(s.vid[0][2])}</p><a class="bt" style="align-self:flex-start;font-size:26px" href="https://youtu.be/${s.vid[0][0]}" ${ext}>Abrir o vídeo no YouTube</a>` }];
    return [{ h: b.txt.trim() ? `<h2 style="text-transform:none">${esc(nomeB(s, b))}</h2>` : `<h1><i class="g">A</i>rena Jovem</h1>` }];
  });
}
function apresentar(s) {
  const L = slides(s), tl = abreTela(); let k = Math.min(onde['a' + s.n] || 0, Math.max(0, L.length - 1)), mt; tl.className = 'tela slide'; const lk = acordado(); if (!L.length) { location.hash = `p${s.n}-montar`; return }
  const ir = d => { const n = k + d; if (n < 0 || n >= L.length) return; k = n; onde['a' + s.n] = k; des() };
  const des = () => {
    const x = L[k]; tl.style.backgroundImage = x.h ? 'linear-gradient(#0b0708b0,#0b0708b0),url(m/capa/heroi.jpg)' : '';
    tl.innerHTML = (x.img ? `<img data-arte="${x.img}" alt="${esc(x.t)}">` : x.video ? `<video src="${x.video}" controls autoplay playsinline></video>` : `<div class="cx">${x.h}</div>`) + `<div class="ctl"><button data-c="-1">Voltar</button><button data-c="1">Avançar</button><button data-c="0">Tela cheia</button><a class="bt sec" style="background:#000c" href="#p${s.n}-montar">Sair</a></div>`;
    $$('[data-c]', tl).forEach(b => b.onclick = () => +b.dataset.c ? ir(+b.dataset.c) : cheia()); const cr = $('[data-crono]', tl); if (cr) relogio(cr, +cr.dataset.crono); if (L[k + 1]?.img) fetch(L[k + 1].img).catch(() => 0);
  };
  const tec = e => { if (/INPUT|TEXTAREA|VIDEO/.test(e.target.tagName)) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === ' ' && e.target.tagName !== 'BUTTON' ? 1 : 0); if (d) { e.preventDefault(); ir(d) } else if (e.key === 'f') cheia() };
  const mx = () => { tl.classList.add('mexeu'); clearTimeout(mt); mt = setTimeout(() => tl.classList.remove('mexeu'), 2200) };
  tl.onclick = e => { if (e.target.tagName === 'IMG') ir(e.clientX > innerWidth * .3 ? 1 : -1) }; tl.onmousemove = tl.ontouchstart = mx; addEventListener('keydown', tec);
  sair = () => { removeEventListener('keydown', tec); clearTimeout(mt); lk.then(l => l?.release()) }; des(); mx();
}
const mmss = x => { const a = Math.abs(Math.round(x / 1000)); return (x < 0 && a ? '-' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0') };
function pulpito(s, ens) {
  const r = roteiro(s), tl = abreTela(), ch = (ens ? 'e' : 'p') + s.n; if (!r.length) { location.hash = `p${s.n}-montar`; return }
  const o = onde[ch] ??= { k: 0, t0: Date.now(), tb: Date.now(), g: [] }; if (o.k >= r.length) o.k = 0; let fim = false; const lk = acordado(); tl.className = 'tela pul'; tl.style.setProperty('--fz', S.fz + 'px');
  const ir = d => { const n = o.k + d; if (n < 0) return; o.g[o.k] = (o.g[o.k] || 0) + Date.now() - o.tb; o.tb = Date.now(); if (n >= r.length) return ens ? resumo() : 0; o.k = n; des() };
  const antes = k => r.slice(0, k).reduce((t, b) => t + b.min, 0) * 60e3;
  const des = () => {
    const b = r[o.k], ult = o.k === r.length - 1;
    tl.innerHTML = `<div class="rlg"><div><small>Neste bloco</small><div class="an" id="bk"></div></div><div><small id="rt"></small></div><div><small>Total de ${soma(r)} min</small><div class="an mini" id="gt"></div></div></div>
    <div class="rol pop" tabindex="0"><h2>${esc(nomeB(s, b))}</h2>${b.txt.split('\n').filter(l => l.trim()).map(l => { const m = l.match(ROT); return `<p>${m ? `<b>${m[0]}</b>${esc(l.slice(m[0].length))}` : esc(l)}</p>` }).join('')}${ult ? '' : `<p class="sm">Depois: ${esc(nomeB(s, r[o.k + 1]))}</p>`}</div>
    <div class="pe"><button class="sec" id="an" ${o.k ? '' : 'disabled'}>Voltar</button><button id="px" style="flex:1" ${ult && !ens ? 'disabled' : ''}>${!ult ? 'Próximo bloco' : ens ? 'Terminar ensaio' : 'Último bloco'}</button><button class="sec" id="fm" aria-label="Diminuir a letra">A-</button><button class="sec" id="fp" aria-label="Aumentar a letra">A+</button><button class="sec" id="ze">Zerar</button><a class="bt sec" href="#p${s.n}-montar">Sair</a></div>`;
    $('#an').onclick = () => ir(-1); $('#px').onclick = () => ir(1); $('#ze').onclick = () => { o.k = 0; o.g = []; o.t0 = o.tb = Date.now(); des() };
    const fz = d => { S.fz = Math.min(40, Math.max(18, S.fz + d)); salvar(); tl.style.setProperty('--fz', S.fz + 'px') }; $('#fm').onclick = () => fz(-2); $('#fp').onclick = () => fz(2); tk();
  };
  const tk = () => { const e = $('#bk'); if (!e || fim) return; const g = Date.now() - o.tb + (o.g[o.k] || 0), f = r[o.k].min * 60e3 - g, atr = Date.now() - o.t0 - antes(o.k + 1), a = Math.floor(atr / 60e3); e.textContent = mmss(f); e.style.color = f < 0 ? 'var(--brasa)' : ''; $('#gt').textContent = mmss(Date.now() - o.t0); $('#rt').textContent = a >= 1 ? `${a} min atrasado` : 'No tempo'; $('#rt').style.color = a >= 1 ? 'var(--brasa)' : '' };
  const resumo = () => {
    fim = true; const g = r.map((_, i) => o.g[i] || 0), t = g.reduce((a, b) => a + b, 0), d = t - soma(r) * 60e3; marcar(s.n, 'ens'); delete onde[ch];
    tl.innerHTML = `<div class="rol"><h2>Ensaio de ${mmss(t)}</h2><p>${Math.abs(d) < 60e3 ? 'Ficou no tempo planejado.' : d > 0 ? `Passou ${mmss(d)} do planejado.` : `Sobraram ${mmss(-d)} do planejado.`}</p><table class="tab"><thead><tr><th>Bloco</th><th>Plano</th><th>Ensaio</th></tr></thead><tbody>${r.map((b, i) => `<tr><td>${esc(nomeB(s, b))}</td><td>${b.min}:00</td><td ${g[i] > b.min * 60e3 + 30e3 ? 'style="color:var(--brasa)"' : ''}>${mmss(g[i])}</td></tr>`).join('')}</tbody></table></div><div class="pe"><button id="ut" style="flex:1">Usar estes tempos no roteiro</button><button class="sec" id="dn">Ensaiar de novo</button><a class="bt sec" href="#p${s.n}-montar">Voltar ao roteiro</a></div>`;
    $('#dn').onclick = () => pulpito0(); $('#ut').onclick = () => { r.forEach((b, i) => b.min = Math.min(90, Math.max(1, Math.round(g[i] / 60e3)))); salvar(s.n); location.hash = `p${s.n}-montar`; aviso('Tempos do ensaio no roteiro.') };
  };
  const pulpito0 = () => { sair?.(); pulpito(s, ens) };
  const tec = e => { if (fim || e.target.tagName === 'BUTTON' && e.key === ' ') return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); ir(d) } }; addEventListener('keydown', tec);
  const id = setInterval(tk, 500); sair = () => { clearInterval(id); removeEventListener('keydown', tec); lk.then(l => l?.release()) }; des();
}
