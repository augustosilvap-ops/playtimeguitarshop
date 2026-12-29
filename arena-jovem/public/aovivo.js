// Jogo ao vivo: entrada pelo celular, condução no telão (com ou sem celulares) e ranking.
async function api(c, b) {
  let r, j; try { r = await fetch('/api/' + c, b ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) } : {}); j = await r.json() } catch { throw new Error('Sem conexão. Tentando de novo…') }
  if (!r.ok) { const e = new Error(j.erro || 'Algo falhou.'); e.st = r.status; throw e } return j;
}
const sess = { ler: k => { try { return JSON.parse(sessionStorage.getItem('aj-' + k)) } catch { return null } }, por: (k, v) => { try { v ? sessionStorage.setItem('aj-' + k, JSON.stringify(v)) : sessionStorage.removeItem('aj-' + k) } catch { } } };

function aoVivo() {
  app.innerHTML = `<section class="capa" style="background-image:url(m/capa/multidao.jpg);padding-top:clamp(80px,14vw,190px)"><h1>Jogo <i class="g">A</i>o vivo</h1><p>Quiz por equipes no telão. Cada um responde no próprio celular.</p><div class="lin"><a class="bt" href="#jogar">Entrar com código</a><a class="bt sec" href="#conduzir">Conduzir o jogo</a></div></section>
  <section class="faixa"><h2 style="margin-bottom:20px">Como funciona</h2><ol class="pas"><li><span>A liderança abre o jogo no telão e aparece um QR code com o código da sala.</span></li><li><span>Cada jovem aponta a câmera, escolhe um apelido e uma equipe. Não precisa de conta nem de telefone.</span></li><li><span>Acertar rápido vale mais. O placar da equipe é a média de quem está nela, então equipe pequena também ganha.</span></li><li><span>No fim, a equipe leva pontos para o ranking dos 18 sábados.</span></li></ol></section>`;
}

/* ---------- celular do jogador ---------- */
function jogar(cod) {
  let eu = sess.ler('eu'), vivo = true, id, resp = {}, visto = '', fimQ = 0, falhas = 0;
  sair = () => { vivo = false; clearTimeout(id) };
  const tela = h => { app.innerHTML = `<div class="jg">${h}</div>` };
  if (!API) return tela(`<h2>Jogar pelo celular</h2><p>${NOART ? 'Esta é a prévia. A sala com celulares funciona no site publicado. Aqui você já pode testar o jogo no telão, sem celulares.' : 'Não consegui falar com o servidor do jogo. Confira a internet e recarregue a página.'}</p><a class="bt" href="#conduzir">Testar no telão</a>`);
  if (cod && eu && eu.cod !== cod.toUpperCase()) eu = null;
  const pedeCod = () => { tela(`<h2>Qual é o código?</h2><form id="f"><input class="cod-in" id="cod" maxlength="4" autocomplete="off" autocapitalize="characters" aria-label="Código da sala"><button style="width:100%;margin-top:14px">Entrar</button></form>`); $('#cod').focus(); $('#f').onsubmit = e => { e.preventDefault(); const c = $('#cod').value.trim().toUpperCase(); if (c.length === 4) location.hash = 'jogar-' + c; else aviso('O código tem 4 letras ou números.') } };
  const entrar = async () => {
    let s; try { s = await api('sala/' + cod.toUpperCase()) } catch (e) { aviso(e.message); return pedeCod() }
    if (!vivo) return; let eq = -1;
    tela(`<h2>Entre no jogo</h2><form id="f"><label for="ap">Seu apelido<input id="ap" maxlength="14" autocomplete="off"></label><p style="margin-bottom:8px"><b>Sua equipe</b></p><div class="eqb">${s.equipes.map((e, i) => `<button type="button" data-e="${i}" aria-pressed="false">${esc(e)}</button>`).join('')}</div><button style="width:100%" id="ok">Entrar</button><p class="sm" style="margin-top:14px">O apelido aparece no telão e é apagado quando o jogo termina.</p></form>`);
    $$('[data-e]').forEach(b => b.onclick = () => { eq = +b.dataset.e; $$('[data-e]').forEach(x => x.setAttribute('aria-pressed', x === b)) });
    $('#f').onsubmit = async e => { e.preventDefault(); if (eq < 0) return aviso('Escolha uma equipe.'); $('#ok').disabled = true; try { eu = { cod: s.cod, ...await api(`sala/${s.cod}/entrar`, { nome: $('#ap').value, eq }) }; sess.por('eu', eu); volta() } catch (x) { aviso(x.message); if ($('#ok')) $('#ok').disabled = false } };
  };
  const pinta = s => {
    const k = s.fase + s.qi + (resp[s.qi] !== undefined), eq = esc(s.equipes[eu.eq]); if (k === visto) return; visto = k;
    const m = s.pl?.[eu.pid];
    if (s.fase === 'espera') tela(`<h2>Você está dentro, ${esc(eu.nome)}!</h2><p class="big" style="color:var(--brasa)">Equipe ${eq}</p><p>Olhe para o telão. Já vai começar.</p>`);
    else if (s.fase === 'pergunta') {
      if (resp[s.qi] !== undefined) return tela(`<h2>Resposta ${L4[resp[s.qi]] || ''} enviada</h2><p>Agora é torcer. O resultado sai no telão.</p>`);
      fimQ = Date.now() + s.dur * 1000 - (s.agora - s.t0);
      tela(`<div class="barra"><i id="tb" style="width:100%"></i></div><h2 style="margin-top:16px;text-transform:none;font-size:26px">${esc(s.q.p)}</h2>${botoes(s.q.o)}`);
      const q = s.qi, tk = () => { const b = $('#tb'); if (!b || !vivo || visto !== k) return; const r = (fimQ - Date.now()) / 1000; b.style.width = Math.max(0, r / s.dur * 100) + '%'; if (r <= 0) { $$('.op').forEach(x => x.disabled = true); return } setTimeout(tk, 150) }; tk();
      $$('.op').forEach(b => b.onclick = async () => { const a = +b.dataset.a; $$('.op').forEach(x => x.disabled = true); try { await api(`sala/${s.cod}/responder`, { pid: eu.pid, tok: eu.tok, q, a }); resp[q] = a; pinta(s) } catch (e) { aviso(e.message); if (!e.st) $$('.op').forEach(x => x.disabled = false) } });
    }
    else if (s.fase === 'revelada') { const ok = m?.[2] > 0; bip(ok ? 980 : 180, .2); tela(`<h2 class="pop">${ok ? 'Acertou!' : 'Não foi dessa vez'}</h2><div class="rel">+${m?.[2] || 0}</div><p>Certa: <b>${esc(s.q.o[s.q.c])}</b>. ${esc(s.q.pq)}</p><p class="big">${m ? `${m[1]}º lugar, ${m[0]} pontos` : ''}</p><p>Equipe ${eq}: ${s.eqp[eu.eq]} pontos</p>`) }
    else {
      const col = 1 + s.eqp.filter(x => x > s.eqp[eu.eq]).length; if (!S.salas.includes(s.cod)) { const x = xp(); S.salas.push(s.cod); ganhar(x, 'Você jogou ao vivo!') }
      tela(`<h2>Fim de jogo</h2><p class="big">Equipe ${eq}: ${col}º lugar</p>${m ? `<p>Você ficou em ${m[1]}º, com ${m[0]} pontos.</p>` : ''}<a class="bt" href="${s.ep ? '#p' + s.ep : '#inicio'}">${s.ep ? 'Ver a missão desta palavra' : 'Ir para a jornada'}</a>`); sess.por('eu', null); vivo = false;
    }
  };
  const volta = async () => { if (!vivo) return; try { const s = await api('sala/' + eu.cod); if (!vivo) return; falhas = 0; pinta(s) } catch (e) { if (e.st === 404) { sess.por('eu', null); aviso('Essa sala terminou.'); return pedeCod() } if (++falhas === 3) aviso(e.message) } id = setTimeout(volta, 1000 + Math.random() * 300 + Math.min(falhas, 5) * 700) };
  if (eu) volta(); else cod ? entrar() : pedeCod();
}

/* ---------- condução ---------- */
function conduzir(n) {
  const h = sess.ler('host'); if (h && API) return telaoCel(h);
  const cel = API;
  app.innerHTML = `<section class="faixa"><div class="duas"><form id="cf"><h1 style="margin-bottom:22px">Conduzir o <i class="g">J</i>ogo</h1>
  <label for="ep">Perguntas de<select id="ep"><option value="0">Todas as palavras, misturadas</option>${D.ser.map(s => `<option value="${s.n}" ${s.n === n ? 'selected' : ''}>${s.n}. ${esc(s.nome)}</option>`).join('')}</select></label>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><label for="qn">Quantidade<select id="qn"><option>4</option><option selected>6</option><option>8</option><option>10</option><option>12</option></select></label><label for="qd">Tempo de resposta<select id="qd"><option value="10">10 s</option><option value="15">15 s</option><option value="20" selected>20 s</option><option value="30">30 s</option><option value="45">45 s</option></select></label></div>
  <label for="eqs">Equipes, separadas por vírgula (2 a 6)<input id="eqs" maxlength="130" value="${esc(S.eqs.join(', '))}"></label>
  <label for="modo">Como a galera responde<select id="modo">${cel ? '<option value="c">Cada um no seu celular</option>' : ''}<option value="t">Sem celular: levantando a mão</option></select></label>
  ${cel ? '<label for="pin" id="lpin">Senha da liderança<input id="pin" type="password" autocomplete="off"></label>' : ''}<button id="go" style="width:100%">Abrir no telão</button></form>
  <div class="mis" style="margin:0"><h3>Antes de abrir</h3><p style="margin-top:12px">Ligue o computador no telão e use tela cheia.</p><p>A barra de espaço avança o jogo. No modo celular, a resposta aparece sozinha quando o tempo acaba.</p><p style="margin:0">${cel ? 'Se aparecer um apelido ruim, toque nele na tela de espera para tirar a pessoa.' : NOART ? 'Na prévia o jogo roda sem celulares. No site publicado, aparece também a opção com QR code.' : 'O servidor do jogo não respondeu, então só o modo sem celular está disponível.'}</p></div></div></section>`;
  const sinc = () => { const l = $('#lpin'), q = $('#ep').value !== '0'; if (l) l.style.display = $('#modo').value === 'c' ? '' : 'none'; $$('#qn option').forEach(o => o.disabled = q && +o.value > 6); if (q && +$('#qn').value > 6) $('#qn').value = '6' }; $('#modo').onchange = $('#ep').onchange = sinc; sinc();
  $('#cf').onsubmit = async e => {
    e.preventDefault(); const eq = [...new Set($('#eqs').value.split(',').map(x => x.trim().slice(0, 18)).filter(Boolean))].slice(0, 6); if (eq.length < 2) return aviso('Escreva pelo menos 2 equipes diferentes.'); S.eqs = eq; salvar();
    const o = { ep: +$('#ep').value, n: +$('#qn').value, dur: +$('#qd').value, equipes: eq };
    if ($('#modo').value === 't') return telaoSem(o);
    $('#go').disabled = true; try { const r = await api('sala', { ...o, pin: $('#pin').value }); sess.por('host', r); telaoCel(r) } catch (x) { aviso(x.message); $('#go').disabled = false }
  };
}
function cheia() { const d = document; d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen?.().catch(() => aviso('Use a tecla F11 para tela cheia.')) }
const espaco = fn => { const t = e => { if ((e.key === ' ' || e.key === 'ArrowRight') && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) { e.preventDefault(); fn() } }; addEventListener('keydown', t); return () => removeEventListener('keydown', t) };
const placar = (eqs, p) => `<div class="placar">${eqs.map((e, i) => [e, p[i]]).sort((a, b) => b[1] - a[1]).map(x => `<span>${esc(x[0])}<b>${x[1]}</b></span>`).join('')}</div>`;
function podio(eqs, p, top) {
  const o = eqs.map((e, i) => [e, p[i]]).sort((a, b) => b[1] - a[1]), h = [100, 72, 54], lug = k => 1 + o.filter(x => x[1] > o[k][1]).length, v = o.filter(x => x[1] === o[0][1]).map(x => esc(x[0]));
  return `<div class="cx"><h2 style="text-align:center;margin-bottom:22px">${!o[0][1] ? 'Fim de jogo' : v.length > 1 ? `Empate: ${v.join(' e ')}` : `${v[0]} <i class="g">V</i>enceu!`}</h2><div class="podio">${[1, 0, 2].map(k => o[k] ? `<div class="pop" style="height:${h[lug(k) - 1]}%"><small>${lug(k)}º</small>${esc(o[k][0])}<small>${o[k][1]} pontos</small></div>` : '').join('')}</div>${top?.length ? `<div class="placar" style="justify-content:center">${top.map((t, i) => `<span>${i + 1}º ${esc(t.nome)}<b>${t.pts}</b></span>`).join('')}</div>` : ''}</div>`;
}
const pergT = (s, extra = '') => `<div class="barra"><i id="tb" style="width:100%"></i></div><div class="cx"><small>Pergunta ${s.qi + 1} de ${s.total}</small><h2 style="text-transform:none">${esc(s.q.p)}</h2>${botoes(s.q.o, 'disabled')}${extra}</div>`;
const abreTela = foto => { document.body.style.overflow = 'hidden'; app.innerHTML = `<div class="tela ${foto ? 'foto' : ''}" id="tl" ${foto ? `style="--f:url(m/capa/${foto}.jpg)"` : ''}></div>`; return $('#tl') };

function telaoCel({ cod, key }) {
  const tl = abreTela('multidao'); let s, vivo = true, id, visto = '', ocup = false, fimT = 0; const url = location.origin + location.pathname + '#jogar-' + cod;
  const agir = async (acao, x = {}) => { if (ocup) return; ocup = true; try { await api(`sala/${cod}/acao`, { key, acao, ...x }); await ler() } catch (e) { aviso(e.message) } ocup = false };
  const seg = () => !s || ocup ? 0 : s.fase === 'espera' ? (s.jog.length ? agir('perguntar') : aviso('Ainda não entrou ninguém.')) : s.fase === 'pergunta' ? agir('revelar') : s.fase === 'revelada' ? agir(s.qi + 1 < s.total ? 'perguntar' : 'fim') : 0;
  const tec = espaco(seg); sair = () => { vivo = false; clearTimeout(id); tec() };
  const pe = (t, x = '') => `<div class="pe">${t ? `<button id="sg">${t}</button>` : ''}${x}<button class="sec fim" id="ch">Tela cheia</button><button class="sec" id="en">${s.fase === 'fim' ? 'Sair' : 'Encerrar'}</button></div>`;
  const pinta = () => {
    const k = s.fase + s.qi + (s.fase === 'espera' ? s.jog.map(j => j.pid) : '');
    if (k === visto) { const r = $('#rs'); if (r) r.textContent = `${s.resp} de ${s.n || s.jog.length} responderam`; return } const novo = !visto.startsWith(s.fase + s.qi); visto = k;
    if (s.fase === 'espera') {
      const q = qrcode(0, 'M'); q.addData(url); q.make();
      tl.innerHTML = `<div class="cx"><div class="lobby"><div class="qr">${q.createSvgTag({ cellSize: 8, margin: 0, scalable: true })}</div><div><small style="font-size:clamp(18px,2vw,30px)">Aponte a câmera ou entre em ${esc(location.host + location.pathname.replace(/\/$/, ''))} com o código</small><div class="codigo">${cod}</div></div></div><div class="eqs">${s.equipes.map((e, i) => { const l = s.jog.filter(j => j.eq === i); return `<div><h3>${esc(e)} (${l.length})</h3>${l.slice(-24).map(j => `<button data-pid="${j.pid}" title="Tirar do jogo">${esc(j.nome)}</button>`).join('')}</div>` }).join('')}</div></div>${pe('Começar o jogo', `<small>${s.jog.length} na sala</small>`)}`;
      $$('[data-pid]').forEach(b => b.onclick = () => aviso(`Tirar ${b.textContent}?`, 'Tirar', () => agir('tirar', { pid: b.dataset.pid })));
    } else if (s.fase === 'pergunta') {
      fimT = Date.now() + s.dur * 1000 - (s.agora - s.t0); if (novo) bip(520, .3);
      tl.innerHTML = pergT(s, '<p id="rs" class="big" style="margin-top:20px"></p>') + pe('Mostrar a resposta'); const q = s.qi; let u = 99;
      const tk = () => { const b = $('#tb'); if (!b || !vivo || s.fase !== 'pergunta' || s.qi !== q) return; const r = (fimT - Date.now()) / 1000; b.style.width = Math.max(0, r / s.dur * 100) + '%'; if (r < 5 && Math.ceil(r) < u && r > 0) { u = Math.ceil(r); bip(900, .06, .08) } if (r < -1 || (s.jog.length && s.resp >= s.jog.length && r < s.dur - 2)) agir('revelar'); setTimeout(tk, 200) }; tk(); $('#rs').textContent = `${s.resp} de ${s.jog.length} responderam`;
    } else if (s.fase === 'revelada') {
      if (novo) bip(980, .25);
      tl.innerHTML = `<div class="cx"><small>Pergunta ${s.qi + 1} de ${s.total}</small><h2 style="text-transform:none">${esc(s.q.p)}</h2>${botoes(s.q.o, 'disabled')}<div class="pq">${esc(s.q.pq)}</div>${placar(s.equipes, s.eqp)}</div>${pe(s.qi + 1 < s.total ? 'Próxima pergunta' : 'Ver o pódio')}`;
      $$('.op', tl).forEach((b, i) => { b.classList.add(i === s.q.c ? 'cer' : 'apg'); b.insertAdjacentHTML('beforeend', `<span class="ct">${s.cont?.[i] ?? 0}</span>`) });
    } else { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => bip(f, .3), i * 160)); tl.innerHTML = podio(s.equipes, s.eqp, s.top) + pe('', '<a class="bt" href="#ranking">Ranking da temporada</a>'); sess.por('host', null) }
    if ($('#sg')) $('#sg').onclick = seg; $('#ch').onclick = cheia;
    $('#en').onclick = () => s.fase === 'fim' ? location.hash = 'aovivo' : aviso('Encerrar o jogo agora, sem valer pontos?', 'Encerrar', async () => { await agir('fim', { vale: false }); sess.por('host', null); location.hash = 'aovivo' });
  };
  const ler = async () => { const x = await api(`sala/${cod}/painel`, { key }); if (vivo) { s = x; pinta() } };
  const volta = async () => { if (!vivo) return; try { if (!ocup) await ler() } catch (e) { if (e.st) { sess.por('host', null); aviso(e.message); vivo = false; location.hash = 'aovivo'; return } aviso(e.message) } if (s?.fase !== 'fim') id = setTimeout(volta, 1200) }; volta();
}

function telaoSem(o) {                                                      // equipes respondem levantando a mão
  const banco = o.ep ? QUIZ[o.ep] : Object.values(QUIZ).flat(), qs = mist(banco).slice(0, o.n).map(prep), pts = o.equipes.map(() => 0), tl = abreTela('multidao'); let qi = -1, fase = '', id, seg = () => { };
  const tec = espaco(() => seg()); sair = () => { clearInterval(id); tec() };
  const pe = t => `<div class="pe"><button id="sg">${t}</button><button class="sec fim" id="ch">Tela cheia</button><button class="sec" id="en">Sair</button></div>`;
  const liga = () => { $('#sg').onclick = () => seg(); $('#ch').onclick = cheia; $('#en').onclick = () => fase === 'fim' ? location.hash = 'aovivo' : aviso('Sair do jogo? O placar será perdido.', 'Sair', () => location.hash = 'aovivo') };
  const perg = () => { fase = 'p'; qi++; const f = Date.now() + o.dur * 1000; bip(520, .3); let u = 99; tl.innerHTML = pergT({ qi, total: qs.length, q: qs[qi] }, placar(o.equipes, pts)) + pe('Mostrar a resposta'); seg = rev; liga(); clearInterval(id); id = setInterval(() => { const r = (f - Date.now()) / 1000; $('#tb').style.width = Math.max(0, r / o.dur * 100) + '%'; if (r < 5 && r > 0 && Math.ceil(r) < u) { u = Math.ceil(r); bip(900, .06, .08) } if (r <= 0) { clearInterval(id); bip(240, .6) } }, 200) };
  const rev = () => {
    fase = 'r'; clearInterval(id); const q = qs[qi], ac_ = new Set(); bip(980, .25);
    tl.innerHTML = `<div class="cx"><small>Pergunta ${qi + 1} de ${qs.length}</small><h2 style="text-transform:none">${esc(q.p)}</h2>${botoes(q.o, 'disabled')}<div class="pq">${esc(q.pq)}</div><p style="margin:18px 0 8px"><b>Quem acertou? Toque nas equipes (100 pontos cada).</b></p><div class="lin">${o.equipes.map((e, i) => `<button class="chip" style="font-size:22px;min-height:56px" data-q="${i}" aria-pressed="false">${esc(e)} <span>${pts[i]}</span></button>`).join('')}</div></div>${pe(qi + 1 < qs.length ? 'Próxima pergunta' : 'Ver o pódio')}`;
    $$('.op', tl).forEach((b, i) => b.classList.add(i === q.c ? 'cer' : 'apg'));
    $$('[data-q]', tl).forEach(b => b.onclick = () => { const i = +b.dataset.q; ac_.has(i) ? (ac_.delete(i), pts[i] -= 100) : (ac_.add(i), pts[i] += 100); b.setAttribute('aria-pressed', ac_.has(i)); $('span', b).textContent = pts[i]; b.blur() });
    seg = () => qi + 1 < qs.length ? perg() : fim(); liga();
  };
  const fim = () => { fase = 'fim'; const T = [10, 7, 5, 4, 3, 2], ord = o.equipes.map((nome, i) => ({ nome, p: pts[i] })).sort((a, b) => b.p - a.p); S.hist.push({ ep: o.ep, dia: Date.now(), res: ord.map(x => ({ nome: x.nome, pts: x.p ? T[ord.findIndex(y => y.p === x.p)] : 0 })) }); salvar(); [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => bip(f, .3), i * 160)); tl.innerHTML = podio(o.equipes, pts) + pe('Ranking da temporada'); seg = () => location.hash = 'ranking'; liga() };
  perg();
}

/* ---------- ranking ---------- */
const soma = h => { const m = {}; h.forEach(g => g.res.forEach(r => { const x = m[r.nome] ??= { nome: r.nome, pts: 0, jogos: 0, vit: 0 }; x.pts += r.pts; x.jogos++; if (r.pts === 10) x.vit++ })); return Object.values(m).sort((a, b) => b.pts - a.pts) };
const SEL = () => { const v = Object.values(S.prog); return [...D.fases.map((f, i) => [f.nome[0] + f.nome.slice(1).toLowerCase(), S.fase[i] >= 7, 'Vença o desafio da fase']), ['Gabarito', v.filter(p => p.q === 6).length >= 3, 'Gabarite 3 quizzes'], ['Bíblia aberta', v.reduce((t, p) => t + p.lido.length, 0) >= 20, 'Marque 20 leituras'], ['Mão na massa', v.filter(p => p.ok).length >= 5, 'Cumpra 5 missões'], ['Arena', S.salas.length >= 3, 'Jogue 3 vezes ao vivo'], ['Poliglota', v.filter(p => p.mem).length >= 6, 'Ligue as palavras originais de 6 sermões']] };
async function ranking() {
  const n = nivel();
  app.innerHTML = `<section class="faixa"><div class="duas"><div><h1 style="margin-bottom:20px">Ranking das <i class="g">E</i>quipes</h1><div id="rk"><p>Carregando…</p></div></div><div><h3>Você</h3><div class="rel" style="font-size:84px">${n.x}</div><p>XP. Nível ${n.nome}${n.prox ? `, faltam ${n.falta} para ${n.prox}` : ''}.</p><div class="barra"><i style="width:${n.pc}%"></i></div><p class="sm" style="margin-top:12px">Seu progresso fica guardado neste aparelho. Missões e leituras são só suas: não entram no ranking.</p></div></div></section>
  <section class="faixa papel"><h2 style="margin-bottom:24px">Seus selos</h2><div class="selos">${SEL().map(([t, ok, c]) => `<div class="selo ${ok ? 'tem' : ''}"><svg viewBox="0 0 112 112" aria-hidden="true"><path d="M56 3l12 10 15-4 6 15 15 5-2 16 9 11-9 11 2 16-15 5-6 15-15-4-12 10-12-10-15 4-6-15-15-5 2-16-9-11 9-11-2-16 15-5 6-15 15 4z" fill="${ok ? '#d92f2a' : '#231a1a'}" stroke="${ok ? '#eee0ce' : '#4a3a38'}" stroke-width="2"/><text x="56" y="73" text-anchor="middle" font-family="Manufacturing Consent,serif" font-size="52" fill="${ok ? '#eee0ce' : '#5c4a47'}">${t[0]}</text></svg><b>${t}</b><br><small>${ok ? 'Conquistado' : c}</small></div>`).join('')}</div></section>`;
  let eq = soma(S.hist), hist = [...S.hist].reverse(), rede = false; if (API) try { const t = await api('temporada'); eq = t.eq; hist = t.hist; rede = true } catch { }
  const r = $('#rk'); if (!r) return; const mx = eq[0]?.pts || 1;
  r.innerHTML = eq.length ? `<div class="rk">${eq.map((e, i) => `<div style="--p:${e.pts / mx * 100}%"><b>${i + 1}</b><span>${esc(e.nome)}<br><small>${e.vit} ${e.vit === 1 ? 'vitória' : 'vitórias'} em ${e.jogos} ${e.jogos === 1 ? 'jogo' : 'jogos'}</small></span><b>${e.pts}</b></div>`).join('')}</div><h3 class="t">Últimos jogos</h3>${hist.slice(0, 6).map(g => `<div class="lei"><div><b>${g.ep ? esc(D.ser[g.ep - 1].nome) : 'Todas as palavras'}</b><p>${new Date(g.dia).toLocaleDateString('pt-BR')}: ${g.res.map(x => `${esc(x.nome)} ${x.pts}`).join(', ')}</p></div></div>`).join('')}${S.lider ? '<button class="sec" id="dz" style="margin-top:16px">Desfazer o último jogo</button>' : ''}` : `<p class="big">Nenhum jogo ainda</p><p>Os pontos aparecem aqui depois do primeiro jogo ao vivo. O 1º lugar leva 10, o 2º leva 7 e o 3º leva 5.</p><a class="bt" href="#conduzir">Conduzir um jogo</a>`;
  if ($('#dz')) $('#dz').onclick = () => { if (!rede) return aviso('Apagar o último jogo do ranking?', 'Apagar', () => { S.hist.pop(); salvar(); ranking() }); const d = document.createElement('dialog'); d.innerHTML = '<form style="padding:22px"><label for="pz">Senha da liderança<input id="pz" type="password" autocomplete="off"></label><button>Apagar o último jogo</button></form>'; document.body.append(d); d.onclose = () => d.remove(); $('form', d).onsubmit = async e => { e.preventDefault(); try { await api('temporada/desfazer', { pin: $('#pz').value }); d.close(); ranking() } catch (x) { aviso(x.message) } }; d.showModal() };
}
