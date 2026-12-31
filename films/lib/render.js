// node lib/render.js <film> stills t1 t2 ... | node lib/render.js <film> all <outdir>
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [film,mode,...r]=process.argv.slice(2);const root=path.join(__dirname,'..');
const html=`<!DOCTYPE html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Instrument+Sans:wght@500;600;700&family=Oswald:wght@600;700&family=Space+Mono:wght@400;700&family=Press+Start+2P&family=Bowlby+One&family=Lilita+One&family=Alfa+Slab+One&family=Bungee&display=block" rel=stylesheet><style>body{margin:0}</style><canvas id=c width=1080 height=1920></canvas><script>window.IG=${process.env.APP==='ig'};window.HANDLE=IG?'@luarapp.app':'@luarapp'</script><script src=lib/lib.js></script><script src=lib/posters.js></script><script src=${film}/film.js></script>`;
(async()=>{const tmp=path.join(root,`.${film}-${process.env.APP||'tt'}.html`);fs.writeFileSync(tmp,html);const b=await chromium.launch();
const mk=async()=>{const p=await b.newPage({viewport:{width:200,height:200}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+tmp);await p.waitForFunction('window.READY',null,{timeout:20000});return p};
const save=async(p,t,f)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64'));
const p0=await mk();
if(mode==='stills'){fs.mkdirSync('/tmp/st/'+film+(process.env.APP||'tt'),{recursive:true});for(const t of r)await save(p0,+t,`/tmp/st/${film}${process.env.APP||'tt'}/${(+t).toFixed(2).padStart(5,'0')}.jpg`)}
else{const T=await p0.evaluate('FILM.T'),n=Math.round(T*30);fs.mkdirSync(r[0],{recursive:true});const ps=[p0,await mk(),await mk()];await Promise.all(ps.map(async(p,k)=>{for(let i=k;i<n;i+=3)await save(p,i/30,`${r[0]}/${String(i).padStart(4,'0')}.jpg`)}));console.log(film,n,'frames')}
await b.close();fs.unlinkSync(tmp)})();
