const {chromium}=require('playwright');(async()=>{const [f,o,png]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:1});
await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);await p.pdf({path:o,width:'210mm',height:'297mm',printBackground:true,preferCSSPageSize:true});
const n=await p.$$('.pg');for(let i=0;i<n.length;i++)await n[i].screenshot({path:png.replace('%d',String(i+1).padStart(2,'0'))});await b.close()})();
