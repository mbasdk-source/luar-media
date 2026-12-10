// node render.js [stills]  -> frames in f/ (0..17.9 s at 30 fps), or a few stills in stills/
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
const st=process.argv[2]==='stills';const dir=st?'stills':'f';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,1.0,4.2,5.5,8.0,9.5,13.0,15.0,17.0,17.8]:[...Array(Math.round(30*17.9)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(1):String(i).padStart(4,'0')}.png`})}
await b.close()})();
