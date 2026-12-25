// node lib/handle.js <outdir>: two transparent 1080x1920 layers for the older cream films (see lib/handle.sh).
// top.png = "@luarapp" beside the corner logo; end.png = the follow line under the logo beat.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const O=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage();const tmp=path.join(__dirname,'..','.handle.html');
fs.writeFileSync(tmp,`<meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;800&display=block" rel=stylesheet><canvas id=c width=1080 height=1920></canvas><script>window.HANDLE='@luarapp'</script><script>window.FILM={fonts:['600 46px Outfit','800 60px Outfit'],draw(){}}</script><script src=lib/lib.js></script>`);
await p.goto('file://'+tmp);await p.waitForFunction('window.READY');
for(const n of ['top','end']){const d=await p.evaluate(n=>{const cv=document.getElementById('c'),c=cv.getContext('2d');c.clearRect(0,0,W,H);
 if(n=='top')txt(c,HANDLE,248,236,'600 46px Outfit','#8A5A44');else follow(c,540,1330,116,'#3F3931','#FAF8F4');return cv.toDataURL('image/png')},n);fs.writeFileSync(`${O}/${n}.png`,Buffer.from(d.split(',')[1],'base64'))}
await b.close();fs.unlinkSync(tmp)})();
