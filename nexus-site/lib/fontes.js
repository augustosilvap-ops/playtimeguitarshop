// Leitura das fontes (Shopify e Windsor) usada pelas rotas do site e pela rotina diária. Sem IA.
let cached = { token: null, exp: 0 };
async function shopifyToken(store) {
  const fixed = process.env.SHOPIFY_TOKEN;
  if (fixed) return fixed;
  const id = process.env.SHOPIFY_CLIENT_ID, secret = process.env.SHOPIFY_CLIENT_SECRET;
  if (!id || !secret) return null;
  if (cached.token && cached.exp > Date.now() + 60e3) return cached.token;
  const r = await fetch(`https://${store}/admin/oauth/access_token`, {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: secret }),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j?.access_token) throw new Error(`token ${r.status}: ${JSON.stringify(j)?.slice(0, 200)}`);
  cached = { token: j.access_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
  return cached.token;
}
export const shopifyPronta = () => !!(process.env.SHOPIFY_STORE && (process.env.SHOPIFY_TOKEN || (process.env.SHOPIFY_CLIENT_ID && process.env.SHOPIFY_CLIENT_SECRET)));
export async function shopifyQuery(query) {
  const store = process.env.SHOPIFY_STORE;
  const token = store && (await shopifyToken(store));
  if (!token) throw new Error("Shopify não configurada");
  const r = await fetch(`https://${store}/admin/api/2026-07/graphql.json`, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token }, body: JSON.stringify({ query }) });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j?.data) throw new Error("Falha na Shopify: " + JSON.stringify(j?.errors ?? r.status).slice(0, 200));
  return j.data;
}
const QP = `{ ordersCount { count } orders(first: 100, sortKey: CREATED_AT, reverse: true) { nodes {
  name createdAt displayFinancialStatus displayFulfillmentStatus totalPriceSet { shopMoney { amount } } } } }`;
export async function pedidos() {
  const d = await shopifyQuery(QP);
  const orders = d.orders.nodes.map((o) => ({ name: o.name, createdAt: o.createdAt, totalPrice: o.totalPriceSet.shopMoney.amount,
    financialStatus: o.displayFinancialStatus, fulfillmentStatus: o.displayFulfillmentStatus }));
  return { orders, totalCount: d.ordersCount?.count ?? orders.length };
}
// Precisa do escopo read_products; sem ele, a rotina só pula este item.
export async function estoqueBaixo(limite = 3) {
  const d = await shopifyQuery(`{ products(first: 50, query: "status:active AND inventory_total:<=${limite}") { nodes { title totalInventory tracksInventory } } }`);
  return d.products.nodes.filter((p) => p.tracksInventory !== false && p.totalInventory <= limite);
}
export async function windsor(c, fields, preset) {
  const key = process.env.WINDSOR_API_KEY;
  if (!key) throw new Error("Windsor não configurada");
  const q = new URLSearchParams({ api_key: key, fields: fields.join(",") });
  if (preset) q.set("date_preset", preset);
  const r = await fetch(`https://connectors.windsor.ai/${c}?${q}`);
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || !Array.isArray(j.data)) throw new Error(`windsor ${r.status}`);
  return j.data;
}
