const {chromium}=require('playwright');
const T=[['t1','<div class=s>POV:</div><div class=b>your group\'s 2027 resolution<br>actually happens 🥂</div>'],
['t2','<div class=b>4 friends. 4 cities.<br>1 app found the weekend 👀</div>'],
['t3','<div class=b style="font-size:84px">luar</div><div class=s>launching early 2027 · luarapp.app</div>']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:420}});
for(const [n,h] of T){await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&display=swap" rel="stylesheet"><style>html,body{margin:0;background:transparent}
.w{width:1080px;height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;font-family:Outfit;text-shadow:0 0 6px rgba(0,0,0,.85),0 3px 14px rgba(0,0,0,.7),0 0 2px #000}
.b{font-weight:700;font-size:70px;line-height:1.1;padding:0 50px}.s{font-weight:600;font-size:46px;margin:6px 0}
.b,.s{font-family:Outfit,"Noto Color Emoji"}</style></head><body><div class=w>${h}</div></body></html>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:`${n}.png`,omitBackground:true})}
await b.close()})();
