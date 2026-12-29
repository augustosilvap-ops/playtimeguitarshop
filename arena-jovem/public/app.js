// Núcleo: dados salvos no aparelho, navegação, jornada, palavra, quiz individual, artes.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const got = l => esc(l).replace(/\*(.)/g, '<i class="g">$1</i>');           // "*Acaso" vira capitular gótica
const got1 = p => `<i class="g">${esc(p[0])}</i>${esc(p.slice(1))}`;
const mist = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const app = $('#app'), NOART = !!window.claude?.use;                       // dentro do Claude é a prévia
let API = false, sair = null, avT;

/* ---------- memória do aparelho ---------- */
const CH = 'arena-jovem-v1';
let S = { prog: {}, fase: {}, rot: {}, hist: [], eqs: ['Fogo', 'Água', 'Vento', 'Rocha'], salas: [], lider: NOART };
try { S = { ...S, ...JSON.parse(localStorage.getItem(CH) || '{}') } } catch { }
const salvar = () => { try { localStorage.setItem(CH, JSON.stringify(S)) } catch { } };
const P = n => S.prog[n] ??= { q: 0, lido: [], mis: '', ok: 0, mem: 0 };
const NIV = [[0, 'Chamado'], [150, 'Alcançado'], [600, 'Cuidado'], [1200, 'Discipulado'], [2000, 'Enviado'], [2800, 'Multiplicador']];
const xpP = p => p.q * 10 + (p.q === 6 ? 20 : 0) + p.lido.length * 5 + (p.ok ? 30 : 0) + (p.mem ? 15 : 0);
const xp = () => Object.values(S.prog).reduce((t, p) => t + xpP(p), 0) + Object.values(S.fase).filter(v => v >= 7).length * 50 + S.salas.length * 20;
const nivel = () => { const x = xp(), i = NIV.findLastIndex(n => x >= n[0]), a = NIV[i], b = NIV[i + 1]; return { x, nome: a[1], prox: b?.[1], falta: b ? b[0] - x : 0, pc: b ? (x - a[0]) / (b[0] - a[0]) * 100 : 100 } };
const feita = n => { const p = P(n); return p.q >= 4 && !!p.ok };
function ganhar(antes, msg) { salvar(); const d = xp() - antes; aviso(d > 0 ? `${msg} +${d} XP` : msg) }
function aviso(t, acao, fn) { const a = $('#aviso'); a.textContent = t; if (acao) { const b = document.createElement('button'); b.textContent = acao; b.onclick = () => { a.className = ''; fn() }; a.append(b) } a.className = 'on'; clearTimeout(avT); avT = setTimeout(() => a.className = '', acao ? 7000 : 3200) }

/* ---------- som ---------- */
let ac; const bip = (f = 880, d = .12, v = .15) => { try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d) } catch { } };

/* ---------- baixar ---------- */
const dlP = NOART ? window.claude.use('downloads').catch(() => null) : null;
const nomeArq = c => 'Arena_Jovem_' + c.replace(/^m\/(capa|som|geral)?\/?/, '').replace(/\//g, '_');
async function entregar(blob, nome) {
  if (NOART) { const d = await dlP; if (!d) return aviso('Aqui não dá para baixar. Abra como dono da página.'); try { await d.save({ filename: nome, data: blob }) } catch { aviso('O download não foi feito.') } return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
}
const pegar = async u => { const r = await fetch(u); if (!r.ok) throw 0; return r.blob() };
async function baixar(lista, nome, bt) {
  const t = bt.textContent; bt.disabled = true;
  try {
    if (lista.length === 1) { bt.textContent = 'Baixando…'; await entregar(await pegar(lista[0]), nome || nomeArq(lista[0])) }
    else { const fs = []; for (const u of lista) { bt.textContent = `Juntando ${fs.length + 1} de ${lista.length}`; fs.push([nomeArq(u), new Uint8Array(await (await pegar(u)).arrayBuffer())]) } await entregar(zip(fs), nome) }
  } catch { aviso('Não consegui baixar. Confira a internet e tente de novo.') }
  bt.disabled = false; bt.textContent = t;
}
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n });
function zip(fs) {                                                          // ZIP sem compressão: as imagens já são comprimidas
  const e = new TextEncoder(), pt = [], dir = []; let off = 0;
  for (const [n, d] of fs) {
    let c = -1; for (const b of d) c = CRC[(c ^ b) & 255] ^ (c >>> 8); c = (c ^ -1) >>> 0;
    const nm = e.encode(n), cab = (sig, ex) => { const v = new DataView(new ArrayBuffer(ex ? 46 : 30)); let p = 0; const w = (x, s) => { s === 2 ? v.setUint16(p, x, true) : v.setUint32(p, x, true); p += s }; w(sig, 4); if (ex) w(20, 2); w(20, 2); w(2048, 2); w(0, 2); w(0, 2); w(33, 2); w(c, 4); w(d.length, 4); w(d.length, 4); w(nm.length, 2); w(0, 2); if (ex) { w(0, 2); w(0, 2); w(0, 2); w(0, 4); w(off, 4) } return new Uint8Array(v.buffer) };
    dir.push(cab(0x02014b50, 1), nm); const h = cab(0x04034b50); pt.push(h, nm, d); off += h.length + nm.length + d.length;
  }
  const t = dir.reduce((a, b) => a + b.length, 0), v = new DataView(new ArrayBuffer(22)); v.setUint32(0, 0x06054b50, true); v.setUint16(8, fs.length, true); v.setUint16(10, fs.length, true); v.setUint32(12, t, true); v.setUint32(16, off, true);
  return new Blob([...pt, ...dir, v], { type: 'application/zip' });
}

/* ---------- telas ---------- */
const NAV = [['inicio', 'Jornada'], ['aovivo', 'Ao vivo'], ['ranking', 'Ranking'], ['kit', 'Kit']];
const tit = (s, t = 'h1') => `<${t}>${s.lin.map(got).join('<br>')}</${t}>`;
const biblia = r => 'https://www.google.com/search?q=' + encodeURIComponent(r + ' bíblia');
const ext = 'target="_blank" rel="noopener"';

function inicio() {
  const n = nivel(), px = D.ser.find(s => !feita(s.n)) || D.ser[0];
  app.innerHTML = `<section class="heroi"><h1>Uma <i class="g">G</i>eração<br>com <i class="g">P</i>ropósito</h1>
  <div><div class="nivel"><span class="an" style="font-size:24px">${n.nome}</span><div class="barra" role="img" aria-label="${Math.round(n.pc)}% até o próximo nível"><i style="width:${n.pc}%"></i></div><small>${n.x} XP</small></div>
  <div class="lin"><a class="bt" href="#p${px.n}">${n.x ? 'Continuar' : 'Começar'}: palavra ${px.n}</a><a class="bt sec" href="#jogar">Entrar no jogo ao vivo</a>${n.prox ? `<small>Faltam ${n.falta} XP para ${n.prox}</small>` : ''}</div></div></section>`
    + D.fases.map((f, i) => {
      const l = D.ser.filter(s => s.fase === i), ok = S.fase[i] >= 7;
      return `<section class="faixa ${i % 2 ? 'papel' : ''}"><div class="fase-cab"><h2>${got1(f.nome)}</h2><p>${esc(f.verdade[0].toUpperCase() + f.verdade.slice(1))}</p></div>
      <div class="murais" style="--c:${l.length > 4 ? 6 : 4}">${l.map(s => { const p = P(s.n); return `<a class="cartaz ${feita(s.n) ? 'feita' : ''}" href="#p${s.n}" style="background-image:url(m/capa/${s.n}.jpg)"><span class="no an">${s.n}</span><h3>${esc(s.nome)}</h3><small>${esc(s.ref)}</small><span class="pts" role="img" aria-label="Quiz ${p.q} de 6, leituras ${p.lido.length}, missão ${p.ok ? 'feita' : 'aberta'}"><i class="${p.q >= 4 ? 'v' : ''}"></i><i class="${p.lido.length >= 3 ? 'v' : ''}"></i><i class="${p.ok ? 'v' : ''}"></i></span></a>` }).join('')}</div>
      <div class="lin" style="margin-top:20px"><a class="bt ${ok ? 'sec' : ''}" href="#fase${i + 1}">${ok ? 'Refazer o desafio da fase' : 'Desafio da fase: 10 perguntas'}</a><small>${ok ? 'Selo conquistado' : S.fase[i] ? `Melhor resultado: ${S.fase[i]} de 10` : 'Acerte 7 para ganhar o selo'}</small></div></section>`
    }).join('');
}

const ABAS = [['', 'Palavra'], ['quiz', 'Quiz'], ['dinamica', 'Dinâmica'], ['midia', 'Música e vídeo'], ['artes', 'Artes', 1], ['montar', 'Montar a palavra', 1]];
function palavra(n, aba) {
  const s = D.ser[n - 1], f = D.fases[s.fase];
  if (!aba) aba = '';
  app.innerHTML = `<section class="capa ${aba ? 'curta' : ''}" style="background-image:url(m/capa/${n}.jpg)"><small>${esc(f.nome[0] + f.nome.slice(1).toLowerCase())}, palavra ${n} de 18</small>${aba ? `<h1>${s.lin.map(got).join(' ')}</h1>` : `${tit(s)}<p>${esc(s.tema)}</p><a class="ref" href="${biblia(s.ref)}" ${ext}>${esc(s.ref)}</a>`}</section>
  <nav class="abas" aria-label="Partes da palavra">${ABAS.filter(a => !a[2] || S.lider || a[0] === aba).map(a => `<a href="#p${n}${a[0] ? '-' + a[0] : ''}" ${a[0] === aba ? 'aria-current="page"' : ''}>${a[1]}</a>`).join('')}</nav><section class="faixa" id="corpo"></section>
  <section class="faixa papel" style="padding-block:26px"><div class="lin" style="justify-content:space-between">${n > 1 ? `<a class="bt sec" href="#p${n - 1}">Palavra ${n - 1}</a>` : '<span></span>'}${n < 18 ? `<a class="bt sec" href="#p${n + 1}">Palavra ${n + 1}</a>` : ''}</div></section>`;
  $('.abas [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  ({ '': abaPalavra, quiz: abaQuiz, dinamica: abaDin, midia: abaMidia, artes: abaArtes, montar: abaMontar }[aba] || abaPalavra)($('#corpo'), s);
}

function abaPalavra(el, s) {
  const p = P(s.n), lei = [[s.ref, 'Texto principal'], ...s.comp.map(c => [c, 'Texto complementar']), ...s.est];
  el.innerHTML = `<div class="duas"><div>${s.pontos.map((q, i) => `<div class="ponto"><b>${i + 1}</b><h3>${esc(q[0])}</h3><p>${esc(q[1])}</p></div>`).join('')}
  <h3 class="t">Conclusão</h3><p>${esc(s.conc)}</p>
  <div class="mis"><h3>Missão da semana</h3><p style="margin-top:10px">${esc(s.desafio)}</p><label for="mis">Seu plano (fica só neste aparelho)<textarea id="mis" maxlength="500">${esc(p.mis)}</textarea></label><button id="cumpri">${p.ok ? 'Missão cumprida. Desmarcar' : 'Cumpri a missão'}</button></div>
  <p class="big">${esc(s.frase)}</p></div>
  <aside><h3 class="t">Contexto</h3><p>${esc(s.ctx)}</p><h3 class="t">No original</h3>${s.pal.map(w => `<div class="pal"><b class="o" lang="${w[2][0] === 'H' ? 'he' : 'el'}">${esc(w[0])}</b><small>${esc(w[1])}, ${esc(w[3])}, Strong ${esc(w[2])}</small><p><b>${esc(w[4])}</b></p><p>${esc(w[5])}</p></div>`).join('')}
  <h3 class="t">Leituras</h3>${lei.map(([r, d], i) => `<div class="lei"><div><a href="${biblia(r)}" ${ext}>${esc(r)}</a><p>${esc(d)}</p></div><button class="chip" data-l="${i}" aria-pressed="${p.lido.includes(i)}">${p.lido.includes(i) ? 'Lido' : 'Marcar lido'}</button></div>`).join('')}</aside></div>`;
  $('#mis').oninput = e => { p.mis = e.target.value; salvar() };
  $('#cumpri').onclick = e => { const a = xp(); p.ok = p.ok ? 0 : 1; e.target.textContent = p.ok ? 'Missão cumprida. Desmarcar' : 'Cumpri a missão'; ganhar(a, p.ok ? 'Missão cumprida!' : 'Missão reaberta.') };
  $$('[data-l]', el).forEach(b => b.onclick = () => { const i = +b.dataset.l, a = xp(), v = !p.lido.includes(i); p.lido = v ? [...p.lido, i] : p.lido.filter(x => x !== i); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Lido' : 'Marcar lido'; ganhar(a, v ? 'Leitura marcada.' : 'Leitura desmarcada.') });
}

/* quiz individual */
const L4 = ['A', 'B', 'C', 'D'];
const botoes = (o, x = '') => `<div class="ops">${o.map((t, i) => `<button class="op" data-a="${i}" ${x}><b>${L4[i]}</b><span>${esc(t)}</span></button>`).join('')}</div>`;
const prep = q => { const o = mist(q.slice(1, 5)); return { p: q[0], o, c: o.indexOf(q[1]), pq: q[5] } };
function jogarQuiz(el, qs, fim) {
  let i = 0, ac_ = 0; const erros = [];
  const passo = () => {
    const q = qs[i];
    el.innerHTML = `<div class="qz"><div class="barra"><i style="width:${i / qs.length * 100}%"></i></div><h2 tabindex="-1">${esc(q.p)}</h2>${botoes(q.o)}<div id="fb" aria-live="polite"></div></div>`;
    $$('.op', el).forEach(b => b.onclick = () => {
      const a = +b.dataset.a, ok = a === q.c; ok ? ac_++ : erros.push(q); bip(ok ? 980 : 180, ok ? .16 : .3);
      $$('.op', el).forEach((x, k) => { x.disabled = true; x.classList.add(k === q.c ? 'cer' : 'apg') });
      $('#fb', el).innerHTML = `<div class="pq pop"><b>${ok ? 'Isso!' : 'Não foi dessa vez'}</b>${esc(q.pq)}</div><div class="lin" style="margin-top:16px"><button id="px">${i + 1 < qs.length ? 'Próxima' : 'Ver resultado'}</button></div>`;
      $('#px', el).onclick = () => { i++; i < qs.length ? passo() : fim(ac_, erros) }; $('#px', el).focus({ preventScroll: true });
      $('#px', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  const tec = e => { if (/^[1-4]$/.test(e.key) && !/INPUT|TEXTAREA/.test(e.target.tagName)) $$('.op', el)[e.key - 1]?.click() };
  addEventListener('keydown', tec); sair = () => removeEventListener('keydown', tec); passo();
}
function resultado(el, ac_, tot, erros, frase, botoes_) {
  el.innerHTML = `<div class="qz"><div class="rel pop">${ac_}<span style="font-size:.4em"> de ${tot}</span></div><p class="big">${frase}</p>${erros.length ? `<h3 class="t">Para revisar</h3>${erros.map(q => `<div class="lei"><div><b>${esc(q.p)}</b><p>${esc(q.o[q.c])}. ${esc(q.pq)}</p></div></div>`).join('')}` : ''}<div class="lin" style="margin-top:22px">${botoes_}</div></div>`;
}
function abaQuiz(el, s) {
  const p = P(s.n);
  const menu = () => {
    el.innerHTML = `<div class="duas"><div><h2>Seis perguntas</h2><p style="margin-top:12px">${p.q ? `Seu melhor resultado: ${p.q} de 6.` : 'Acerte 4 ou mais para avançar na jornada. Gabaritar dá bônus.'}</p><div class="lin"><button id="ir">${p.q ? 'Jogar de novo' : 'Começar'}</button>${S.lider ? `<a class="bt sec" href="#conduzir${s.n}">Jogar com a galera no telão</a>` : '<a class="bt sec" href="#jogar">Entrar no jogo ao vivo</a>'}</div></div><div><h3>Palavra original</h3><p style="margin-top:10px">Ligue as palavras em hebraico e grego ao significado.</p><button class="sec" id="me">${p.mem ? 'Jogar de novo' : 'Jogar'}</button></div></div>`;
    $('#ir').onclick = () => jogarQuiz(el, mist(QUIZ[s.n]).map(prep), (a, er) => {
      const x = xp(); p.q = Math.max(p.q, a);
      resultado(el, a, 6, er, a === 6 ? 'Gabaritou!' : a >= 4 ? 'Mandou bem!' : 'Leia o texto e tente de novo.', `<button id="dn">Voltar</button><a class="bt sec" href="#p${s.n}">Ver a missão da semana</a>`); $('#dn').onclick = menu; ganhar(x, a === 6 ? 'Gabarito!' : 'Quiz concluído.');
    });
    $('#me').onclick = () => memoria(el, s, menu);
  }; menu();
}
function memoria(el, s, volta) {
  const v = new Set(), w = [...s.pal, ...mist(D.ser.filter(x => x.fase === s.fase && x !== s).flatMap(x => x.pal))].filter(x => !v.has(x[1]) && v.add(x[1])).slice(0, 4);
  const a = mist(w), b = mist(w); let sel = null, ac_ = 0;
  el.innerHTML = `<div class="qz"><p>Toque em uma palavra e depois no significado.</p><div class="mem">${a.map((x, i) => `<button class="w" data-w="${w.indexOf(x)}">${esc(x[1])}</button><button data-s="${w.indexOf(b[i])}">${esc(b[i][4])}</button>`).join('')}</div><div class="lin" id="mf" style="margin-top:18px"><button class="sec" id="mv">Voltar</button></div></div>`;
  $('#mv').onclick = volta;
  $$('.mem button', el).forEach(bt => bt.onclick = () => {
    if (bt.dataset.w) { $$('.sel', el).forEach(x => x.classList.remove('sel')); bt.classList.add('sel'); sel = bt; return }
    if (!sel) return aviso('Escolha primeiro a palavra.');
    if (sel.dataset.w === bt.dataset.s) { [sel, bt].forEach(x => { x.className += ' ach'; x.classList.remove('sel'); x.disabled = true }); sel = null; bip(980); if (++ac_ === 4) { const x = xp(); P(s.n).mem = 1; ganhar(x, 'Todas ligadas!'); $('#mf').insertAdjacentHTML('afterbegin', '<p class="big pop" style="margin:0">Todas certas!</p>') } }
    else { bip(180, .25); aviso('Esse não é o par. Tente outro.') }
  });
}
function faseFinal(i) {
  const f = D.fases[i];
  app.innerHTML = `<section class="capa" style="background-image:url(m/capa/f${i + 1}.jpg)"><small>Desafio da fase</small><h1>${got1(f.nome)}</h1></section><section class="faixa" id="corpo"></section>`;
  const el = $('#corpo'), vai = () => jogarQuiz(el, mist(D.ser.filter(s => s.fase === i).flatMap(s => QUIZ[s.n])).slice(0, 10).map(prep), (a, er) => {
    const x = xp(), novo = a >= 7 && !(S.fase[i] >= 7); S.fase[i] = Math.max(S.fase[i] || 0, a);
    resultado(el, a, 10, er, a >= 7 ? 'Selo da fase conquistado!' : 'Faltou pouco. Acerte 7 para o selo.', '<button id="dn">Jogar de novo</button><a class="bt sec" href="#ranking">Ver meus selos</a>'); $('#dn').onclick = vai; ganhar(x, novo ? 'Selo novo!' : 'Desafio concluído.');
  }); vai();
}

/* dinâmica */
function relogio(el, min) {
  let r = min * 60, id = null, fimT = 0; const f = () => { const t = Math.max(0, r); $('.rel', el).textContent = Math.floor(t / 60) + ':' + String(Math.ceil(t) % 60).padStart(2, '0'); $('.rel', el).classList.toggle('zero', t <= 0) };
  el.innerHTML = `<div class="rel" role="timer"></div><div class="lin"><button data-r="go">Iniciar</button><button class="sec" data-r="mais">+1 min</button><button class="sec" data-r="zero">Zerar</button></div>`;
  const bt = $('[data-r=go]', el), para = () => { clearInterval(id); id = null; bt.textContent = 'Iniciar' };
  bt.onclick = () => { if (id) return para(); if (r <= 0) r = min * 60; fimT = Date.now() + r * 1000; bt.textContent = 'Pausar'; bip(660, .05, .02); id = setInterval(() => { if (!el.isConnected) return clearInterval(id); r = Math.ceil((fimT - Date.now()) / 1000); f(); if (r <= 0) { para(); [0, 250, 500].forEach(t => setTimeout(() => bip(880, .2), t)) } }, 200) };
  $('[data-r=mais]', el).onclick = () => { r = Math.max(0, r) + 60; fimT += 60e3; f() }; $('[data-r=zero]', el).onclick = () => { para(); r = min * 60; f() }; f();
}
function abaDin(el, s) {
  const d = s.din;
  el.innerHTML = `<div class="duas"><div><h2>${esc(d.nome)}</h2><p style="margin:12px 0 20px"><b>Material:</b> ${esc(d.mat)}</p><ol class="pas">${d.passos.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol><div class="mis"><h3>Amarre assim</h3><p style="margin:10px 0 0">${esc(d.amarra)}</p></div></div><div><h3>Cronômetro</h3><div id="crono"></div><h3 class="t">Cartas de conversa</h3><button class="carta" id="carta"></button><p class="sm" style="margin-top:10px">Toque na carta para sortear outra pergunta. Boa para célula ou para o fim da palavra.</p></div></div>`;
  relogio($('#crono'), d.min); let k = -1; const c = $('#carta'), vira = () => { k = (k + 1) % s.per.length; c.innerHTML = `<small>Pergunta ${k + 1} de ${s.per.length}</small><span class="pop">${esc(s.per[k])}</span>` }; c.onclick = vira; vira();
}

/* mídia */
const DISCO = v => `<svg viewBox="0 0 84 84" aria-hidden="true">${v ? '<rect width="84" height="84" fill="#d92f2a"/><path d="M32 24l30 18-30 18z" fill="#eee0ce"/>' : '<circle cx="42" cy="42" r="41" fill="#0b0708"/><circle cx="42" cy="42" r="32" fill="none" stroke="#3a2a2a"/><circle cx="42" cy="42" r="25" fill="none" stroke="#3a2a2a"/><circle cx="42" cy="42" r="15" fill="#d92f2a"/><circle cx="42" cy="42" r="3" fill="#eee0ce"/>'}</svg>`;
const linkYT = (m, v) => `<a class="disco" href="https://youtu.be/${m[0]}" ${ext}>${DISCO(v)}<span><b>${esc(m[1])}</b><small>${esc(m[2])}<br>Abrir no YouTube</small></span></a>`;
const TRI = [['abertura-instrumental', 'Trap da abertura, sem voz', '1 min'], ['abertura-com-narracao', 'Abertura com narração', '57 s'], ['loop-pre-culto', 'Trilha para antes do culto', '1 min 50, feita para repetir'], ['contagem-5-min', 'Trilha da contagem', '5 min']];
const trilhas = () => `<div class="midia">${TRI.map(t => `<div class="som"><b>${t[1]}</b><small>${t[2]}</small><audio controls preload="none" src="m/som/${t[0]}.mp3"></audio><button class="sec" data-dl="m/som/${t[0]}.mp3">Baixar MP3</button></div>`).join('')}</div>`;
function abaMidia(el, s) {
  el.innerHTML = `<h2>Louvor desta palavra</h2><p style="margin:12px auto 18px">Músicas de artistas abrem no canal oficial. Para tocar sem internet, use o modo offline do seu aplicativo de música.</p><div class="midia">${s.mus.map(m => linkYT(m)).join('')}</div><h2 style="margin-top:46px;margin-bottom:18px">Vídeo de apoio</h2><div class="midia">${s.vid.map(m => linkYT(m, 1)).join('')}</div><h2 style="margin-top:46px">Trilhas da série</h2><p style="margin:12px auto 18px">Feitas para a Arena Jovem, livres para baixar e usar no culto.</p>${trilhas()}`; ligaDl(el);
}
function ligaDl(el) { $$('[data-dl]', el).forEach(b => b.onclick = () => baixar([b.dataset.dl], '', b)); $$('[data-ver]', el).forEach(b => b.onclick = () => ampliar(b.dataset.ver)) }
function ampliar(u) { const d = document.createElement('dialog'); d.innerHTML = `<img src="${u}" alt=""><div class="lin"><button data-dl="${u}">Baixar</button><button class="sec" data-f>Fechar</button></div>`; document.body.append(d); ligaDl(d); $('[data-f]', d).onclick = () => d.close(); d.onclick = e => e.target === d && d.close(); d.onclose = () => d.remove(); d.showModal() }
const rot = a => { const t = a.replace(/^(telao|post|story|momento|serie|fase|fim)-/, '').replace(/^(convite|serie|interacao|carrossel)-\d+-/, '').replace(/^\d+-/, '').replace(/-/g, ' '); return { titulo: 'Título', leitura: 'Leitura', desafio: 'Desafio', 'frase final': 'Frase final', convite: 'Convite', frase: 'Frase' }[t] || t[0].toUpperCase() + t.slice(1) };
const grade = (dir, l, alta) => `<div class="artes ${alta ? 'alta' : ''}">${l.map(a => `<div class="arte"><button class="ver" data-ver="m/${dir}/${a}.jpg" aria-label="Ampliar ${esc(rot(a))}"><img loading="lazy" src="m/${dir}/${a}.jpg" alt="${esc(rot(a))}" style="aspect-ratio:${a.startsWith('post') ? '4/5' : a.startsWith('story') ? '9/16' : '16/9'}"></button><button class="sec" data-dl="m/${dir}/${a}.jpg">Baixar ${esc(rot(a).toLowerCase())}</button></div>`).join('')}</div>`;
function abaArtes(el, s) {
  const t = s.art.filter(a => a.startsWith('telao')).sort((a, b) => ORD(a) - ORD(b)), o = s.art.filter(a => !a.startsWith('telao'));
  el.innerHTML = `<div class="lin" style="justify-content:space-between;margin-bottom:22px"><h2>Telão</h2><button id="tudo">Baixar as ${s.art.length} artes em ZIP</button></div>${grade('p' + s.n, t)}<h2 style="margin:46px auto 22px">Feed e stories</h2>${grade('p' + s.n, o, 1)}`; ligaDl(el);
  $('#tudo').onclick = e => baixar(s.art.map(a => `m/p${s.n}/${a}.jpg`), `Arena_Jovem_Palavra_${s.n}.zip`, e.target);
}
const ORD = a => /titulo/.test(a) ? 0 : /leitura/.test(a) ? 1 : /ponto/.test(a) ? 1 + +a.slice(-1) : /desafio/.test(a) ? 8 : 9;
function kit() {
  const g = k => D.geral.filter(a => a.startsWith(k + '-')), B = [['Momentos do culto', 'momento'], ['Arte da série', 'serie'], ['Aberturas de fase', 'fase'], ['Declaração final', 'fim'], ['Posts da série', 'post', 1], ['Stories da série', 'story', 1]];
  app.innerHTML = `<section class="faixa"><div class="duas"><div><h1 style="margin-bottom:16px">Kit do <i class="g">C</i>ulto</h1><video controls preload="none" poster="m/capa/heroi.jpg" src="m/abertura.mp4" style="width:100%;aspect-ratio:16/9;background:#000"></video></div><div><h3>Vídeo de abertura</h3><p style="margin:10px 0 16px">Versão leve, para ver e mandar no WhatsApp. No telão, use o arquivo em Full HD que está com a liderança.</p><button data-dl="m/abertura.mp4">Baixar vídeo leve</button></div></div></section><section class="faixa papel"><h2 style="margin-bottom:20px">Trilhas</h2>${trilhas()}</section>`
    + B.map(([t, k, al], i) => `<section class="faixa ${i % 2 ? 'papel' : ''}"><div class="lin" style="justify-content:space-between;margin-bottom:22px"><h2>${t}</h2><button class="sec" data-z="${k}">Baixar todas em ZIP</button></div>${grade('geral', g(k), al)}</section>`).join('');
  ligaDl(app); $$('[data-z]').forEach(b => b.onclick = () => baixar(g(b.dataset.z).map(a => `m/geral/${a}.jpg`), `Arena_Jovem_${b.dataset.z}.zip`, b));
}

/* rotas */
function rota() {
  if (sair) { sair(); sair = null } document.body.style.overflow = '';
  const h = location.hash.slice(1) || 'inicio'; let m, atual = 'inicio';
  if (m = h.match(/^p(\d+)(?:-(\w+))?$/)) D.ser[m[1] - 1] ? palavra(+m[1], m[2]) : inicio();
  else if (m = h.match(/^fase([1-4])$/)) faseFinal(m[1] - 1);
  else if (m = h.match(/^jogar(?:-(\w{4}))?$/)) { jogar(m[1]); atual = 'aovivo' }
  else if (h === 'aovivo') { aoVivo(); atual = h }
  else if (m = h.match(/^conduzir(\d*)$/)) { conduzir(+m[1]); atual = 'aovivo' }
  else if (h === 'ranking') { ranking(); atual = h }
  else if (h === 'kit') { kit(); atual = h }
  else if (m = h.match(/^(apresentar|pulpito)(\d+)$/)) D.ser[m[2] - 1] ? (m[1] === 'pulpito' ? pulpito : apresentar)(D.ser[m[2] - 1]) : inicio();
  else inicio();
  $('#nav').innerHTML = NAV.map(([k, t]) => `<a href="#${k}" ${k === atual ? 'aria-current="page"' : ''}>${t}</a>`).join('');
}
let ultima = '';
function navegar() { const b = location.hash.split('-')[0], mesma = b === ultima && /^#p\d/.test(b); const y = scrollY; ultima = b; rota(); if (mesma) { const a = $('.abas'); scrollTo(0, 0) } else scrollTo(0, 0) }
async function iniciar() {
  const b = $('#lider'), pinta = () => b.setAttribute('aria-pressed', !!S.lider);
  b.onclick = () => { S.lider = !S.lider; salvar(); pinta(); rota(); aviso(S.lider ? 'Modo líder ligado: artes, roteiro e condução do jogo.' : 'Modo líder desligado.') }; pinta();
  addEventListener('hashchange', navegar); navegar();
  if (!NOART) { try { const r = await fetch('/api/temporada'); API = r.ok && (await r.json()).on === 1 } catch { } if (API && /^#(aovivo|ranking|conduzir|jogar)/.test(location.hash)) rota() }
}
