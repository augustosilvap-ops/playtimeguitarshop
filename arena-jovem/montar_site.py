# Monta a pasta que vai para a hospedagem. Uso: python3 montar_site.py PASTA_DOS_VIDEOS PASTA_DE_SAIDA https://endereco-do-site
# PASTA_DOS_VIDEOS tem videos/ e fundos/ (ficam fora do git por causa do tamanho).
import os,sys,json,shutil,re
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'public');V,O,U=sys.argv[1:4]
shutil.rmtree(O,ignore_errors=True);shutil.copytree(A,O)
for d in('videos','fundos'):shutil.copytree(os.path.join(V,d),os.path.join(O,'baixar',d),dirs_exist_ok=True)
t={}
for r,_,F in os.walk(O):
    for f in F:
        p=os.path.join(r,f);k=os.path.relpath(p,O).replace(os.sep,'/')
        if k.startswith(('baixar/','m/')):t[k]=os.path.getsize(p)
js='const ARQ = '+json.dumps(t,separators=(',',':'))+';\n'
for d in(A,O):open(os.path.join(d,'arquivos.js'),'w').write(js)
i=os.path.join(O,'index.html');s=open(i).read().replace('URL_DO_SITE',U.rstrip('/'));open(i,'w').write(s)
open(os.path.join(O,'_headers'),'w').write('/m/*\n  Cache-Control: public, max-age=604800\n/baixar/*\n  Cache-Control: public, max-age=86400\n/*\n  X-Content-Type-Options: nosniff\n')
# --sem-nomes: a escala sai só com o nome das equipes, sem o das pessoas
if '--sem-nomes' in sys.argv:
    g=os.path.join(O,'agenda.js');s=open(g).read();x,y=s.split('escala: {',1);e,z=y.split('\n  }',1);open(g,'w').write(x+'escala: {'+re.sub(r" \([^)]*\)'","'",e)+'\n  }'+z)
# vídeos que ficam no Drive (NUVEM, em agenda.js) não vão para a hospedagem
n=re.search(r'const NUVEM = (\{.*?\});',open(os.path.join(A,'agenda.js')).read(),re.S);L=[] if '--completo' in sys.argv else re.findall(r"'(baixar/[^']+)'",n[1])
for f in L:os.remove(os.path.join(O,f));t.pop(f)
# --partes: a Cloudflare aceita até 25 MiB por arquivo; os maiores vão divididos e a página junta na hora de baixar
if '--partes' in sys.argv:
    LIM=24<<20;pt={}
    for k,n in t.items():
        if n<=LIM:continue
        b=open(os.path.join(O,k),'rb').read();q=[b[x:x+LIM] for x in range(0,n,LIM)];pt[k]=len(q);os.remove(os.path.join(O,k))
        for x,c in enumerate(q):open(os.path.join(O,k.replace('.mp4',f'_parte{x+1}.mp4')),'wb').write(c)
    open(os.path.join(O,'arquivos.js'),'a').write('window.PARTES = '+json.dumps(pt)+';\n')
print(len(t),'arquivos',round(sum(t.values())/1e6),'MB, maior',max(t.items(),key=lambda x:x[1]))
