const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(let s=0;s<=5;s++){await p.goto('file:///tmp/r13/ov/card.html?s='+s);await p.waitForTimeout(1200);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`/tmp/r13/ov/s${s}.png`,omitBackground:true});}
await b.close()})();
