// Regras do jogo ao vivo. "kv" é o armazenamento (Netlify Blobs no ar, memória nos testes).
import { createHash, randomInt, randomBytes, timingSafeEqual } from 'node:crypto';

const DUR_MAX = 60, FOLGA = 2500, MAX_JOG = 300, VALE = 24 * 3600e3;
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const cod = n => Array.from({ length: n }, () => LETRAS[randomInt(LETRAS.length)]).join('');
const h = s => createHash('sha256').update(s).digest('hex');
const tok = (key, pid) => h(key + ':' + pid).slice(0, 16);
const igual = (a, b) => timingSafeEqual(Buffer.from(h(String(a))), Buffer.from(h(String(b))));
const b64 = s => Buffer.from(s).toString('base64url');
const limpa = (s, n) => String(s ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n);
class Erro extends Error { constructor(st, m) { super(m); this.st = st } }
const PTS_TEMP = [10, 7, 5, 4, 3, 2];

export function criarJogo({ kv, pin, QUIZ, agora = () => Date.now() }) {
  const ler = async c => {
    if (!/^[A-Z0-9]{4}$/.test(c)) throw new Erro(404, 'Código não encontrado.');
    const s = await kv.get('sala/' + c);
    if (!s || agora() - s.criado > VALE) throw new Erro(404, 'Código não encontrado.');
    return s;
  };
  const jogadores = async s => (await kv.list(`jog/${s.cod}/`)).map(k => {
    const [pid, eq, nome] = k.split('/')[2].split('~');
    return { pid, eq: +eq, nome: Buffer.from(nome, 'base64url').toString() };
  }).filter(j => !s.fora.includes(j.pid));
  const respostas = async s => {
    const m = {};
    for (const k of await kv.list(`resp/${s.cod}/${s.qi}/`)) {
      const [pid, a, ms] = k.split('/')[3].split('~');
      if (!m[pid] || +ms < m[pid].ms) m[pid] = { a: +a, ms: +ms };   // vale a primeira
    }
    return m;
  };
  const apagar = async c => { for (const p of [`jog/${c}/`, `resp/${c}/`]) for (const k of await kv.list(p)) await kv.del(k) };
  const exigePin = async p => {
    if (!pin) throw new Erro(503, 'A senha da liderança ainda não foi configurada no site.');
    if (!igual(p, pin)) { await new Promise(r => setTimeout(r, 700)); throw new Erro(403, 'Senha da liderança incorreta.') }
  };
  // O que os celulares podem ver. A resposta certa só sai depois de revelar.
  const publico = s => {
    const q = s.qs[s.qi], fechada = s.fase !== 'pergunta';
    return {
      cod: s.cod, ep: s.ep, fase: s.fase, qi: s.qi, total: s.qs.length, dur: s.dur, equipes: s.equipes, agora: agora(), t0: s.t0,
      q: q && s.fase !== 'espera' ? { p: q.p, o: q.o, ...(fechada ? { c: q.c, pq: q.pq } : {}) } : null,
      cont: fechada ? s.cont : null, eqp: s.eqp, top: s.top, pl: s.pl, n: s.n
    };
  };

  const api = {
    async criar(b) {
      await exigePin(b.pin);
      const ep = +b.ep || 0, banco = ep ? QUIZ[ep] : Object.values(QUIZ).flat();
      if (!banco) throw new Erro(400, 'Palavra inválida.');
      const equipes = (Array.isArray(b.equipes) ? b.equipes : []).map(e => limpa(e, 18)).filter(Boolean).slice(0, 6);
      if (equipes.length < 2 || new Set(equipes).size < equipes.length) throw new Erro(400, 'Use de 2 a 6 equipes com nomes diferentes.');
      const mist = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
      const qs = mist(banco).slice(0, Math.min(Math.max(+b.n || 6, 3), 12)).map(q => { const o = mist(q.slice(1, 5)); return { p: q[0], o, c: o.indexOf(q[1]), pq: q[5] } });
      for (const k of await kv.list('sala/')) { const v = await kv.get(k); if (!v || agora() - v.criado > VALE) { await apagar(k.slice(5)); await kv.del(k) } }
      let c; do c = cod(4); while (await kv.get('sala/' + c));
      const s = { cod: c, key: randomBytes(16).toString('hex'), ep, criado: agora(), fase: 'espera', qi: -1, t0: 0, dur: Math.min(Math.max(+b.dur || 20, 10), DUR_MAX), equipes, qs, fora: [], eqp: equipes.map(() => 0), pts: {}, pl: {}, top: [], cont: null, n: 0 };
      await kv.set('sala/' + c, s);
      return { cod: c, key: s.key };
    },
    async estado(c) { return publico(await ler(c)) },
    async entrar(c, b) {
      const s = await ler(c);
      if (s.fase === 'fim') throw new Erro(409, 'Esse jogo já terminou.');
      const nome = limpa(b.nome, 14), eq = +b.eq;
      if (nome.length < 2) throw new Erro(400, 'Escreva um apelido com pelo menos 2 letras.');
      if (!s.equipes[eq]) throw new Erro(400, 'Escolha uma equipe.');
      const js = await jogadores(s);
      if (js.length >= MAX_JOG) throw new Erro(409, 'A sala está cheia.');
      if (js.some(j => j.nome.toLowerCase() === nome.toLowerCase())) throw new Erro(409, 'Esse apelido já está em uso. Escolha outro.');
      const pid = cod(8);
      await kv.set(`jog/${s.cod}/${pid}~${eq}~${b64(nome)}`, 1);
      return { pid, tok: tok(s.key, pid), nome, eq };
    },
    async responder(c, b) {
      const s = await ler(c), ms = agora() - s.t0;
      if (!igual(b.tok, tok(s.key, b.pid)) || s.fora.includes(b.pid)) throw new Erro(403, 'Entre de novo no jogo.');
      if (s.fase !== 'pergunta' || +b.q !== s.qi || ms > s.dur * 1000 + FOLGA) throw new Erro(409, 'O tempo acabou.');
      const a = +b.a; if (!(a >= 0 && a < 4)) throw new Erro(400, 'Resposta inválida.');
      await kv.set(`resp/${s.cod}/${s.qi}/${b.pid}~${a}~${ms}`, 1);
      return { ok: 1 };
    },
    async painel(c, key) {
      const s = await ler(c); if (!igual(key, s.key)) throw new Erro(403, 'Só quem criou a sala controla o jogo.');
      const js = await jogadores(s), r = s.fase === 'pergunta' ? await respostas(s) : {};
      return { ...publico(s), jog: js, resp: js.filter(j => r[j.pid]).length };
    },
    async acao(c, b) {
      const s = await ler(c); if (!igual(b.key, s.key)) throw new Erro(403, 'Só quem criou a sala controla o jogo.');
      if (b.acao === 'tirar') { if (!s.fora.includes(b.pid)) s.fora.push(String(b.pid)) }
      else if (b.acao === 'perguntar') {
        if (s.fase === 'pergunta' || s.fase === 'fim') return publico(s);
        if (s.qi + 1 >= s.qs.length) throw new Erro(409, 'Não há mais perguntas.');
        s.qi++; s.fase = 'pergunta'; s.t0 = agora(); s.cont = null; s.n = (await jogadores(s)).length;
      }
      else if (b.acao === 'revelar') {
        if (s.fase !== 'pergunta') return publico(s);
        const js = await jogadores(s), r = await respostas(s), certa = s.qs[s.qi].c;
        s.cont = [0, 0, 0, 0]; const soma = s.equipes.map(() => [0, 0]), ganho = {};
        for (const j of js) {
          const x = r[j.pid]; let g = 0;
          if (x) { s.cont[x.a]++; if (x.a === certa) g = Math.round(1000 - 500 * Math.min(x.ms / (s.dur * 1000), 1)) }
          ganho[j.pid] = g; s.pts[j.pid] = (s.pts[j.pid] || 0) + g; soma[j.eq][0] += g; soma[j.eq][1]++;
        }
        soma.forEach(([t, n], i) => { if (n) s.eqp[i] += Math.round(t / n) });   // média: equipe grande não leva vantagem
        const ord = [...js].sort((a, b) => s.pts[b.pid] - s.pts[a.pid]);
        s.top = ord.slice(0, 5).map(j => ({ nome: j.nome, eq: j.eq, pts: s.pts[j.pid] }));
        s.pl = Object.fromEntries(ord.map((j, i) => [j.pid, [s.pts[j.pid], i + 1, ganho[j.pid]]]));
        s.n = js.length; s.fase = 'revelada';
      }
      else if (b.acao === 'fim') {
        if (s.fase === 'fim') return publico(s);
        s.fase = 'fim';
        if (s.qi >= 0 && b.vale !== false) {
          const t = await kv.get('temporada') || { hist: [] }, ord = s.equipes.map((nome, i) => ({ nome, p: s.eqp[i] })).sort((a, b) => b.p - a.p);
          const res = ord.map(o => ({ nome: o.nome, pts: o.p ? PTS_TEMP[ord.findIndex(x => x.p === o.p)] : 0 }));
          t.hist.push({ cod: s.cod, ep: s.ep, dia: agora(), res }); await kv.set('temporada', t);
        }
        await kv.set('sala/' + s.cod, s); await apagar(s.cod); return publico(s);
      }
      else throw new Erro(400, 'Ação inválida.');
      await kv.set('sala/' + s.cod, s); return publico(s);
    },
    async temporada() {
      const t = await kv.get('temporada') || { hist: [] }, m = {};
      for (const g of t.hist) g.res.forEach((r, i) => { const x = m[r.nome] ??= { nome: r.nome, pts: 0, jogos: 0, vit: 0 }; x.pts += r.pts; x.jogos++; if (r.pts === PTS_TEMP[0]) x.vit++ });
      return { on: 1, eq: Object.values(m).sort((a, b) => b.pts - a.pts), hist: t.hist.slice(-18).reverse() };
    },
    async desfazer(b) { await exigePin(b.pin); const t = await kv.get('temporada'); if (t?.hist.length) { t.hist.pop(); await kv.set('temporada', t) } return api.temporada() }
  };

  return async function rota(metodo, caminho, corpo, query) {
    const p = caminho.replace(/^\/api\/?/, '').split('/').filter(Boolean), G = metodo === 'GET', P = metodo === 'POST';
    try {
      let r, cache = 0;
      if (p[0] === 'temporada' && G) { r = await api.temporada(); cache = 5 }
      else if (p[0] === 'temporada' && p[1] === 'desfazer' && P) r = await api.desfazer(corpo);
      else if (p[0] === 'sala' && !p[1] && P) r = await api.criar(corpo);
      else if (p[0] === 'sala' && p[1] && !p[2] && G) { r = await api.estado(p[1].toUpperCase()); cache = 1 }
      else if (p[0] === 'sala' && p[2] === 'painel' && P) r = await api.painel(p[1].toUpperCase(), corpo.key);
      else if (p[0] === 'sala' && p[2] === 'entrar' && P) r = await api.entrar(p[1].toUpperCase(), corpo);
      else if (p[0] === 'sala' && p[2] === 'responder' && P) r = await api.responder(p[1].toUpperCase(), corpo);
      else if (p[0] === 'sala' && p[2] === 'acao' && P) r = await api.acao(p[1].toUpperCase(), corpo);
      else throw new Erro(404, 'Não encontrado.');
      return { st: 200, r, cache };
    } catch (e) {
      if (e instanceof Erro) return { st: e.st, r: { erro: e.message }, cache: 0 };
      console.error(e); return { st: 500, r: { erro: 'Algo falhou no servidor. Tente de novo.' }, cache: 0 };
    }
  };
}
