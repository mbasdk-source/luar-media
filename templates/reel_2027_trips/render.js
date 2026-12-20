// node render.js [b] [stills]  -> frames in f/ (A: 0..10.25 s, B: 0..10.58 s at 30 fps), or a few stills in stills/
// A renders film.html, B renders film_b.html (frames go to f_b/ and stills_b/).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const B=process.argv.includes('b'),st=process.argv.includes('stills'),END=B?10.58:10.25;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,B?'film_b.html':'film.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
const dir=(st?'stills':'f')+(B?'_b':'');fs.mkdirSync(dir,{recursive:true});
const ts=st?(B?[0,1.0,2.6,2.75,2.9,3.3,4.2,5.2,6.4,7.8,9.0,10.1]:[0,1.2,2.9,3.9,5.0,6.3,7.0,7.9,9.2,10.2]):[...Array(Math.round(30*END)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.png`})}
await b.close()})();
