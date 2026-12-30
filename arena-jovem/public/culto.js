// Agenda, palavra da semana, kit do sábado, página do líder de célula, WhatsApp e outras séries.
const ISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const CAL = (() => {                                                        // data de cada palavra, pulando os sábados sem série
  const c = {}; if (!dia(AGENDA.inicio)) return c; const d = dia(AGENDA.inicio);
  for (const s of D.ser) { while (AGENDA.pula.includes(ISO(d))) d.setDate(d.getDate() + 7); c[s.n] = AGENDA.datas[s.n] || ISO(d); d.setDate(d.getDate() + 7) }
  return c;
})();
const temAgenda = () => !!CAL[1];
const daSemana = () => D.ser.filter(s => falta(CAL[s.n]) >= 0).sort((a, b) => falta(CAL[a.n]) - falta(CAL[b.n]))[0];   // a próxima; no dia do culto ainda é a de hoje
const curta = d => dia(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });

/* WhatsApp: só no site público, porque os links do artefato não abrem para outras pessoas */
const BASE = location.origin + location.pathname.replace(/index\.html$/, '');
const zapUrl = t => 'https://wa.me/?text=' + encodeURIComponent(t);
const zapBt = (t, r = 'WhatsApp', cl = 'bt sec') => NOART ? '' : `<a class="${cl}" href="${esc(zapUrl(t))}" ${ext}>${r}</a>`;
const cabZap = s => `*${s.nome}*\nPalavra ${s.n} da série ${SERIE.nome}\n${s.ref}${CAL[s.n] ? `\n${quando(CAL[s.n]).split(',').slice(0, 2).join(',')}${AGENDA.hora ? ', ' + AGENDA.hora : ''}` : ''}`;
const zapDoc = (s, nome, u) => `${cabZap(s)}\n\n${nome}:\n${BASE + u}`;
const zapTudo = s => `${cabZap(s)}\n\nEstudo:\n${BASE + doc.estudo(s.n)}\n\nSlides:\n${BASE + doc.slides(s.n)}\n\nFolha da célula:\n${BASE + doc.celula(s.n)}\n\nTudo desta palavra:\n${BASE}#p${s.n}-artes`;
const zapCel = s => `*Célula da semana: ${s.nome}*\n${s.ref}\n\nAbra o encontro no celular:\n${BASE}#celula${s.n}\n\nFolha para imprimir:\n${BASE + doc.celula(s.n)}`;
async function mandarArte(u, bt) {                                          // no celular vai a imagem; no computador vai o link
  const t = bt.textContent; bt.disabled = true;
  try { const f = new File([await pegar(u)], nomeArq(u), { type: 'image/jpeg' }); if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer:coarse)').matches) await navigator.share({ files: [f] }); else open(zapUrl(BASE + u), '_blank', 'noopener') }
  catch (e) { if (e.name !== 'AbortError') open(zapUrl(BASE + u), '_blank', 'noopener') }
  bt.disabled = false; bt.textContent = t;
}

/* kit do sábado: um ZIP com tudo o que muda de uma semana para a outra */
const kitDe = s => [doc.slides(s.n), doc.estudo(s.n), doc.celula(s.n), ...artesDe(s), ...doZip('momento')];
const pastaKit = u => (/slides\//.test(u) ? '1_Slides/' : /estudos\//.test(u) ? '2_Estudo/' : /celula\//.test(u) ? '3_Celula/' : /telao-/.test(u) ? '4_Artes_da_palavra/Telao/' : /m\/p\d/.test(u) ? '4_Artes_da_palavra/Redes_sociais/' : '5_Momentos_do_culto/') + (u.startsWith('m/') ? u.split('/').pop() : nomeU(u));
const kitBt = (s, r = 'Baixar o kit', cl = '') => `<button class="${cl}" data-kit="${s.n}">${r}</button>`;
function ligaKit(el) {
  $$('[data-kit]', el).forEach(b => b.onclick = async () => { const s = D.ser[b.dataset.kit - 1]; if (await baixar(kitDe(s), `Arena_Jovem_Kit_Palavra_${d2(s.n)}.zip`, b, pastaKit)) aviso('Kit baixado. Os vídeos do telão são os mesmos toda semana.', 'Ver vídeos', () => location.hash = '#materiais-videos') });
  $$('[data-mandar]', el).forEach(b => b.onclick = () => mandarArte(b.dataset.mandar, b));
}
const kitCaixa = s => `<div class="kit"><div><h2>Kit do sábado</h2><p>Slides, estudo, folha da célula, artes da palavra e momentos do culto em um ZIP de ${tam(kitDe(s))}.</p></div><div class="lin">${kitBt(s)}${zapBt(zapTudo(s), 'Mandar links no WhatsApp')}</div></div>`;

/* início: palavra da semana e outras séries */
function semana() {
  const s = daSemana(); if (!s) return ''; const f = falta(CAL[s.n]), q = AGENDA.quem[s.n];
  return `<section class="faixa sem"><div class="semq"><a class="cartaz" href="#p${s.n}" aria-hidden="true" tabindex="-1" style="background-image:url(m/capa/${s.n}.jpg)"><span class="no an">${s.n}</span></a><div><h2>${f < 7 ? 'Palavra da semana' : 'Próxima palavra'}</h2><p class="big">${esc(s.nome)}</p><p>${esc(s.ref)}. ${esc(quando(CAL[s.n]).replace(/^./, c => c.toUpperCase()))}${AGENDA.hora ? ', às ' + esc(AGENDA.hora) : ''}.${q ? ` Quem prega: <b>${esc(q)}</b>.` : ''}</p><div class="lin"><a class="bt" href="#p${s.n}">Abrir a palavra</a>${kitBt(s, 'Kit do sábado', 'sec')}<a class="bt sec" href="#celula${s.n}">Célula</a></div></div></div></section>`;
}
const outras = () => SERIES.length < 2 ? '' : `<section class="faixa papel"><h2 style="margin-bottom:18px">Outras séries</h2><div class="mats">${SERIES.filter(s => !s.atual).map(s => `<div class="mat"><div><h3>${esc(s.nome)}</h3>${s.quando ? `<p>${esc(s.quando)}</p>` : ''}</div><div class="ac"><a class="bt sec" href="${esc(s.url)}">Abrir</a></div></div>`).join('')}</div></section>`;

/* agenda */
function agenda() {
  const w = daSemana(), linha = s => { const d = CAL[s.n], q = AGENDA.quem[s.n]; return `<a class="dt ${s === w ? 'ag' : ''} ${falta(d) < 0 ? 'foi' : ''}" href="#p${s.n}"><b class="an">${esc(curta(d))}</b><span><strong>${s.n}. ${esc(s.nome)}</strong><small>${esc(s.ref)}</small></span><i>${s === w ? 'Próxima' + (q ? ': ' : '') : ''}${esc(q || '')}</i></a>` };
  const zp = `*Agenda da série ${SERIE.nome}*\n\n${D.ser.map(s => `${dia(CAL[s.n]).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}: ${s.nome}${AGENDA.quem[s.n] ? ` (${AGENDA.quem[s.n]})` : ''}`).join('\n')}\n\n${BASE}#agenda`;
  app.innerHTML = `<section class="faixa cab-mat"><h1>Agenda</h1><p class="sub">De ${esc(curta(CAL[1]))} a ${esc(curta(CAL[D.ser.length]))}, ${D.ser.length} palavras${AGENDA.hora ? ', sempre às ' + esc(AGENDA.hora) : ''}.</p><div class="lin">${zapBt(zp, 'Mandar no WhatsApp')}</div></section>`
    + D.fases.map((f, i) => `<section class="faixa ${i % 2 ? '' : 'papel'}"><h2 style="margin-bottom:18px">${esc(f.nome)}</h2>${D.ser.filter(s => s.fase === i).map(linha).join('')}</section>`).join('');
}

/* líder de célula */
function celulas() {
  const w = daSemana();
  app.innerHTML = `<section class="faixa cab-mat"><h1>Células</h1><p class="sub">Para quem lidera célula: o encontro pronto de cada palavra, com quebra-gelo, leitura, perguntas, desafio e oração.</p><div class="lin">${w ? `<a class="bt" href="#celula${w.n}">Célula da semana</a>` : ''}${link(B + 'livro/Arena_Jovem_Folhas_da_Celula.pdf', `Baixar as ${D.ser.length} folhas`, w ? 'bt sec' : 'bt')}</div></section>`
    + D.fases.map((f, i) => `<section class="faixa ${i % 2 ? '' : 'papel'}"><h2 style="margin-bottom:18px">${esc(f.nome)}</h2>${D.ser.filter(s => s.fase === i).map(s => `<a class="nm cel" href="#celula${s.n}"><b class="an">${s.n}</b><span><strong>${esc(s.nome)}</strong><small>${esc(s.ref)}. Quebra-gelo: ${esc(s.din.nome)}</small></span></a>`).join('')}</section>`).join('');
  ligaMat(app);
}
function celula(n) {
  const s = D.ser[n - 1], tot = D.ser.length;
  app.innerHTML = `<section class="capa" style="background-image:url(m/capa/${n}.jpg)"><small>Folha da célula, palavra ${n} de ${tot}</small>${tit(s)}<p>${esc(s.tema)}</p><div class="lin">${link(doc.celula(n), 'Baixar para imprimir')}${zapBt(zapCel(s), 'Mandar no WhatsApp')}</div></section>
  <section class="faixa folha"><h2>1. Quebre o gelo</h2><h3 class="t">${esc(s.din.nome)}, ${s.din.min} minutos</h3><p><b>Material:</b> ${esc(s.din.mat)}</p><ol class="pas">${s.din.passos.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ol><p class="am"><b>Amarre assim:</b> ${esc(s.din.amarra)}</p>
  <h2>2. Leiam juntos</h2><div><a class="ref" href="${biblia(s.ref)}" ${ext}>Ler ${esc(s.ref)}</a></div><p class="am"><b>Para ler durante a semana:</b> ${esc(s.comp.join('; '))}.</p>
  <h2>3. Conversem</h2><ol class="pas">${s.per.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ol>
  <div class="mis"><h2>4. Desafio da semana</h2><p>${esc(s.desafio)}</p></div>
  <h2>5. Orem uns pelos outros</h2><p>${esc(IDEIAS[n].ora)}</p>
  <nav class="lin vai" aria-label="Outras folhas">${n > 1 ? `<a class="bt sec" href="#celula${n - 1}">Palavra ${n - 1}</a>` : ''}${n < tot ? `<a class="bt sec" href="#celula${n + 1}">Palavra ${n + 1}</a>` : ''}<a class="bt sec" href="#celula">Todas</a></nav></section>`;
  ligaMat(app);
}
