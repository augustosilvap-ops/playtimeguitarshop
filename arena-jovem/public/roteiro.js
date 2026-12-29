// Montar a palavra: roteiro em blocos, modo telão e modo púlpito.
function catalogo(s) {
  const p = `m/p${s.n}/telao-`, g = 'm/geral/', c = {
    boas: ['Boas-vindas', 2, g + 'momento-01-bem-vindo-ao-arena.jpg'], abre: ['Vídeo de abertura', 1, '', '', 'video'], louvor: ['Louvor: ' + s.mus.map(m => m[1]).join(', '), 10, g + 'momento-02-louvor.jpg'], oracao: ['Oração', 3, g + 'momento-04-oracao.jpg'],
    din: ['Dinâmica: ' + s.din.nome, s.din.min, '', s.din.passos.join('\n') + '\n\nAmarre assim: ' + s.din.amarra, 'din'],
    tit: ['Título da palavra', 1, p + 'titulo.jpg', s.tema], lei: ['Leitura: ' + s.ref, 3, p + 'leitura.jpg', s.ctx], quiz: ['Quiz ao vivo', 7, '', 'Abra o jogo no telão e chame as equipes.', 'quiz'],
    vid: ['Vídeo: ' + s.vid[0][1], +(s.vid[0][2].match(/(\d+) min/)?.[1] || 6), '', '', 'yt'], des: ['Desafio da semana', 2, p + 'desafio.jpg', s.desafio], conc: ['Conclusão', 3, p + 'titulo.jpg', s.conc], fra: ['Frase final', 1, p + 'frase-final.jpg', s.frase],
    ape: ['Apelo', 5, g + 'momento-07-decida-por-jesus.jpg'], ofe: ['Oferta', 4, g + 'momento-05-oferta.jpg'], avi: ['Avisos', 3, g + 'momento-06-avisos.jpg'], tchau: ['Até sábado', 1, g + 'momento-09-ate-sabado.jpg'], livre: ['Bloco livre', 5, '', '', 'livre'], ...(s.n === 18 ? { decl: ['Declaração coletiva', 3, g + 'fim-05.jpg'] } : {})
  };
  s.pontos.forEach((x, i) => c['pt' + (i + 1)] = [`Ponto ${i + 1}: ${x[0]}`, 5, `${p}ponto-${i + 1}.jpg`, x[1]]);
  s.per.forEach((x, i) => c['per' + (i + 1)] = [`Conversa: ${x}`, 3, '', x, 'per']);
  return c;
}
const MOD = s => { const pt = s.pontos.map((_, i) => 'pt' + (i + 1)), m = Math.ceil(pt.length / 2); return { Direta: ['tit', 'lei', ...pt, 'conc', 'fra', 'ape'], Dinâmica: ['din', 'tit', 'lei', ...pt, 'des', 'conc', 'fra', 'ape'], Interativa: ['quiz', 'din', 'tit', 'lei', ...pt.slice(0, m), 'per1', ...pt.slice(m), 'vid', 'des', 'conc', 'fra', 'ape'] } };
const novo = (s, k) => ({ k, min: catalogo(s)[k][1], nota: '' });
const roteiro = s => S.rot[s.n] ??= MOD(s).Dinâmica.map(k => novo(s, k));
const nomeB = (c, b) => b.k === 'livre' && b.nota ? b.nota.split('\n')[0].slice(0, 70) : c[b.k][0];

function abaMontar(el, s) {
  const c = catalogo(s), M = MOD(s);
  const des = foco => {
    const r = roteiro(s), tot = r.reduce((t, b) => t + b.min, 0);
    el.innerHTML = `<div class="duas"><div><div class="lin" style="margin-bottom:18px"><b>Modelos prontos</b>${Object.keys(M).map(k => `<button class="chip" data-m="${k}">${k}, ${M[k].reduce((t, x) => t + c[x][1], 0)} min</button>`).join('')}</div><div>${r.map((b, i) => `<div class="bl"><div class="ord"><button data-u="${i}" aria-label="Subir ${esc(nomeB(c, b))}" ${i ? '' : 'disabled'}>▲</button><button data-d="${i}" aria-label="Descer ${esc(nomeB(c, b))}" ${i < r.length - 1 ? '' : 'disabled'}>▼</button></div><b>${esc(nomeB(c, b))}</b><div class="mn"><input type="number" min="0" max="90" id="mn${i}" data-t="${i}" value="${b.min}" aria-label="Minutos"><small>min</small><button class="x" data-x="${i}" aria-label="Tirar ${esc(nomeB(c, b))}">×</button></div><textarea class="nota" id="nt${i}" data-n="${i}" placeholder="Sua anotação, ilustração ou versículo" maxlength="1500">${esc(b.nota)}</textarea></div>`).join('')}</div>
    <div class="lin" style="margin-top:20px;flex-wrap:nowrap"><select id="add" aria-label="Bloco para adicionar">${Object.entries(c).map(([k, v]) => `<option value="${k}">${esc(v[0].slice(0, 80))}</option>`).join('')}</select><button id="ad" style="flex:none">Adicionar</button></div></div>
    <aside class="total"><h3>Tempo total</h3><div class="rel" id="tt">${tot}<span style="font-size:.35em"> min</span></div><div class="partes" id="pp">${r.map(b => `<i style="flex:${b.min || .3}" title="${esc(nomeB(c, b))}"></i>`).join('')}</div><div style="display:grid;gap:12px"><a class="bt" href="#apresentar${s.n}">Apresentar no telão</a><a class="bt osso" href="#pulpito${s.n}">Abrir no meu celular (púlpito)</a><button class="sec" id="cp">Copiar roteiro em texto</button></div><p class="sm" style="margin-top:14px">O roteiro fica guardado neste aparelho. Para levar para outro, copie o texto.</p></aside></div>`;
    if (foco) $(foco, el)?.focus({ preventScroll: true });
    const mv = (i, d) => { [r[i], r[i + d]] = [r[i + d], r[i]]; salvar(); des(`[data-${d < 0 ? 'u' : 'd'}="${i + d}"]`) };
    $$('[data-u]', el).forEach(b => b.onclick = () => mv(+b.dataset.u, -1)); $$('[data-d]', el).forEach(b => b.onclick = () => mv(+b.dataset.d, 1));
    $$('[data-x]', el).forEach(b => b.onclick = () => { const i = +b.dataset.x, [t] = r.splice(i, 1); salvar(); des(); aviso('Bloco retirado.', 'Desfazer', () => { r.splice(i, 0, t); salvar(); if (el.isConnected) des() }) });
    $$('[data-t]', el).forEach(b => b.oninput = () => { r[b.dataset.t].min = Math.min(90, Math.max(0, +b.value || 0)); salvar(); $('#tt').firstChild.data = r.reduce((t, x) => t + x.min, 0); $$('#pp i').forEach((x, i) => x.style.flex = r[i].min || .3) });
    $$('[data-n]', el).forEach(b => { const h = () => { b.style.height = '46px'; if (b.value) b.style.height = Math.min(260, b.scrollHeight + 4) + 'px' }; h(); b.oninput = () => { r[b.dataset.n].nota = b.value; salvar(); h() } });
    $$('[data-m]', el).forEach(b => b.onclick = () => { const a = S.rot[s.n]; S.rot[s.n] = M[b.dataset.m].map(k => ({ ...novo(s, k), nota: a.find(x => x.k === k)?.nota || '' })); salvar(); des(); aviso(`Modelo ${b.dataset.m} aplicado.`, 'Desfazer', () => { S.rot[s.n] = a; salvar(); if (el.isConnected) des() }) });
    $('#ad').onclick = () => { r.push(novo(s, $('#add').value)); salvar(); des(); aviso('Bloco no fim do roteiro. Use as setas para mover.') };
    $('#cp').onclick = async () => { let t = 0; const x = `${s.nome.toUpperCase()}\n${s.ref}\n\n` + r.map(b => { const l = `[${t} min] ${nomeB(c, b)} (${b.min} min)` + (c[b.k][3] ? '\n' + c[b.k][3] : '') + (b.nota ? '\nNota: ' + b.nota : ''); t += b.min; return l }).join('\n\n') + `\n\nTotal: ${t} min`; try { await navigator.clipboard.writeText(x); aviso('Roteiro copiado.') } catch { const d = document.createElement('dialog'); d.innerHTML = '<div style="padding:18px;width:min(90vw,700px)"><p>Selecione e copie:</p><textarea style="height:60vh"></textarea><button style="margin-top:12px">Fechar</button></div>'; $('textarea', d).value = x; $('button', d).onclick = () => d.close(); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); $('textarea', d).select() } };
  }; des();
}

let onde = {};                                                              // lembra em que bloco parou
const acordado = async () => { try { return await navigator.wakeLock?.request('screen') } catch { } };
function slides(s) {
  const c = catalogo(s); return roteiro(s).flatMap((b, i) => {
    const [t, , img, tx, tp] = c[b.k]; if (img) return [{ i, img, t }];
    if (tp === 'video') return [{ i, video: 'm/abertura.mp4' }]; if (tp === 'per') return [{ i, h: `<small style="font-size:clamp(20px,2.4vw,38px)">Converse com quem está do seu lado</small><h2 style="text-transform:none">${esc(tx)}</h2>` }];
    if (tp === 'din') return [{ i, h: `<small style="font-size:clamp(20px,2.4vw,38px)">Dinâmica</small><h1>${esc(s.din.nome)}</h1>` }, { i, h: `<h2 style="margin-bottom:24px">${esc(s.din.nome)}</h2><div data-crono="${b.min}"></div>` }];
    if (tp === 'quiz') return [{ i, h: `<h1>Quiz <i class="g">A</i>o vivo</h1><p style="font-size:clamp(20px,2vw,32px);margin:18px 0">Chame sua equipe!</p><a class="bt" style="align-self:flex-start;font-size:26px" href="#conduzir${s.n}">Abrir o jogo</a>` }];
    if (tp === 'yt') return [{ i, h: `<h2>${esc(s.vid[0][1])}</h2><p style="font-size:clamp(18px,1.8vw,30px);margin:16px 0">${esc(s.vid[0][2])}</p><a class="bt" style="align-self:flex-start;font-size:26px" href="https://youtu.be/${s.vid[0][0]}" ${ext}>Abrir o vídeo no YouTube</a>` }];
    return [{ i, h: `<h2 style="text-transform:none;white-space:pre-line">${esc(b.nota || t)}</h2>` }];
  });
}
function apresentar(s) {
  const L = slides(s), tl = abreTela(); let k = Math.min(onde['a' + s.n] || 0, L.length - 1), mt; tl.className = 'tela slide'; const lk = acordado();
  const ir = d => { const n = k + d; if (n < 0 || n >= L.length) return; k = n; onde['a' + s.n] = k; des() };
  const des = () => {
    const x = L[k]; tl.style.backgroundImage = x.h ? `linear-gradient(#0b0708b0,#0b0708b0),url(m/capa/heroi.jpg)` : '';
    tl.innerHTML = (x.img ? `<img src="${x.img}" alt="${esc(x.t)}">` : x.video ? `<video src="${x.video}" controls autoplay playsinline></video>` : `<div class="cx">${x.h}</div>`) + `<div class="ctl"><button data-c="-1" aria-label="Anterior">Voltar</button><button data-c="1" aria-label="Próximo">Avançar</button><button data-c="0">Tela cheia</button><a class="bt sec" style="background:#000c" href="#p${s.n}-montar">Sair</a></div>`;
    $$('[data-c]', tl).forEach(b => b.onclick = () => +b.dataset.c ? ir(+b.dataset.c) : cheia()); const cr = $('[data-crono]', tl); if (cr) relogio(cr, +cr.dataset.crono); if (L[k + 1]?.img) new Image().src = L[k + 1].img;
  };
  const tec = e => { if (/INPUT|TEXTAREA|VIDEO/.test(e.target.tagName)) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === ' ' && e.target.tagName !== 'BUTTON' ? 1 : 0); if (d) { e.preventDefault(); ir(d) } else if (e.key === 'f') cheia() };
  const mx = () => { tl.classList.add('mexeu'); clearTimeout(mt); mt = setTimeout(() => tl.classList.remove('mexeu'), 2200) };
  tl.onclick = e => { if (e.target.tagName === 'IMG') ir(e.clientX > innerWidth * .3 ? 1 : -1) }; tl.onmousemove = tl.ontouchstart = mx; addEventListener('keydown', tec);
  sair = () => { removeEventListener('keydown', tec); clearTimeout(mt); lk.then(l => l?.release()) }; des(); mx();
}
function pulpito(s) {
  const c = catalogo(s), r = roteiro(s), tl = abreTela(); let k = Math.min(onde['p' + s.n]?.k || 0, r.length - 1), t0 = onde['p' + s.n]?.t0 || Date.now(), tb = Date.now(); const lk = acordado();
  const m = x => { const a = Math.abs(Math.round(x / 1000)); return (x < 0 ? '-' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0') };
  const des = () => {
    const b = r[k], [, , , tx] = c[b.k]; onde['p' + s.n] = { k, t0 };
    tl.innerHTML = `<div class="lin" style="justify-content:space-between"><div><small>Neste bloco</small><div class="an" id="bk" style="font-size:46px"></div></div><div style="text-align:right"><small>No total, de ${r.reduce((t, x) => t + x.min, 0)} min</small><div class="an" id="gt" style="font-size:30px"></div></div></div><div style="flex:1;overflow:auto;padding:14px 0;font-size:21px;line-height:1.5;max-width:900px;width:100%;margin:auto"><h2 style="font-size:32px;margin-bottom:14px;text-transform:none">${esc(nomeB(c, b))}</h2>${b.nota ? `<p class="pq" style="font-size:21px;white-space:pre-line;margin-bottom:16px">${esc(b.nota)}</p>` : ''}<p style="white-space:pre-line">${esc(tx || '')}</p>${r[k + 1] ? `<p class="sm">Depois: ${esc(nomeB(c, r[k + 1]))}</p>` : ''}</div><div class="pe"><button class="sec" id="an" ${k ? '' : 'disabled'}>Voltar</button><button id="px" style="flex:1" ${k < r.length - 1 ? '' : 'disabled'}>Próximo bloco</button><button class="sec" id="ze">Zerar tempo</button><a class="bt sec" href="#p${s.n}-montar">Sair</a></div>`;
    $('#an').onclick = () => { k--; tb = Date.now(); des() }; $('#px').onclick = () => { k++; tb = Date.now(); des() }; $('#ze').onclick = () => { t0 = tb = Date.now(); des() }; tk();
  };
  const tk = () => { const f = r[k].min * 60e3 - (Date.now() - tb), e = $('#bk'); if (!e) return; e.textContent = m(f); e.style.color = f < 0 ? 'var(--brasa)' : ''; $('#gt').textContent = m(Date.now() - t0) }; const id = setInterval(tk, 500);
  sair = () => { clearInterval(id); lk.then(l => l?.release()) }; des();
}
