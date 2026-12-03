// Rotina agendada da Vercel (vercel.json → crons), todo dia às 6h de Brasília. Não usa IA nem tokens.
// A Vercel manda "Authorization: Bearer <CRON_SECRET>" quando a variável CRON_SECRET existe.
import * as kv from "../lib/kv.js";
import { montar } from "../lib/rotina.js";
export async function GET(req) {
  const s = process.env.CRON_SECRET;
  if (s && req.headers.get("authorization") !== `Bearer ${s}`) return Response.json({ error: "negado" }, { status: 401 });
  if (!s && kv.ready()) { // sem segredo: no máximo uma execução por hora
    const u = await kv.get("nexus:cron_ultima").catch(() => null);
    if (u && Date.now() - u < 3600e3) return Response.json({ ok: true, pulado: "rodou há menos de 1h" });
  }
  if (kv.ready()) await kv.set("nexus:cron_ultima", Date.now()).catch(() => {});
  const b = await montar();
  return Response.json({ ok: true, data: b.data, insights: b.insights.length, alertas: b.alertas.length, falhas: b.falhas });
}
