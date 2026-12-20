const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const cues=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_tt.json')));const st=process.argv.includes('stills'),END=cues.c.end;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film_tt.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const dir=st?'stills_tt':'f_tt';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,1.5,2.6,3.2,4.0,5.0,6.6,8.0,9.6,10.6,11.5,12.9,13.6]:[...Array(Math.round(30*END)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.${st?'png':'jpg'}`,...(st?{}:{type:'jpeg',quality:92})})}
await b.close()})();
