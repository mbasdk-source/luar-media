const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const st=process.argv.includes('stills'),CF=JSON.parse(fs.readFileSync(process.argv.find(a=>a.endsWith('.json'))||path.join(__dirname,'config.json'))),END=CF.end;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(process.cwd(),'film.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const dir=st?'stills':'f';fs.mkdirSync(dir,{recursive:true});
const ts=st?[0,0.9,1.6,2.62,3.0,3.5,4.3,5.0,5.9,6.5,7.3,8.4]:[...Array(Math.round(30*END)).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${st?ts[i].toFixed(2):String(i).padStart(4,'0')}.${st?'png':'jpg'}`,...(st?{}:{type:'jpeg',quality:92})})}
await b.close()})();
