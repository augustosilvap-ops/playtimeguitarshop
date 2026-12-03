// Rotina diária do Nexus, sem IA: notícias + números + alertas. Grava em "nexus:briefing".
// Roda pela rotina agendada da Vercel (api/cron.js) e, se ela falhar, na primeira visita do dia.
import * as kv from "./kv.js";
import { pedidos, estoqueBaixo, windsor, shopifyPronta } from "./fontes.js";

const TZ = "America/Sao_Paulo";
const diaBR = (d = new Date()) => d.toLocaleDateString("pt-BR", { timeZone: TZ });
const isoBR = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: TZ }); // AAAA-MM-DD
const BRL = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const DIA = 864e5;
const NOMES = { ruah: "RUAH", aug: "@augustosilva.p", ml: "Mercado Livre", pq: "Pequeninos do Reino", s360: "Sales360Pro", bro: "Brothers Supply" };

// ---------- notícias (Google Notícias) ----------
const Q = {
  moda: ["streetwear Brasil", "moda cristã marca", "marca de roupa Instagram Reels"],
  negocios: ["Mercado Livre vendedores", "Natal 2026 e-commerce", "inteligência artificial vendas online"],
  infantil: ["YouTube infantil conteúdo", "animação infantil série"],
};
const LIM = { moda: 4, negocios: 4, infantil: 3 };
const dec = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
async function feed(q) {
  try {
    const r = await fetch("https://news.google.com/rss/search?" + new URLSearchParams({ q: q + " when:3d", hl: "pt-BR", gl: "BR", ceid: "BR:pt-419" }));
    if (!r.ok) return [];
    const x = await r.text();
    return [...x.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 3).map(([, it]) => {
      const g = (t) => dec((it.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || "");
      const fonte = g("source"); let titulo = g("title");
      if (fonte && titulo.endsWith(" - " + fonte)) titulo = titulo.slice(0, -(fonte.length + 3));
      return { titulo, url: g("link"), fonte, resumo: new Date(g("pubDate")).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) + " · busca: " + q };
    });
  } catch { return []; }
}
async function noticias(out) {
  for (const [k, qs] of Object.entries(Q)) {
    const seen = new Set(), list = [];
    for (const items of await Promise.all(qs.map(feed))) for (const it of items) if (it.titulo && !seen.has(it.titulo)) { seen.add(it.titulo); list.push(it); }
    out[k] = list.slice(0, LIM[k]);
  }
}

// ---------- números ----------
async function loja(out, snap, agora) {
  if (!shopifyPronta()) { out.falhas.push("Shopify não configurada"); return; }
  const { orders } = await pedidos();
  const t = (o) => new Date(o.createdAt).getTime();
  const soma = (L) => L.reduce((s, o) => s + (+o.totalPrice || 0), 0);
  const pagos = orders.filter((o) => o.financialStatus !== "VOIDED" && o.financialStatus !== "REFUNDED");
  const d1 = pagos.filter((o) => agora - t(o) < DIA), d7 = pagos.filter((o) => agora - t(o) < 7 * DIA);
  snap.pedidos7 = d7.length; snap.fat7 = Math.round(soma(d7) * 100) / 100;
  out.insights.push(d1.length
    ? `RUAH: ${plural(d1.length, "pedido", "pedidos")} nas últimas 24h (${BRL(soma(d1))}).`
    : "RUAH: nenhum pedido nas últimas 24h.");
  out.insights.push(`RUAH: ${plural(d7.length, "pedido", "pedidos")} em 7 dias, ${BRL(soma(d7))} de faturamento.`);
  const envio = orders.filter((o) => o.financialStatus === "PAID" && o.fulfillmentStatus !== "FULFILLED");
  const velhos = envio.filter((o) => agora - t(o) > 2 * DIA);
  if (velhos.length) out.alertas.push({ nivel: "urgente", titulo: `${plural(velhos.length, "pedido pago", "pedidos pagos")} há mais de 2 dias sem envio`, detalhe: velhos.map((o) => o.name).join(", ") });
  try {
    const baixo = await estoqueBaixo(3);
    if (baixo.length) out.alertas.push({ nivel: baixo.some((p) => p.totalInventory <= 0) ? "urgente" : "aviso", titulo: `Estoque baixo em ${plural(baixo.length, "produto", "produtos")}`, detalhe: baixo.map((p) => `${p.title} (${p.totalInventory})`).join(", ") });
  } catch { out.falhas.push("estoque (o app da Shopify precisa do acesso read_products)"); }
}

async function anuncios(out, snap, ontem) {
  const rows = await windsor("facebook", ["date", "campaign", "spend", "impressions"], "last_7d");
  const gasto = (L) => L.reduce((s, r) => s + (+r.spend || 0), 0);
  const g7 = gasto(rows), g1 = gasto(rows.filter((r) => r.date === ontem));
  snap.gasto7 = Math.round(g7 * 100) / 100;
  if (!g7) { out.alertas.push({ nivel: "aviso", titulo: "Anúncios parados há 7 dias", detalhe: "Nenhum investimento no Meta Ads na semana. Confira o saldo da conta." }); return; }
  out.insights.push(`Meta Ads: ${BRL(g1)} ontem, ${BRL(g7)} em 7 dias.`);
  if (!g1) out.alertas.push({ nivel: "urgente", titulo: "Anúncios pararam ontem", detalhe: "Teve gasto na semana, mas nada ontem. Pode ser saldo da conta ou campanha pausada." });
}

async function seguidores(out, snap, ant) {
  const f = ["account_name", "date", "followers_count"];
  const rows = await windsor("instagram", f, "last_7dT").catch(() => windsor("instagram", f, "last_7d"));
  const por = {};
  for (const r of rows) {
    if (!r.account_name || r.followers_count == null) continue;
    const a = (por[r.account_name] ||= []); a.push(r);
  }
  snap.seguidores = {};
  for (const [nome, L] of Object.entries(por)) {
    L.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const hoje = +L[L.length - 1].followers_count, ini = +L[0].followers_count;
    snap.seguidores[nome] = hoje;
    const ontem = ant?.seguidores?.[nome];
    const d1 = ontem != null ? hoje - ontem : null, d7 = hoje - ini;
    const s = (n) => (n > 0 ? "+" : "") + n.toLocaleString("pt-BR");
    out.insights.push(`@${nome}: ${hoje.toLocaleString("pt-BR")} seguidores` + (d1 != null ? ` (${s(d1)} desde ontem` + (L.length > 1 ? `, ${s(d7)} em 7 dias)` : ")") : L.length > 1 ? ` (${s(d7)} em 7 dias)` : "") + ".");
    if (d1 != null && d1 < -5) out.alertas.push({ nivel: "aviso", titulo: `@${nome} perdeu ${-d1} seguidores desde ontem`, detalhe: "Vale olhar o último post e os comentários." });
  }
}

async function tarefas(out, hojeIso) {
  const t = await kv.get("nexus:estado/tarefas");
  if (!t) return;
  const vistas = (await kv.get("nexus:tarefas_vistas")) || {}, novas = {};
  const paradas = [], abertas = {};
  for (const [proj, L] of Object.entries(t)) for (const x of L || []) {
    if (x.feito) continue;
    const id = proj + "|" + x.texto;
    novas[id] = vistas[id] || hojeIso;
    abertas[proj] = (abertas[proj] || 0) + 1;
    if ((Date.parse(hojeIso) - Date.parse(novas[id])) / DIA >= 7) paradas.push(`${NOMES[proj] || proj}: ${x.texto}`);
  }
  await kv.set("nexus:tarefas_vistas", novas);
  const total = Object.values(abertas).reduce((a, b) => a + b, 0);
  if (total) out.insights.push(`Tarefas abertas: ${total} (` + Object.entries(abertas).map(([p, n]) => `${NOMES[p] || p} ${n}`).join(", ") + ").");
  if (paradas.length) out.alertas.push({ nivel: "aviso", titulo: `${plural(paradas.length, "tarefa parada", "tarefas paradas")} há 7 dias ou mais`, detalhe: paradas.slice(0, 6).join(" · ") + (paradas.length > 6 ? ` · e mais ${paradas.length - 6}` : "") });
}

function semana(out, snap, hist, hojeIso) {
  const alvo = isoBR(new Date(Date.parse(hojeIso + "T12:00:00Z") - 7 * DIA));
  const a = hist.find((h) => h.iso === alvo);
  if (!a || a.fat7 == null || snap.fat7 == null) return;
  const dif = snap.fat7 - a.fat7, pct = a.fat7 ? Math.round((dif / a.fat7) * 100) : null;
  out.insights.push(`RUAH na semana: ${BRL(snap.fat7)} contra ${BRL(a.fat7)} na semana anterior` + (pct != null ? ` (${pct > 0 ? "+" : ""}${pct}%).` : "."));
}

export async function montar() {
  const agora = Date.now(), hojeIso = isoBR(), ontem = isoBR(new Date(agora - DIA));
  const out = { data: diaBR(), insights: [], alertas: [], falhas: [], fonte: "Rotina automática do Nexus (sem IA)", geradoEm: new Date(agora).toISOString() };
  const hist = kv.ready() ? (await kv.get("nexus:historico").catch(() => null)) || [] : [];
  const ant = hist.filter((h) => h.iso < hojeIso).at(-1);
  const snap = { iso: hojeIso };
  const passo = async (nome, fn) => { try { await fn(); } catch (e) { out.falhas.push(`${nome}: ${String(e.message).slice(0, 120)}`); } };
  // as notícias correm em paralelo; os números em sequência para manter a ordem dos insights
  await Promise.all([
    noticias(out),
    (async () => {
      await passo("loja", () => loja(out, snap, agora));
      await passo("anúncios", () => anuncios(out, snap, ontem));
      await passo("seguidores", () => seguidores(out, snap, ant));
      if (kv.ready()) await passo("tarefas", () => tarefas(out, hojeIso));
    })(),
  ]);
  semana(out, snap, hist, hojeIso);
  if (out.falhas.length) out.insights.push("Não consegui ler hoje: " + out.falhas.join("; ") + ".");
  if (kv.ready()) {
    await kv.set("nexus:historico", [...hist.filter((h) => h.iso !== hojeIso), snap].slice(-90)).catch(() => {});
    await kv.set("nexus:briefing", out).catch(() => {});
  }
  return out;
}
