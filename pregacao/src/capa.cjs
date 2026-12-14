// node capa.cjs <img.png> "<título com *destaque*>" <saida.png>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [img,t,out]=process.argv.slice(2);
 const h=fs.readFileSync(path.join(__dirname,'capa.html'),'utf8').replace('__IMG__','file://'+path.resolve(img)).replace('__T__',t.replace(/\*([^*]+)\*/g,'<b>$1</b>'));
 const f=path.join(__dirname,`_capa_${process.pid}.html`);fs.writeFileSync(f,h);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+f);await p.waitForTimeout(300);await p.screenshot({path:out});await b.close();fs.unlinkSync(f)})();
