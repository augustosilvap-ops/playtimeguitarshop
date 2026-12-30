// Núcleo: dados do pregador (aparelho e conta), navegação, estudo, ideias, dinâmica, mídia e artes.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app'), NOART = !!window.claude?.use;                       // dentro do Claude
let sair = null, avT;

/* ---------- dados do pregador ---------- */
// S.ser[n] = { rot:[{k,min,txt}], prep:[ids], lido:[referências], data:'AAAA-MM-DD', alvo:min, t:última mudança }
const CH = SERIE.guarda, guarda = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : localStorage.setItem(k, JSON.stringify(v)) } catch { return null } };
const S = { ser: {}, fz: 22, ...guarda(CH) };
const P = n => S.ser[n] ??= { prep: [], lido: [], data: CAL[n] || '', alvo: 45, t: 0 };
let nuvem = null, estado = 'Salvo neste aparelho.'; const fila = {};
function salvar(n) { if (n) { P(n).t = Date.now(); subir(n) } guarda(CH, S) }
const dizer = t => { estado = t; $$('[data-sinc]').forEach(e => e.textContent = t) };
function subir(n, ja) {                                                     // uma gravação por vez em cada palavra
  if (!nuvem) return; const f = fila[n] ??= {}; clearTimeout(f.t); if (!ja) dizer('Salvando…');
  f.t = setTimeout(async () => {
    if (f.oc) { f.de = 1; return } f.oc = 1;
    try { await nuvem.doc('p' + n).set(JSON.parse(JSON.stringify(P(n)))); dizer('Salvo na sua conta. Abra em outro aparelho para continuar.') }
    catch { dizer('Salvo neste aparelho. A conta não respondeu agora.') }
    f.oc = 0; if (f.de) { f.de = 0; subir(n) }
  }, ja ? 0 : 1200);
}
async function conta() {                                                    // área privada de cada pessoa dentro do artefato
  if (!NOART) return;
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = db && await user?.id(); if (!id) return;
    const col = db.collection('data/users/' + id);
    col.onSnapshot(sn => {
      if (sn.metadata.fromCache) return; const veio = {}, usar = [], at = +(location.hash.match(/\d+/)?.[0] || 0);
      const ocupado = /^#(pregar|ensaiar|apresentar)/.test(location.hash) || /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
      sn.docs.forEach(d => {
        const n = +d.id.slice(1), x = d.data(); if (!D.ser[n - 1] || !x) return; veio[n] = x.t || 0; if (veio[n] <= P(n).t) return;
        const por = () => { S.ser[n] = { ...P(n), ...JSON.parse(JSON.stringify(x)) }; guarda(CH, S) };
        if (n === at && ocupado) aviso('Esta palavra mudou em outro aparelho.', 'Atualizar', () => { por(); rota() }); else { por(); usar.push(n) }    // não troca o texto debaixo de quem está escrevendo ou pregando
      });
      const prim = !nuvem; nuvem = col; if (prim) { for (const n in S.ser) if (P(n).t > (veio[n] || 0)) subir(+n, 1); dizer('Salvo na sua conta. Abra em outro aparelho para continuar.') }
      if (usar.length && !ocupado && (!at || usar.includes(at))) rota();
    }, () => { nuvem = null; dizer('Salvo neste aparelho. A conta não respondeu agora.') });
  } catch { }
}
const PASSOS = [['ler', 'Li o texto em oração'], ['ctx', 'Estudei o contexto'], ['rot', 'Montei o roteiro'], ['ens', 'Ensaiei em voz alta'], ['art', 'Separei artes e músicas'], ['eq', 'Combinei com louvor e mídia']];
const feitos = n => S.ser[n]?.prep.length || 0, comecou = n => !!S.ser[n]?.t, status = n => feitos(n) === PASSOS.length ? 'Pronta' : comecou(n) ? 'Em preparo' : '';
const marcar = (n, k, v = true) => { const p = P(n); p.prep = p.prep.filter(x => x !== k); if (v) p.prep.push(k); salvar(n) };
const dia = d => { const [a, m, x] = (d || '').split('-').map(Number); return a ? new Date(a, m - 1, x) : null };
const falta = d => { const x = dia(d); if (!x) return null; const h = new Date(); h.setHours(0, 0, 0, 0); return Math.round((x - h) / 864e5) };
const quando = d => { const f = falta(d); return f === null ? '' : dia(d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }) + (f < 0 ? '' : f === 0 ? ', é hoje' : f === 1 ? ', é amanhã' : `, faltam ${f} dias`) };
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
// Vídeo grande pode vir em partes (PARTES), por causa do limite por arquivo da hospedagem: aqui elas viram um arquivo só.
const pegar = async (u, anda) => {
  const um = async x => { const r = await fetch(x); if (!r.ok) throw 0; return r.blob() }, n = window.PARTES?.[u]; if (!n) return um(u);
  const l = []; for (let i = 1; i <= n; i++) { anda?.(i, n); l.push(await um(u.replace('.mp4', `_parte${i}.mp4`))) } return new Blob(l, { type: 'video/mp4' });
};
async function baixar(lista, nome, bt, nm = nomeArq) {
  const t = bt.textContent; let ok = false; bt.disabled = true;
  try {
    if (lista.length === 1) { bt.textContent = 'Baixando…'; await entregar(await pegar(lista[0], (i, n) => bt.textContent = `Baixando ${i} de ${n}`), nome || nomeArq(lista[0])) }
    else { const fs = []; for (const u of lista) { bt.textContent = `Juntando ${fs.length + 1} de ${lista.length}`; fs.push([nm(u), new Uint8Array(await (await pegar(u)).arrayBuffer())]) } await entregar(zip(fs), nome) }
    ok = true;
  } catch { aviso('Não consegui baixar. Confira a internet e tente de novo.') }
  bt.disabled = false; bt.textContent = t; return ok;
}
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n });
function zip(fs, tipo = 'application/zip') {                                                          // ZIP sem compressão: as imagens já são comprimidas
  const e = new TextEncoder(), pt = [], dir = []; let off = 0;
  for (const [n, d] of fs) {
    let c = -1; for (const b of d) c = CRC[(c ^ b) & 255] ^ (c >>> 8); c = (c ^ -1) >>> 0;
    const nm = e.encode(n), cab = (sig, ex) => { const v = new DataView(new ArrayBuffer(ex ? 46 : 30)); let p = 0; const w = (x, s) => { s === 2 ? v.setUint16(p, x, true) : v.setUint32(p, x, true); p += s }; w(sig, 4); if (ex) w(20, 2); w(20, 2); w(2048, 2); w(0, 2); w(0, 2); w(33, 2); w(c, 4); w(d.length, 4); w(d.length, 4); w(nm.length, 2); w(0, 2); if (ex) { w(0, 2); w(0, 2); w(0, 2); w(0, 4); w(off, 4) } return new Uint8Array(v.buffer) };
    dir.push(cab(0x02014b50, 1), nm); const h = cab(0x04034b50); pt.push(h, nm, d); off += h.length + nm.length + d.length;
  }
  const t = dir.reduce((a, b) => a + b.length, 0), v = new DataView(new ArrayBuffer(22)); v.setUint32(0, 0x06054b50, true); v.setUint16(8, fs.length, true); v.setUint16(10, fs.length, true); v.setUint32(12, t, true); v.setUint32(16, off, true);
  return new Blob([...pt, ...dir, v], { type: tipo });
}

/* ---------- telas ---------- */
const NAV = [['inicio', 'Palavras'], ...(AGENDA.inicio ? [['agenda', 'Agenda']] : []), ['celula', 'Células'], ['materiais', 'Materiais'], ['kit', 'Artes']];
const tit = s => `<h1>${s.lin.map(esc).join('<br>')}</h1>`;
const biblia = r => 'https://www.google.com/search?q=' + encodeURIComponent(r + ' bíblia');
const ext = 'target="_blank" rel="noopener"', cap = f => f[0] + f.slice(1).toLowerCase();

function inicio() {
  const px = Object.keys(S.ser).map(Number).filter(n => comecou(n) && !(falta(P(n).data) < 0)).sort((a, b) => (falta(P(a).data) ?? 1e4) - (falta(P(b).data) ?? 1e4) || P(b).t - P(a).t)[0], s = D.ser[px - 1];
  app.innerHTML = `<section class="heroi"><h1>Prepare a Palavra</h1><div>${s ? `<p style="font-size:20px"><b>${esc(s.nome)}</b><br>${quando(P(px).data) ? esc(quando(P(px).data).replace(/^./, c => c.toUpperCase())) + '. ' : ''}${feitos(px)} de ${PASSOS.length} passos do preparo.</p><div class="lin"><a class="bt" href="#p${px}-montar">Continuar o roteiro</a><a class="bt sec" href="#pregar${px}">Pregar pelo celular</a></div>` : '<p style="font-size:20px;max-width:58ch">A área de quem prega na Arena Jovem. Estudos, roteiros, slides, vídeos e artes da série ' + SERIE.nome + ', abertos para baixar.</p><div class="lin"><button data-ir>Escolher a palavra</button><a class="bt sec" href="#materiais">Baixar materiais</a></div>'}</div></section>
    ${semana()}<section class="faixa papel"><div class="duas ini"><div><h2>Vai pregar?</h2><ol class="pas"><li><span><b>Estude.</b> Contexto, palavras originais e textos de referência.</span></li><li><span><b>Monte o seu roteiro.</b> Ele já vem começado. Você reescreve do seu jeito e ajusta o tempo.</span></li><li><span><b>Ensaie.</b> Em voz alta, com cronômetro em cada parte.</span></li><li><span><b>Pregue.</b> Roteiro no celular, slides no telão.</span></li></ol></div><div><h2>Mais usados</h2><div class="mats um">${[MAT[0][2][0], MAT[1][2][0], MAT[1][2][2], MAT[0][2][1]].map(x => item({ ...x, c: '' })).join('')}</div><a class="bt sec" style="margin-top:16px" href="#materiais">Ver todos os materiais</a></div></div></section><div id="lista"></div>`
    + D.fases.map((f, i) => { const l = D.ser.filter(s => s.fase === i); return `<section class="faixa ${i % 2 ? 'papel' : ''} fx"><div class="fase-cab"><h2>${esc(f.nome)}</h2><p>${esc(f.verdade[0].toUpperCase() + f.verdade.slice(1))}</p><p><b>A pergunta que esta fase responde:</b> ${esc(f.pergunta)}</p></div>
      <div class="murais" style="--c:${l.length > 4 ? 6 : 4}">${l.map(s => `<a class="cartaz" ${status(s.n) ? `data-st="${status(s.n)}"` : ''} href="#p${s.n}" style="background-image:url(m/capa/${s.n}.jpg)"><span class="no an">${s.n}</span><h3>${esc(s.nome)}</h3><small>${esc(s.ref)}</small></a>`).join('')}</div></section>` }).join('') + outras();
  ligaMat(app); ligaKit(app); const b = $('[data-ir]'); if (b) b.onclick = () => $('#lista').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}

const ABAS = [['', 'Estudar'], ['ideias', 'Ideias'], ['montar', 'Montar'], ['dinamica', 'Dinâmica'], ['midia', 'Música e vídeo'], ['artes', 'Materiais']];
function palavra(n, aba = '') {
  const s = D.ser[n - 1]; if (!ABAS.some(a => a[0] === aba)) aba = '';
  app.innerHTML = `<section class="capa ${aba ? 'curta' : ''}" style="background-image:url(m/capa/${n}.jpg)"><small>${esc(cap(D.fases[s.fase].nome))}, palavra ${n} de ${D.ser.length}</small>${aba ? `<h1>${s.lin.map(esc).join(' ')}</h1>` : `${tit(s)}<p>${esc(s.tema)}</p><div><a class="ref" href="${biblia(s.ref)}" ${ext}>Ler ${esc(s.ref)}</a></div>`}</section>
  <nav class="abas" aria-label="Partes do preparo">${ABAS.map(a => `<a href="#p${n}${a[0] ? '-' + a[0] : ''}" ${a[0] === aba ? 'aria-current="page"' : ''}>${a[1]}</a>`).join('')}</nav><section class="faixa" id="corpo"></section>
  <section class="faixa papel" style="padding-block:26px"><div class="lin" style="justify-content:space-between">${n > 1 ? `<a class="bt sec" href="#p${n - 1}">Palavra ${n - 1}</a>` : '<span></span>'}${n < D.ser.length ? `<a class="bt sec" href="#p${n + 1}">Palavra ${n + 1}</a>` : ''}</div></section>`;
  const v = $('.abas [aria-current]'); if (v) v.parentNode.scrollLeft = v.offsetLeft - innerWidth / 2 + v.offsetWidth / 2;
  ({ '': abaEstudar, ideias: abaIdeias, dinamica: abaDin, midia: abaMidia, artes: abaArtes, montar: abaMontar })[aba]($('#corpo'), s);
}

function abaEstudar(el, s) {
  const p = P(s.n), I = IDEIAS[s.n], lei = [[s.ref, 'Texto principal'], ...s.comp.map(c => [c, 'Texto complementar']), ...s.est];
  el.innerHTML = `<div class="prep"><div><h3>Seu preparo</h3><ul>${PASSOS.map(([k, t]) => `<li><label class="ck"><input type="checkbox" data-pr="${k}" ${p.prep.includes(k) ? 'checked' : ''}>${t}</label></li>`).join('')}</ul></div><label class="dt" for="dt">Dia em que vou pregar<input type="date" id="dt" value="${esc(p.data)}"><small id="qd">${esc(quando(p.data))}</small></label></div>
  <div class="duas"><div><p class="obj"><b>Objetivo da palavra:</b> ${esc(s.obj)}</p>${s.pontos.map((q, i) => `<div class="ponto"><b>${i + 1}</b><h3>${esc(q[0])}</h3><p>${esc(q[1])}</p></div>`).join('')}
  <h3 class="t">Conclusão</h3><p>${esc(s.conc)}</p><p class="big" style="margin-top:26px">${esc(s.frase)}</p><div class="lin" style="margin-top:22px"><a class="bt" href="#p${s.n}-montar">Montar o meu roteiro</a><a class="bt sec" href="#p${s.n}-ideias">Ver ilustrações e aplicações</a></div></div>
  <aside><h3 class="t">Contexto do texto</h3><p>${esc(s.ctx)}</p><div class="cui"><h3>Cuidado ao pregar</h3><p>${esc(I.cui)}</p></div><h3 class="t">No original</h3>${s.pal.map(w => `<div class="pal"><b class="o" lang="${w[2][0] === 'H' ? 'he' : 'el'}">${esc(w[0])}</b><small>${esc(w[1])}, ${esc(w[3])}, Strong ${esc(w[2])}</small><p><b>${esc(w[4])}</b></p><p>${esc(w[5])}</p></div>`).join('')}
  <h3 class="t">Textos de referência</h3>${lei.map(([r, d], i) => `<div class="lei"><div><a href="${biblia(r)}" ${ext}>${esc(r)}</a><p>${esc(d)}</p></div><label class="ck"><input type="checkbox" data-l="${i}" aria-label="Li ${esc(r)}" ${p.lido.includes(r) ? 'checked' : ''}>Lido</label></div>`).join('')}</aside></div>`;
  $$('[data-pr]', el).forEach(b => b.onchange = () => marcar(s.n, b.dataset.pr, b.checked));
  $$('[data-l]', el).forEach(b => b.onchange = () => { const r = lei[b.dataset.l][0], q = P(s.n); q.lido = q.lido.filter(x => x !== r); if (b.checked) q.lido.push(r); salvar(s.n) });
  $('#dt').onchange = e => { P(s.n).data = e.target.value; salvar(s.n); $('#qd').textContent = quando(e.target.value) };
}

/* ideias para pregar */
function abaIdeias(el, s) {
  const I = IDEIAS[s.n], sg = (rot, tx, k, pre = '') => `<div class="sug"><b class="r">${rot}</b><p>${esc(tx)}</p><button class="chip" data-k="${k}" data-pre="${pre}" data-tx="${esc(tx)}"></button></div>`;
  el.innerHTML = `<h2>Ideias para pregar</h2><p style="margin:12px auto 26px;max-width:none">São sugestões para você adaptar com a sua voz e a sua história. O botão leva a ideia para o seu roteiro.</p>
  <div class="id"><h3>Para começar</h3>${sg('Abertura', I.ab, 'gancho')}</div>
  ${s.pontos.map((q, i) => `<div class="id"><h3><b>${i + 1}</b>${esc(q[0])}</h3><div class="par">${sg('Ilustração', I.pts[i][0], 'pt' + (i + 1), 'Ilustração: ')}${sg('Aplicação', I.pts[i][1], 'pt' + (i + 1), 'Aplicação: ')}</div></div>`).join('')}
  <div class="id"><h3>Para terminar</h3><div class="par">${sg('Apelo', I.ape, 'ape')}${sg('Oração final', I.ora, 'ora')}${sg('Desafio da semana', s.desafio, 'des')}${sg('Frase para fixar', s.frase, 'fra')}</div></div>
  <div class="id"><h3>Perguntas para a galera</h3><div class="duas"><div><p class="sm">Para abrir conversa no meio da palavra ou na célula</p><ul class="per">${s.per.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><p class="sm">Para conferir se entenderam o texto</p><ul class="per">${PERG[s.n].map(q => `<li>${esc(q[0])}<small>${esc(q[1])}. ${esc(q[2])}</small></li>`).join('')}</ul></div></div></div>
  <div class="cui"><h3>Cuidado ao pregar</h3><p>${esc(I.cui)}</p></div>`;
  const pinta = b => { const on = temNoRoteiro(s, b.dataset.k, b.dataset.tx); b.textContent = on ? 'Já está no roteiro' : 'Levar para o roteiro'; on ? b.dataset.on = 1 : delete b.dataset.on; b.disabled = on };
  $$('[data-k]', el).forEach(b => { pinta(b); b.onclick = () => { levar(s, b.dataset.k, b.dataset.pre, b.dataset.tx); pinta(b); aviso('Ideia no seu roteiro.', 'Ver roteiro', () => location.hash = `p${s.n}-montar`) } });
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
  const d = s.din, tem = () => temNoRoteiro(s, 'din');
  el.innerHTML = `<div class="duas"><div><h2>${esc(d.nome)}</h2><p style="margin:12px 0 20px"><b>Material:</b> ${esc(d.mat)}</p><ol class="pas">${d.passos.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol><div class="mis"><h3>Amarre assim</h3><p style="margin:10px 0 0">${esc(d.amarra)}</p></div></div><div><h3>Cronômetro</h3><div id="crono"></div><p style="margin:22px 0 12px">Leva cerca de ${d.min} minutos. Teste com a equipe antes do culto.</p><button class="sec" id="ldin"></button></div></div>`;
  relogio($('#crono'), d.min); const b = $('#ldin'), f = () => { b.textContent = tem() ? 'Já está no roteiro' : 'Levar para o roteiro'; b.disabled = tem() }; f(); b.onclick = () => { levar(s, 'din'); f(); aviso('Dinâmica no seu roteiro.', 'Ver roteiro', () => location.hash = `p${s.n}-montar`) };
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
function ampliar(u) { const d = document.createElement('dialog'); d.innerHTML = `<img data-arte="${u}" alt=""><div class="lin"><button data-dl="${u}">Baixar</button>${NOART ? '' : `<button class="sec" data-mandar="${u}">Mandar no WhatsApp</button>`}<button class="sec" data-f>Fechar</button></div>`; document.body.append(d); ligaDl(d); ligaKit(d); $('[data-f]', d).onclick = () => d.close(); d.onclick = e => e.target === d && d.close(); d.onclose = () => d.remove(); d.showModal() }
const ACENTO = { oracao: 'oração', ate: 'até', sabado: 'sábado', nao: 'não', versiculo: 'versículo', geracao: 'geração', proposito: 'propósito', serie: 'série', e: 'é' };
const rot = a => { const t = a.replace(/^(telao|post|story|momento|serie|fase|fim)-/, '').replace(/^(convite|serie|interacao|carrossel)-\d+-/, '').replace(/^\d+-/, '').replace(/-/g, ' ').replace(/\w+/g, w => ACENTO[w] || w).replace('bem vindo ao', 'bem-vindo ao'); return { titulo: 'Título', leitura: 'Leitura', desafio: 'Desafio', 'frase final': 'Frase final', convite: 'Convite', frase: 'Frase' }[t] || t[0].toUpperCase() + t.slice(1) };
const grade = (dir, l, alta) => `<div class="artes ${alta ? 'alta' : ''}">${l.map(a => `<div class="arte"><button class="ver" data-ver="m/${dir}/${a}.jpg" aria-label="Ampliar ${esc(rot(a))}"><img data-arte="m/${dir}/${a}.jpg" alt="${esc(rot(a))}" style="aspect-ratio:${a.startsWith('post') ? '4/5' : a.startsWith('story') ? '9/16' : '16/9'}"></button><button class="sec" data-dl="m/${dir}/${a}.jpg">Baixar ${esc(rot(a).toLowerCase())}</button></div>`).join('')}</div>`;
function abaArtes(el, s) {
  const t = s.art.filter(a => a.startsWith('telao')).sort((a, b) => ORD(a) - ORD(b)), o = s.art.filter(a => !a.startsWith('telao'));
  const dc = docs(s), Q = [['Estudo completo', 'Texto, contexto, dinâmica e ideias para pregar. 5 páginas em PDF'], ['Slides da palavra', 'PowerPoint com as artes na ordem e o texto nas anotações'], ['Folha da célula', 'Uma página para imprimir'], ['Artes', `ZIP com ${s.art.length} imagens para telão, feed e stories`]];
  el.innerHTML = `${kitCaixa(s)}<h2 style="margin-bottom:18px">Baixar separado</h2><div class="mats" style="margin-bottom:50px">${Q.map(([a, b], i) => `<div class="mat"><div><h3>${a}</h3><p>${b}.</p><small>${tam(dc[i][1])}</small></div><div class="ac">${i < 3 ? link(dc[i][1], 'Baixar') + zapBt(zapDoc(s, a, dc[i][1])) : `<button data-pal="${s.n}">Baixar</button>`}</div></div>`).join('')}<div class="mat"><div><h3>Seu roteiro</h3><p>Em Word, com o que você já escreveu.</p></div><div class="ac"><button id="wd2">Baixar</button></div></div></div><h2 style="margin-bottom:22px">Telão</h2>${grade('p' + s.n, t)}<h2 style="margin:46px auto 22px">Feed e stories</h2>${grade('p' + s.n, o, 1)}`; ligaDl(el); ligaMat(el); ligaKit(el); $('#wd2').onclick = e => word(s, e.target);
}
const ORD = a => /titulo/.test(a) ? 0 : /leitura/.test(a) ? 1 : /ponto/.test(a) ? 1 + +a.slice(-1) : /desafio/.test(a) ? 8 : 9;
function kit(k0) {
  const g = k => D.geral.filter(a => a.startsWith(k + '-')), T = [['Momentos do culto', 'momento'], ['Arte da série', 'serie'], ['Aberturas de fase', 'fase'], ['Declaração final', 'fim'], ['Posts da série', 'post', 1], ['Stories da série', 'story', 1]];
  app.innerHTML = `<section class="faixa cab-mat"><h1>Artes do Culto</h1><p class="sub">Servem para qualquer sábado da série. As artes de cada mensagem ficam na página da palavra, em Materiais.</p></section>`
    + T.map(([t, k, al], i) => `<section class="faixa ${i % 2 ? '' : 'papel'}" id="k-${k}"><div class="lin" style="justify-content:space-between;margin-bottom:22px"><h2>${t}</h2><button class="sec" data-zip="${k}">Baixar todas em ZIP</button></div>${grade('geral', g(k), al)}</section>`).join('');
  ligaDl(app); ligaMat(app); if (k0) setTimeout(() => $('#k-' + k0)?.scrollIntoView(), 60);
}

/* rotas */
function rota() {
  if (sair) { sair(); sair = null } document.body.style.overflow = ''; $$('dialog[open]').forEach(d => d.close());
  const h = location.hash.slice(1) || 'inicio'; let m, atual = 'inicio';
  if ((m = h.match(/^p(\d+)(?:-(\w+))?$/)) && D.ser[m[1] - 1]) palavra(+m[1], m[2]);
  else if ((m = h.match(/^(apresentar|pregar|ensaiar)(\d+)$/)) && D.ser[m[2] - 1]) m[1] === 'apresentar' ? apresentar(D.ser[m[2] - 1]) : pulpito(D.ser[m[2] - 1], m[1] === 'ensaiar');
  else if (h === 'agenda' && temAgenda()) { agenda(); atual = 'agenda' } else if ((m = h.match(/^celula(\d+)?$/)) && (!m[1] || D.ser[m[1] - 1])) { m[1] ? celula(+m[1]) : celulas(); atual = 'celula' }
  else if (m = h.match(/^kit(?:-(\w+))?$/)) { kit(m[1]); atual = 'kit' } else if (m = h.match(/^materiais(?:-(\w+))?$/)) { materiais(m[1]); atual = 'materiais' } else inicio();
  $('#nav').innerHTML = NAV.map(([k, t]) => `<a href="#${k}" ${k === atual ? 'aria-current="page"' : ''}>${t}</a>`).join('');
}
// Artes chegam por fetch: no artefato elas vêm em pacotes (ver montar_artefato.py).
const visto = new IntersectionObserver(l => l.forEach(async e => { if (!e.isIntersecting) return; const i = e.target; visto.unobserve(i); try { const u = URL.createObjectURL(await pegar(i.dataset.arte)); i.onload = () => URL.revokeObjectURL(u); i.src = u } catch { i.alt = 'Não consegui abrir esta arte. Confira a internet.' } }), { rootMargin: '600px' });
new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(n => n.nodeType === 1 && (n.matches('img[data-arte]') ? [n] : n.querySelectorAll('img[data-arte]')).forEach(i => visto.observe(i))))).observe(document.body, { childList: true, subtree: true });
function iniciar() { addEventListener('hashchange', () => { rota(); scrollTo(0, 0) }); rota(); conta() }
