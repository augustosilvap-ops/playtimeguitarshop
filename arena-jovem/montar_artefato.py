# Junta as artes em pacotes (o artefato aceita no máximo 256 arquivos por envio). Uso: python3 montar_artefato.py PASTA_DE_SAIDA
import os,sys,json,base64,shutil,glob
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'public/');B=os.path.join(sys.argv[1],'');shutil.rmtree(B,ignore_errors=True);os.makedirs(B+'m/capa');os.makedirs(B+'m/som')
for f in glob.glob(A+'*.*'):shutil.copy(f,B)
for f in glob.glob(A+'m/capa/*')+glob.glob(A+'m/som/*')+[A+'m/abertura.mp4']:shutil.copy(f,B+f[len(A):])
for d in [f'p{i}' for i in range(1,19)]+['geral']:json.dump([{'n':os.path.basename(f),'d':base64.b64encode(open(f,'rb').read()).decode()} for f in sorted(glob.glob(A+f'm/{d}/*.jpg'))],open(B+f'm/{d}.json','w'))
open(B+'previa.js','w').write('''// No artefato, as artes vêm em um pacote por palavra, em vez de arquivos soltos.
{ const pac = {}, re = /^m\\/(p\\d+|geral)\\/(.+\\.jpg)$/, f0 = window.fetch.bind(window);
  const arte = async u => { const [, d, n] = u.match(re); pac[d] ??= f0(`m/${d}.json`).then(r => r.json()).then(l => Object.fromEntries(l.map(x => [x.n, new Blob([Uint8Array.from(atob(x.d), c => c.charCodeAt(0))], { type: 'image/jpeg' })]))); return (await pac[d])[n] };
  window.fetch = async (u, o) => typeof u === 'string' && re.test(u) ? new Response(await arte(u)) : f0(u, o); }
''')
s=open(B+'index.html').read().replace('<script src="dados.js">','<script src="previa.js"></script>\n<script src="dados.js">');open(B+'index.html','w').write(s)
print(sum(os.path.getsize(os.path.join(r,f)) for r,_,F in os.walk(B) for f in F)/2**20,'MiB',max(os.path.getsize(f) for f in glob.glob(B+'m/*'))/2**20)
