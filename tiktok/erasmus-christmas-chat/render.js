const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const END=parseFloat(process.argv[2]||'13'),st=process.argv.includes('stills');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
const dir=path.join(process.cwd(),st?'stills':'f');fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,0.6,1.7,2.3,3.0,4.5,6.0,7.4,8.0,8.7,9.9,11.5]:[...Array(Math.round(30*END)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:st?80:92})}
await b.close()})();
