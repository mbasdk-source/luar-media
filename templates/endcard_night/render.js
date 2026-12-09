const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/card.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
require('fs').mkdirSync('o',{recursive:true});
for(let i=0;i<186;i++){await p.evaluate(t=>setT(t),i/30);await p.screenshot({path:`o/${String(i).padStart(4,'0')}.png`,omitBackground:true})}
await b.close()})();
