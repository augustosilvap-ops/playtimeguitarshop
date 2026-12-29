// Servidor local para ver e testar: ARENA_PIN=teste node servidor.mjs 8099
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { criarJogo } from './netlify/functions/sala.mjs';
const M = new Map(), esp = () => new Promise(r => setTimeout(r, 5));
export const kv = { get: async k => (await esp(), M.has(k) ? JSON.parse(M.get(k)) : null), set: async (k, v) => { await esp(); M.set(k, JSON.stringify(v)) }, del: async k => { M.delete(k) }, list: async p => (await esp(), [...M.keys()].filter(k => k.startsWith(p))) };
const QUIZ = JSON.parse(fs.readFileSync(new URL('./netlify/functions/quiz.json', import.meta.url))), pub = new URL('./public/', import.meta.url).pathname;
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', jpg: 'image/jpeg', png: 'image/png', mp3: 'audio/mpeg', mp4: 'video/mp4' };
export const abrir = (porta, pin) => new Promise(ok => { const rota = criarJogo({ kv, pin, QUIZ }); const s = http.createServer(async (q, a) => {
  const u = new URL(q.url, 'http://x');
  if (u.pathname.startsWith('/api')) { let b = ''; for await (const c of q) b += c; let j = {}; try { j = b ? JSON.parse(b) : {} } catch {} const r = await rota(q.method, u.pathname, j); a.writeHead(r.st, { 'content-type': 'application/json' }); return a.end(JSON.stringify(r.r)) }
  const f = path.join(pub, path.normalize(decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
  fs.readFile(f, (e, d) => { if (e) { a.writeHead(404); return a.end() } a.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); a.end(d) }) }).listen(porta, () => ok(s)) });
if (process.argv[2]) { await abrir(+process.argv[2], process.env.ARENA_PIN); console.log('http://localhost:' + process.argv[2]) }
