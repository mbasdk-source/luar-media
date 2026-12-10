const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///tmp/st/slides.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
for(let i=0;i<3;i++){await p.evaluate(n=>show(n),i);await p.screenshot({path:`/tmp/st/luar-story-${i+2}.png`});}
await b.close()})();
