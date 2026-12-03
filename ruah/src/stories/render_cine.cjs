// Uso: node render_cine.cjs <html> <pasta_quadros> <dur> [fps=30] [só estes tempos, separados por vírgula]
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [f,dir,dur,fps='30',only]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});
 const b=await chromium.launch({args:['--enable-gpu-rasterization','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+path.resolve(f));await p.evaluate(()=>document.fonts.ready);await p.waitForFunction(()=>window.READY===true);
 const ts=only?only.split(',').map(Number):[...Array(Math.round(+dur*+fps)).keys()].map(i=>i/ +fps);
 for(let i=0;i<ts.length;i++){await p.evaluate(t=>R(t),ts[i]);await p.screenshot({path:`${dir}/${only?'t'+ts[i]:String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}
 await b.close();console.log('ok',ts.length)})();
