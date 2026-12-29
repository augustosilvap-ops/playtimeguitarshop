import { getStore } from '@netlify/blobs';
import QUIZ from './quiz.json' with { type: 'json' };
import { criarJogo } from './sala.mjs';

export default async req => {
  const st = getStore({ name: 'arena', consistency: 'strong' });
  const kv = {
    get: k => st.get(k, { type: 'json' }), set: (k, v) => st.setJSON(k, v), del: k => st.delete(k),
    list: async p => (await st.list({ prefix: p })).blobs.map(b => b.key)
  };
  const u = new URL(req.url), corpo = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  const { st: status, r, cache } = await criarJogo({ kv, pin: process.env.ARENA_PIN, QUIZ })(req.method, u.pathname, corpo || {});
  const H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
  if (cache) H['netlify-cdn-cache-control'] = `public, max-age=${cache}`;   // 200 celulares viram ~1 leitura por segundo
  return new Response(JSON.stringify(r), { status, headers: H });
};
export const config = { path: '/api/*' };
