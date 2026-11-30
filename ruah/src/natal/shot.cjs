const {chromium}=require('playwright');(async()=>{const [f,dir,...ids]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const id of ids){await (await p.$('#'+id)).screenshot({path:`${dir}/${id}.jpg`,type:'jpeg',quality:92})}await b.close()})();
