const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const C=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_nt.json')));const st=process.argv.includes('stills');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film_nt.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const dir=st?'stills':'f';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,C.b+0.2,C.b+1.5]:[...Array(Math.round(30*C.end)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.${st?'png':'jpg'}`,...(st?{}:{type:'jpeg',quality:92})})}
await b.close()})();
