const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const cues=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_wr.json')));const st=process.argv.includes('stills'),END=cues.end;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film_wr.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const dir=st?'stills':'f';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0.3,1.5,2.8,3.6,5.0,6.0,7.4,9.6,11.0,12.6,14.4,15.3]:[...Array(Math.round(30*END)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.${st?'png':'jpg'}`,...(st?{}:{type:'jpeg',quality:92})})}
await b.close()})();
