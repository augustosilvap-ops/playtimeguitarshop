// Briefing do dia, sem IA: notícias (Google Notícias), números da RUAH, anúncios, seguidores, tarefas e alertas.
// Gerado pela rotina agendada (api/cron.js); se ela ainda não rodou hoje, é gerado na primeira visita.
import { ok, deny } from "../lib/auth.js";
import * as kv from "../lib/kv.js";
import { montar } from "../lib/rotina.js";
export async function GET(req) {
  if (!ok(req)) return deny();
  const hoje = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const ia = kv.ready() ? await kv.get("nexus:briefing_ia").catch(() => null) : null;
  if (ia?.data === hoje) return Response.json({ ...ia, fonte: "Briefing do Nexus (IA)" });
  if (kv.ready() && !new URL(req.url).searchParams.has("novo")) { const c = await kv.get("nexus:briefing").catch(() => null); if (c?.data === hoje) return Response.json(c); }
  return Response.json(await montar());
}
