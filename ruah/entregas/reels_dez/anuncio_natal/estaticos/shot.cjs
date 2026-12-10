const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1000}});
await p.goto('file://'+process.cwd()+'/estaticos.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const id of await p.$$eval('.pg',e=>e.map(x=>x.id))){await (await p.$('#'+id)).screenshot({path:'RUAH_'+id+'.jpg',type:'jpeg',quality:92});}
await b.close();})();
