# Junta as artes em pacotes (o artefato aceita no máximo 256 arquivos por envio). Uso: python3 montar_artefato.py PASTA_DO_SITE_MONTADO PASTA_DE_SAIDA
import os,sys,json,base64,shutil,glob,re
A=os.path.join(sys.argv[1],'');B=os.path.join(sys.argv[2],'');shutil.rmtree(B,ignore_errors=True);os.makedirs(B+'m/capa');os.makedirs(B+'m/som')
for f in glob.glob(A+'*.*'):shutil.copy(f,B)
for f in glob.glob(A+'m/capa/*')+glob.glob(A+'m/som/*')+[A+'m/abertura.mp4']:shutil.copy(f,B+f[len(A):])
for d in [f'p{i}' for i in range(1,19)]+['geral']:json.dump([{'n':os.path.basename(f),'d':base64.b64encode(open(f,'rb').read()).decode()} for f in sorted(glob.glob(A+f'm/{d}/*.jpg'))],open(B+f'm/{d}.json','w'))
for d in('m/video','baixar'):shutil.copytree(A+d,B+d)
LIM=28<<20;partes={}                                                       # arquivo grande vai em partes, por causa do limite por arquivo
for f in glob.glob(B+'baixar/*/*'):
    t=os.path.getsize(f)
    if t<=LIM:continue
    b=open(f,'rb').read();q=[b[i:i+LIM] for i in range(0,t,LIM)];partes[f[len(B):]]=len(q);os.remove(f)
    for i,x in enumerate(q):open(f"{f[:-4]}_parte{i+1}.mp4",'wb').write(x)
open(B+'previa.js','w').write('window.PARTES = '+json.dumps(partes)+''';
// No artefato, as artes vêm em um pacote por palavra, em vez de arquivos soltos.
{ const pac = {}, re = /^m\\/(p\\d+|geral)\\/(.+\\.jpg)$/, f0 = window.fetch.bind(window);
  const arte = async u => { const [, d, n] = u.match(re); pac[d] ??= f0(`m/${d}.json`).then(r => r.json()).then(l => Object.fromEntries(l.map(x => [x.n, new Blob([Uint8Array.from(atob(x.d), c => c.charCodeAt(0))], { type: 'image/jpeg' })]))); return (await pac[d])[n] };
  const junta = async u => new Blob(await Promise.all(Array.from({ length: PARTES[u] }, async (_, i) => { const r = await f0(u.replace('.mp4', `_parte${i + 1}.mp4`)); if (!r.ok) throw 0; return r.blob() })), { type: 'video/mp4' });
  window.fetch = async (u, o) => typeof u === 'string' && PARTES[u] ? new Response(await junta(u)) : typeof u === 'string' && re.test(u) ? new Response(await arte(u)) : f0(u, o); }
''')
s=re.sub(r'<meta (property="og|name="twitter)[^>]*>\n|<link rel="manifest"[^>]*>\n','',open(B+'index.html').read()).replace('<script src="agenda.js">','<script src="previa.js"></script>\n<script src="agenda.js">');open(B+'index.html','w').write(s)
print(sum(os.path.getsize(os.path.join(r,f)) for r,_,F in os.walk(B) for f in F)/2**20,'MiB',max(os.path.getsize(f) for f in glob.glob(B+'m/*'))/2**20)
