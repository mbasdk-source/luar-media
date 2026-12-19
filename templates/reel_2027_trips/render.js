// node render.js [stills]  -> frames in f/ (0..10.25 s at 30 fps), or a few stills in stills/
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
const st=process.argv[2]==='stills';const dir=st?'stills':'f';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,1.2,2.9,3.9,5.0,6.3,7.0,7.9,9.2,10.2]:[...Array(Math.round(30*10.25)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(1):String(i).padStart(4,'0')}.png`})}
await b.close()})();
