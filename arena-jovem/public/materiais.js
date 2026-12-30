// Biblioteca de downloads. Os tamanhos vêm de arquivos.js, gerado por montar_site.py.
const B = 'baixar/', d2 = n => String(n).padStart(2, '0');
const doc = { estudo: n => `${B}estudos/Arena_Jovem_Palavra_${d2(n)}_Estudo.pdf`, slides: n => `${B}slides/Arena_Jovem_Palavra_${d2(n)}_Slides.pptx`, celula: n => `${B}celula/Arena_Jovem_Palavra_${d2(n)}_Celula.pdf` };
const vd = f => `${B}videos/Arena_Jovem_${f}.mp4`, fu = f => `${B}fundos/Arena_Jovem_Fundo_${f}.mp4`;
// item: { t: título, d: descrição, u: arquivo | z: prefixo das artes que vão em ZIP, c: capa }
const MAT = [
  ['livro', 'Livro e guias', [
    { t: 'Livro completo da série', d: 'As 18 palavras com estudo, dinâmica, músicas e ideias para pregar. 104 páginas.', u: B + 'livro/Arena_Jovem_Livro_da_Serie.pdf' },
    { t: 'Folhas da célula, as 18', d: 'Uma página por palavra: quebra-gelo, leitura, perguntas, desafio e oração. Boa para imprimir.', u: B + 'livro/Arena_Jovem_Folhas_da_Celula.pdf' }]],
  ['videos', 'Vídeos para o telão', [
    { t: 'Abertura da série', d: 'Com trap e narração. 57 segundos, Full HD.', u: vd('Abertura_da_Serie'), c: 'abertura' },
    { t: 'Loop antes do culto', d: 'Para deixar repetindo enquanto a galera chega.', u: vd('Loop_antes_do_culto'), c: 'loop' },
    { t: 'Contagem de 5 minutos', d: 'Contagem regressiva com a cara da série.', u: vd('Contagem_5_minutos'), c: 'contagem' },
    { t: 'Abertura, versão leve', d: 'Para mandar no WhatsApp.', u: 'm/abertura.mp4', c: 'abertura' },
    ...[['multidao', 'Multidão'], ['biblia', 'Bíblia'], ['aguas', 'Águas'], ['tunel', 'Túnel'], ['fumaca', 'Fumaça'], ['back_to_basic', 'Back to Basic']].map(([f, t]) => ({ t: 'Fundo ' + t, d: 'Sem som, 10 segundos, repete sem corte. Para letra de música.', u: fu(f), c: 'f_' + f }))]],
  ['som', 'Trilhas', TRI.map(t => ({ t: t[1], d: t[2][0].toUpperCase() + t[2].slice(1) + '.', u: `m/som/${t[0]}.mp3` }))],
  ['artes', 'Artes do culto', [
    { t: 'Logo do Arena', d: 'Branco e preto, em vetor (SVG) e em PNG sem fundo.', u: B + 'logo/Arena_Jovem_Logo.zip' },
    { t: 'Momentos do culto', d: 'Boas-vindas, louvor, palavra, oração, oferta, avisos, apelo e batismo.', z: 'momento' }, { t: 'Arte principal da série', d: 'Arte da série, logo e Back to Basic.', z: 'serie' },
    { t: 'Aberturas de fase', d: 'Ganhar, Consolidar, Discipular e Enviar, com a pergunta de cada uma.', z: 'fase' }, { t: 'Declaração final', d: 'Telas para a última palavra da série.', z: 'fim' }]],
  ['redes', 'Redes sociais', [
    { t: 'Reel de apresentação', d: 'Vertical, 41 segundos, pronto para postar.', u: vd('Reel_apresentacao'), c: 'reel' }, { t: 'Posts e carrossel da série', d: 'Para o feed.', z: 'post' }, { t: 'Stories da série', d: 'Convites, enquetes e fases.', z: 'story' },
    { t: 'Legendas prontas', d: 'Troque o que está entre colchetes: endereço, horário e título.', u: B + 'livro/Arena_Jovem_Legendas_Redes.txt' }]]
];
const doZip = k => D.geral.filter(a => a.startsWith(k + '-')).map(a => `m/geral/${a}.jpg`), artesDe = s => s.art.map(a => `m/p${s.n}/${a}.jpg`);
const tam = l => { const t = [l].flat().reduce((a, u) => a + (ARQ[u] || 0), 0); return t ? t < 1e6 ? Math.max(1, Math.round(t / 1e3)) + ' KB' : (t / 1e6).toFixed(t < 1e7 ? 1 : 0).replace('.', ',') + ' MB' : '' };
const tipo = u => ({ pdf: 'PDF', mp4: 'Vídeo', mp3: 'MP3', pptx: 'PowerPoint', txt: 'Texto', zip: 'ZIP' })[u.split('.').pop()];
const nomeU = u => u.startsWith(B) ? u.split('/').pop() : nomeArq(u);
const link = (u, t, cl = 'bt') => !NOART && NUVEM[u] ? `<a class="${cl}" href="https://drive.google.com/uc?export=download&id=${NUVEM[u]}" ${ext} data-arq="${u}">${t}</a>` : `<a class="${cl}" href="${u}" download="${nomeU(u)}" data-arq="${u}">${t}</a>`;
function item(x) {
  const l = x.u || doZip(x.z), q = x.z ? `ZIP com ${l.length} imagens` : tipo(x.u), v = x.c && x.c !== 'reel';
  return `<div class="mat ${v ? 'vid' : ''}" data-b="${esc(chave(x.t + ' ' + x.d + ' ' + q))}">${v ? `<button class="ver" data-vv="${x.u}" aria-label="Assistir ${esc(x.t)}"><img src="m/video/${x.c}.jpg" alt="" loading="lazy" width="640" height="360"></button>` : ''}<div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><small>${q}, ${tam(l)}</small></div><div class="ac">${x.u ? link(x.u, 'Baixar') : `<button data-zip="${x.z}">Baixar</button>`}${x.z ? `<a class="bt sec" href="#kit-${x.z}">Ver</a>` : /mp4$/.test(x.u) && !v ? `<button class="sec" data-vv="${x.u}">Assistir</button>` : ''}</div></div>`;
}
const chave = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const docs = s => [[link(doc.estudo(s.n), 'Estudo em PDF', 'bt sec'), doc.estudo(s.n)], [link(doc.slides(s.n), 'Slides', 'bt sec'), doc.slides(s.n)], [link(doc.celula(s.n), 'Folha da célula', 'bt sec'), doc.celula(s.n)], [`<button class="sec" data-pal="${s.n}">Artes em ZIP</button>`, artesDe(s)]];
function ligaMat(el) {
  $$('[data-arq]', el).forEach(a => a.onclick = e => { if (NOART || window.PARTES?.[a.dataset.arq]) { e.preventDefault(); baixar([a.dataset.arq], a.download, a) } else aviso(NUVEM[a.dataset.arq] ? 'O vídeo baixa pelo Google Drive.' : 'Baixando. Confira a pasta de downloads.') });
  $$('[data-zip]', el).forEach(b => b.onclick = () => baixar(doZip(b.dataset.zip), `Arena_Jovem_${b.dataset.zip}.zip`, b));
  $$('[data-pal]', el).forEach(b => b.onclick = () => baixar(artesDe(D.ser[b.dataset.pal - 1]), `Arena_Jovem_Palavra_${d2(b.dataset.pal)}_Artes.zip`, b));
  $$('[data-vv]', el).forEach(b => b.onclick = () => assistir(b.dataset.vv));
}
// Assistir no site usa a cópia leve; só o botão Baixar puxa o arquivo grande (poupa o limite da hospedagem).
const leve = u => { const l = /Abertura/.test(u) ? 'm/abertura.mp4' : u.replace('baixar/videos/Arena_Jovem_', 'm/ver/'); return !NOART && ARQ[l] ? l : u };
async function assistir(u) {
  const d = document.createElement('dialog'); const nv = !NOART && NUVEM[u]; d.innerHTML = `${nv ? `<iframe class="nv ${/Reel/.test(u) ? 'alto' : ''}" src="https://drive.google.com/file/d/${nv}/preview" allow="autoplay; fullscreen" allowfullscreen title="Vídeo"></iframe>` : `<video controls autoplay playsinline ${/fundos/.test(u) ? 'loop muted' : ''}></video>`}<div class="lin">${link(u, 'Baixar')}<button class="sec" data-f>Fechar</button></div>`; document.body.append(d); ligaMat(d);
  $('[data-f]', d).onclick = () => d.close(); d.onclick = e => e.target === d && d.close(); d.onclose = () => d.remove(); d.showModal();
  const v = $('video', d); if (!v) return; if (window.PARTES?.[u]) try { v.src = URL.createObjectURL(await pegar(u)) } catch { aviso('Não consegui abrir o vídeo.') } else v.src = leve(u);
}
let filtro = 'tudo';
function materiais(g) {
  filtro = MAT.some(m => m[0] === g) || g === 'palavra' ? g : 'tudo'; const F = [['tudo', 'Tudo'], ['palavra', 'Por palavra'], ...MAT.map(m => [m[0], m[1]])];
  app.innerHTML = `<section class="faixa cab-mat"><h1>Materiais</h1><p class="sub">Tudo aberto, sem senha. Baixe o que precisar e use no seu culto e na sua célula.</p>
    <label class="busca">Procurar<input type="search" id="bq" placeholder="Exemplo: samaritana, contagem, stories" autocomplete="off"></label><div class="lin fil" role="group" aria-label="Filtrar materiais">${F.map(([k, t]) => `<button class="chip" data-g="${k}" aria-pressed="${k === filtro}">${t}</button>`).join('')}</div></section>
    <p class="nada faixa" hidden></p>
    <section class="faixa papel gr" data-s="palavra"><h2>Por palavra</h2>${D.ser.map(s => `<div class="lp" data-b="${esc(chave(`${s.nome} ${s.ref} ${D.fases[s.fase].nome} ${s.tema} ${s.obj} ${s.pontos.flat().join(' ')} ${s.din.nome} palavra ${s.n} estudo slides powerpoint folha celula artes`))}"><a class="nm" href="#p${s.n}"><b class="an">${s.n}</b><span><strong>${esc(s.nome)}</strong><small>${esc(s.ref)}</small></span></a><div class="qt">${docs(s).map(x => x[0]).join('')}</div></div>`).join('')}</section>`
    + MAT.map(([k, t, l], i) => `<section class="faixa gr ${i % 2 ? 'papel' : ''}" data-s="${k}"><h2>${t}</h2><div class="${k === 'videos' ? 'vids' : 'mats'}">${l.map(item).join('')}</div></section>`).join('');
  const ver = () => {
    const q = chave($('#bq').value.trim()).split(/\s+/).filter(Boolean); let n = 0;
    $$('.gr').forEach(s => { let k = 0; const on = filtro === 'tudo' || s.dataset.s === filtro; $$('[data-b]', s).forEach(e => { const v = on && q.every(w => e.dataset.b.includes(w)); e.hidden = !v; k += v }); s.hidden = !k; n += k });
    $('.nada').hidden = !!n; $('.nada').textContent = `Nada com “${$('#bq').value.trim()}”${filtro === 'tudo' ? '. Tente o número da palavra ou o livro da Bíblia.' : ' neste filtro. Toque em Tudo para procurar em toda a área.'}`;
    $$('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === filtro));
  };
  $('#bq').oninput = ver; $$('[data-g]').forEach(b => b.onclick = () => { filtro = b.dataset.g; history.replaceState(null, '', '#materiais' + (filtro === 'tudo' ? '' : '-' + filtro)); ver() }); ligaMat(app); ver();
}

/* levar o roteiro para outro aparelho, sem conta */
function trocar(s) {
  const d = document.createElement('dialog'), n = s.n; d.innerHTML = `<div class="cxd"><h2>Levar para outro aparelho</h2><p>1. Neste aparelho, envie o arquivo do roteiro para você mesmo, por WhatsApp ou e-mail.</p><button id="ev">Enviar arquivo</button><p style="margin-top:22px">2. No outro aparelho, abra esta mesma tela e escolha o arquivo.</p><label class="bt sec" style="margin:0">Abrir arquivo<input type="file" id="ar" accept=".txt,text/plain" class="oculto"></label><div style="margin-top:26px"><button class="chip" data-f>Fechar</button></div></div>`;
  document.body.append(d); d.onclose = () => d.remove(); $('[data-f]', d).onclick = () => d.close(); d.showModal();
  $('#ev').onclick = async () => {
    const p = P(n), f = new File([JSON.stringify({ arena: 1, n, d: { rot: roteiro(s), prep: p.prep, lido: p.lido, data: p.data, alvo: p.alvo } })], `Roteiro_Palavra_${n}_Arena_Jovem.txt`, { type: 'text/plain' });
    if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer:coarse)').matches) try { return await navigator.share({ files: [f] }) } catch (e) { if (e.name === 'AbortError') return } entregar(f, f.name);
  };
  $('#ar').onchange = async e => {
    try {
      const x = JSON.parse(await e.target.files[0].text()), a = D.ser[x.n - 1]; if (x.arena !== 1 || !a) throw 0; const c = catalogo(a), o = x.d, li = l => (Array.isArray(l) ? l : []).filter(y => typeof y === 'string').slice(0, 60);
      const rot = o.rot.filter(b => Object.hasOwn(c, b.k)).map(b => ({ k: b.k, min: Math.min(90, Math.max(0, Math.round(+b.min) || 0)), txt: String(b.txt ?? '').slice(0, 9000) })); if (!rot.length) throw 0;
      const antes = S.ser[x.n]; S.ser[x.n] = { rot, prep: li(o.prep), lido: li(o.lido), data: /^\d{4}-\d\d-\d\d$/.test(o.data) ? o.data : '', alvo: Math.min(180, Math.max(5, +o.alvo || 45)), t: 0 }; salvar(x.n); d.close();
      const al = `#p${x.n}-montar`; location.hash === al ? rota() : location.hash = al; aviso(`Roteiro da palavra ${x.n} aberto aqui.`, 'Desfazer', () => { if (antes) S.ser[x.n] = antes; else delete S.ser[x.n]; guarda(CH, S); rota() });
    } catch { d.close(); aviso('Este arquivo não é um roteiro da Arena Jovem.') }
  };
}
