// node render.js <outdir> [t1,t2,...]   full 30 fps JPEG frames, or stills at the given times
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const dir=process.argv[2],st=process.argv[3]&&process.argv[3].split(',').map(Number),END=9;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'film.html'),{waitUntil:'networkidle'});
await p.evaluate(async()=>{await Promise.all(['500 46px Outfit','700 42px Outfit','800 136px Outfit','500 50px "Instrument Sans"','600 46px "Instrument Sans"','700 50px "Instrument Sans"'].map(f=>document.fonts.load(f)))});
console.log('fonts',await p.evaluate(()=>document.fonts.check('800 136px Outfit')&&[...document.fonts].some(f=>f.family.includes('Outfit')&&f.status==='loaded')));
fs.mkdirSync(dir,{recursive:true});
const ts=st||[...Array(30*END).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>setT(t),ts[i]);await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
await b.close()})();
