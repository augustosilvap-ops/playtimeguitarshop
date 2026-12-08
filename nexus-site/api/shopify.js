// Pedidos da RUAH. Credenciais (variáveis da Vercel):
//  - SHOPIFY_STORE (ex.: qxsiyw-54.myshopify.com)
//  - SHOPIFY_CLIENT_ID + SHOPIFY_CLIENT_SECRET (app do novo painel de desenvolvedor; token pedido pelo servidor, vale ~24h)
//  - ou SHOPIFY_TOKEN (token fixo de app antigo)
// Escopo necessário: read_orders (read_products para o alerta de estoque). Nomes de clientes não são retornados.
import { ok, deny } from "../lib/auth.js";
import { pedidos, shopifyPronta } from "../lib/fontes.js";
export async function GET(req) {
  if (!ok(req)) return deny();
  if (!shopifyPronta()) return Response.json({ error: "Shopify não configurada" }, { status: 503 });
  try { return Response.json(await pedidos()); }
  catch (e) { return Response.json({ error: "Falha na Shopify", detail: String(e.message) }, { status: 502 }); }
}
