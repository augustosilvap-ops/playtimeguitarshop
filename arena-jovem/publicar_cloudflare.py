# Sobe o site montado para o projeto "arena-jovem" da Cloudflare Pages e mostra o código que cria a publicação.
# Uso: python3 publicar_cloudflare.py SITE_MONTADO ARQUIVO_COM_O_JWT
# 1. No conector da Cloudflare: GET /accounts/{conta}/pages/projects/arena-jovem/upload-token (vale 30 minutos) e salvar fora do repositório.
# 2. Rodar este arquivo: só sobe o que ainda não está lá.  3. Rodar no conector (execute) o código que ele mostra.
# Chave de cada arquivo: sha256("v1|"+caminho). O que mudou desde a primeira publicação (publicado.json) usa sha256 do conteúdo.
import os,sys,json,hashlib,base64,mimetypes,urllib.request,concurrent.futures as cf
S,J=sys.argv[1:3];T=open(J).read().strip();AQ=os.path.dirname(os.path.abspath(__file__));BASE=os.path.join(AQ,'publicado.json')
sha=lambda b:hashlib.sha256(b).hexdigest()[:32]
TIPO={'js':'application/javascript','webmanifest':'application/manifest+json','pptx':'application/vnd.openxmlformats-officedocument.presentationml.presentation'}
arq=sorted(os.path.relpath(os.path.join(r,f),S).replace(os.sep,'/') for r,_,F in os.walk(S) for f in F if f not in('_headers','_redirects'))
ler=lambda p:open(os.path.join(S,p),'rb').read()
real={p:sha(p.encode()+ler(p)) for p in arq}
if not os.path.exists(BASE):json.dump(real,open(BASE,'w'),indent=0)
base=json.load(open(BASE));muda={p:real[p] for p in arq if base.get(p)!=real[p]};chave={p:muda.get(p) or sha(('v1|'+p).encode()) for p in arq}
def post(u,d):
    for t in range(4):
        try:
            q=urllib.request.Request('https://api.cloudflare.com/client/v4/pages/assets/'+u,json.dumps(d).encode(),{'Authorization':'Bearer '+T,'Content-Type':'application/json'})
            return json.load(urllib.request.urlopen(q,timeout=300))
        except urllib.error.HTTPError as e:
            m=e.read()[:300]
            if e.code<500 and e.code!=429 or t==3:sys.exit(f'{u}: {e.code} {m}')
        except OSError as e:
            if t==3:sys.exit(f'{u}: {e}')
falta=set(post('check-missing',{'hashes':list(chave.values())})['result']);f=[p for p in arq if chave[p] in falta]
lotes=[];n=1e12
for p in sorted(f,key=lambda p:-os.path.getsize(os.path.join(S,p))):
    t=os.path.getsize(os.path.join(S,p))
    if n+t>25<<20 or len(lotes[-1])>=100:lotes.append([]);n=0
    lotes[-1].append(p);n+=t
def sobe(l):
    post('upload',[{'key':chave[p],'value':base64.b64encode(ler(p)).decode(),'metadata':{'contentType':TIPO.get(p.split('.')[-1]) or mimetypes.guess_type(p)[0] or 'application/octet-stream'},'base64':True} for p in l]);print('subiu',len(l),flush=True)
with cf.ThreadPoolExecutor(3) as x:list(x.map(sobe,lotes))
post('upsert-hashes',{'hashes':list(chave.values())})
print('faltando depois do envio:',len(post('check-missing',{'hashes':list(chave.values())})['result']))
# lista de caminhos em forma curta: pasta|final|nomes ; {n} e {nn} viram 1 a 18
g={}
for p in arq:
    d,_,x=p.rpartition('/');import re
    k=re.match(r'm/p(\d+)$',d)
    if k:d='m/p{n}'
    b,_,e=x.rpartition('.');b=re.sub(r'Palavra_\d\d_','Palavra_{nn}_',b);b='{n}' if d=='m/capa' and b.isdigit() else b
    g.setdefault((d,e),{}).setdefault(b,set()).add(k[1] if k else x)
L=[[d,e,[b if d!='m/p{n}' or len(v)==18 else b+':'+','.join(sorted(v,key=int)) for b,v in m.items()]] for (d,e),m in g.items()]
print('CONFERE',sha('\n'.join(arq).encode()),len(arq));print('MUDA',json.dumps(muda));print('LISTA',';'.join(f"{d}|{e}|{' '.join(b)}" for d,e,b in L))
