const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/user/endcard/card.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const fps=30,dur=6.2;require('fs').mkdirSync('f',{recursive:true});
for(let i=0;i<Math.round(fps*dur);i++){await p.evaluate(t=>setT(t),i/fps);await p.screenshot({path:`f/${String(i).padStart(4,'0')}.png`})}
console.log(await p.evaluate(()=>[...document.fonts].map(f=>f.family+':'+f.status).join(',')));await b.close()})()
