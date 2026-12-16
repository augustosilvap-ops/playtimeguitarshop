cat > snippets/ruah-frete.liquid <<'RUAHEOF'
{%- comment -%} Calculadora de frete: estimativa por estado na página do produto e cotação real (Frenet) na sacola. {%- endcomment -%}
<style>
.fr{margin-top:18px;border:1px solid var(--line);padding:14px 16px;font-size:14px}
.fr label{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.fr .fr-row{display:flex;gap:8px}
.fr input{flex:1;min-width:0;height:42px;padding:0 12px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit;font-size:16px}
.fr button{height:42px;padding:0 16px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;font-size:12px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.fr ul{list-style:none;margin:12px 0 0;padding:0}
.fr li{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid var(--line)}
.fr li span{color:var(--muted);font-size:13px}
.fr small{display:block;margin-top:8px;color:var(--muted);font-size:12px;line-height:1.45}
.fr .fr-x{color:var(--muted);font-size:13px;margin-top:10px}
.drawer-cart .fr{margin:0 0 14px}
</style>
<script>
(function(){
  var KEY='ruah_cep';
  var UF=[[1000,19999,'SP'],[20000,28999,'RJ'],[29000,29999,'ES'],[30000,39999,'MG'],[40000,48999,'BA'],[49000,49999,'SE'],[50000,56999,'PE'],[57000,57999,'AL'],[58000,58999,'PB'],[59000,59999,'RN'],[60000,63999,'CE'],[64000,64999,'PI'],[65000,65999,'MA'],[66000,68899,'PA'],[68900,68999,'AP'],[69000,69299,'AM'],[69300,69399,'RR'],[69400,69899,'AM'],[69900,69999,'AC'],[70000,72799,'DF'],[72800,72999,'GO'],[73000,73699,'DF'],[73700,76799,'GO'],[76800,76999,'RO'],[77000,77999,'TO'],[78000,78899,'MT'],[79000,79999,'MS'],[80000,87999,'PR'],[88000,89999,'SC'],[90000,99999,'RS']];
  /* Cotações reais da Frenet para 1 peça, levantadas em 16/12/2026 (capital de cada estado): [econômico, dias, Sedex, dias] */
  var EST={SP:[12.86,7,25.97,3],RJ:[14.39,8,36.35,4],ES:[16.07,8,46.74,4],MG:[14.39,8,36.35,4],PR:[8.81,10,9.32,3],SC:[12.86,8,25.97,3],RS:[12.86,8,25.97,4],DF:[16.07,8,46.74,4],GO:[19.28,8,54.53,4],MT:[16.07,9,46.74,5],MS:[14.39,8,36.35,4],BA:[19.28,9,54.53,5],SE:[19.28,10,54.53,6],AL:[19.28,10,54.53,6],PB:[19.28,10,54.53,6],RN:[19.28,10,54.53,6],PE:[19.28,9,54.53,4],CE:[19.28,9,54.53,4],PI:[18.06,13,42.26,6],MA:[19.28,10,54.53,6],PA:[19.28,11,54.53,7],AP:[14.94,20,42.26,13],AM:[19.28,22,54.53,5],RR:[19.28,23,54.53,6],AC:[19.28,11,54.53,7],RO:[19.28,11,54.53,7],TO:[19.28,9,54.53,5]};
  function dig(v){return String(v||'').replace(/\D/g,'').slice(0,8)}
  function fmt(v){v=dig(v);return v.length>5?v.slice(0,5)+'-'+v.slice(5):v}
  function uf(c){var n=parseInt(dig(c).slice(0,5),10);for(var i=0;i<UF.length;i++){if(n>=UF[i][0]&&n<=UF[i][1])return UF[i][2]}return null}
  function brl(v){return 'R$ '+Number(v).toFixed(2).replace('.',',')}
  function dias(d){return d?(d==1?'1 dia útil':d+' dias úteis'):''}
  function get(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function box(mode){
    var d=document.createElement('div');d.className='fr';d.setAttribute('data-fr',mode);
    var id='fr-'+mode+'-'+Math.random().toString(36).slice(2,7);
    d.innerHTML='<label for="'+id+'">Calcular frete</label><div class="fr-row"><input id="'+id+'" inputmode="numeric" autocomplete="postal-code" placeholder="Seu CEP" maxlength="9"><button type="button">Calcular</button></div><div class="fr-out" aria-live="polite"></div>';
    var inp=d.querySelector('input'),out=d.querySelector('.fr-out');
    inp.value=fmt(get());
    inp.addEventListener('input',function(){inp.value=fmt(inp.value)});
    d.querySelector('button').addEventListener('click',function(){run(mode,inp.value,out)});
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();run(mode,inp.value,out)}});
    if(dig(inp.value).length===8)setTimeout(function(){run(mode,inp.value,out)},0);
    return d;
  }
  function run(mode,cep,out){
    var c=dig(cep),u=uf(c);
    if(c.length!==8||!u){out.innerHTML='<p class="fr-x">Confira o CEP: são 8 números.</p>';return}
    put(c);
    if(mode==='produto'){
      var e=EST[u];
      if(!e){out.innerHTML='<p class="fr-x">Não achamos esse CEP. O valor aparece na sacola.</p>';return}
      out.innerHTML='<ul><li><b>Econômico</b><span>a partir de '+brl(e[0])+' · cerca de '+dias(e[1])+'</span></li><li><b>Sedex</b><span>a partir de '+brl(e[2])+' · cerca de '+dias(e[3])+'</span></li></ul><small>Estimativa para 1 peça enviada para '+u+'. O valor exato aparece na sacola, antes do pagamento.</small>';
      return;
    }
    out.innerHTML='<p class="fr-x">Calculando…</p>';
    var q=new URLSearchParams({'shipping_address[zip]':fmt(c),'shipping_address[country]':'Brazil','shipping_address[province]':u}).toString();
    fetch('/cart/prepare_shipping_rates.json?'+q,{method:'POST'}).then(function(){
      var n=0;
      (function poll(){
        fetch('/cart/async_shipping_rates.json?'+q).then(function(r){return r.status===200?r.json():null}).then(function(j){
          if(j&&j.shipping_rates){show(out,j.shipping_rates);return}
          if(++n<12)setTimeout(poll,700);else out.innerHTML='<p class="fr-x">Não deu para calcular agora. O frete aparece no pagamento.</p>';
        }).catch(function(){out.innerHTML='<p class="fr-x">Não deu para calcular agora. O frete aparece no pagamento.</p>'});
      })();
    }).catch(function(){out.innerHTML='<p class="fr-x">Não deu para calcular agora. O frete aparece no pagamento.</p>'});
  }
  function show(out,rates){
    if(!rates.length){out.innerHTML='<p class="fr-x">Não encontramos entrega para esse CEP. Fale com a gente no WhatsApp.</p>';return}
    rates.sort(function(a,b){return parseFloat(a.price)-parseFloat(b.price)});
    out.innerHTML='<ul>'+rates.map(function(r){var d=(r.delivery_days||[]).filter(Boolean),t=d.length?' · '+dias(Math.max.apply(null,d)):'';return '<li><b>'+r.name.replace(/</g,'&lt;')+'</b><span>'+brl(r.price)+t+'</span></li>'}).join('')+'</ul><small>Você escolhe o envio no pagamento.</small>';
    var ent=document.querySelector('[data-entrega]');if(ent)ent.textContent='a partir de '+brl(rates[0].price);
  }
  function mount(){
    var f=document.getElementById('pdp-form');
    if(f&&!document.querySelector('[data-fr="produto"]'))f.insertAdjacentElement('afterend',box('produto'));
    var a=document.querySelector('[data-fr-cart]');
    if(a&&!a.querySelector('[data-fr]'))a.appendChild(box('sacola'));
    var foot=document.querySelector('.drawer-cart .dc-foot');
    if(foot&&foot.firstElementChild&&!foot.querySelector('[data-fr]')){var s=foot.querySelector('.sum');if(s)s.insertAdjacentElement('afterend',box('sacola'))}
  }
  var pend=0;
  function later(){if(pend)return;pend=1;requestAnimationFrame(function(){pend=0;mount()})}
  document.addEventListener('DOMContentLoaded',function(){mount();new MutationObserver(later).observe(document.body,{childList:true,subtree:true})});
})();
</script>
RUAHEOF
sed -i '80s#^  <script>(function(){var G=250;.*</script>$#  {% render '"'"'ruah-frete'"'"' %}#' layout/theme.liquid
sed -n '80p' layout/theme.liquid | cut -c1-120
sed -i 's#<span class="muted">Entrega</span><span>calculada no próximo passo</span></div>#<span class="muted">Entrega</span><span data-entrega>calculada no próximo passo</span></div>\n      <div data-fr-cart></div>#' sections/main-cart.liquid
grep -n "data-entrega\|data-fr-cart" sections/main-cart.liquid
sed -i 's#"t2": "FRETE GRÁTIS",#"t2": "ENVIO",#' templates/product.json
sed -i 's#"t2s": "a partir de R$ 250[*]",#"t2s": "para todo o Brasil",#' templates/product.json
grep -n '"t2' templates/product.json
sed '/^\/\*/,/\*\//d' templates/product.json | jq empty && echo json-ok
grep -rn -i "gr.tis\|R\$ 250\|R\$ 380\|x-ship" --include=*.liquid --include=*.json --include=*.js --include=*.css . | cut -c1-160 | head
