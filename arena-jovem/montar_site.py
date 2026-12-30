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
open(os.path.join(O,'_headers'),'w').write('/m/*\n  Cache-Control: public, max-age=2592000\n/baixar/*\n  Cache-Control: public, max-age=2592000\n/*\n  X-Content-Type-Options: nosniff\n')
# vídeos que ficam no Drive (NUVEM, em agenda.js) não vão para a hospedagem
n=re.search(r'const NUVEM = (\{.*?\});',open(os.path.join(A,'agenda.js')).read(),re.S);L=[] if '--completo' in sys.argv else re.findall(r"'(baixar/[^']+)'",n[1])
for f in L:os.remove(os.path.join(O,f));t.pop(f)
print(len(t),'arquivos',round(sum(t.values())/1e6),'MB, maior',max(t.items(),key=lambda x:x[1]))
