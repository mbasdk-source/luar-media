// TikTok "Your group's 2026 travel, wrapped" (20 Dec 2026). Map, no end card, ends on a question that loops to the dark hook.
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const L=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_wr.json'))).lines;
const W=1080,H=820;
const box={type:'MultiPoint',coordinates:[[-80,63],[32,63],[-80,26],[32,26],[-24,66],[-24,24]]};
const proj=d3.geoConicConformal().parallels([30,60]).rotate([25,0]).center([0,46]).fitExtent([[40,40],[W-40,H-40]],box).clipExtent([[-20,-20],[W+20,H+20]]);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries)),borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
const P=c=>proj(c).map(Math.round);
const F=[{k:'London',c:[-0.13,51.5],i:'A',col:'#8DBBD6',side:'L'},{k:'Berlin',c:[13.4,52.5],i:'S',col:'#EDA886',side:'R'},
         {k:'Lisbon',c:[-9.14,38.72],i:'L',col:'#A9C9A4',side:'L'},{k:'New York',c:[-74,40.7],i:'M',col:'#E3C26F',side:'B'}];
F.forEach(f=>f.p=P(f.c));
const GH=[[-21.9,64.1],[2.17,41.39],[12.5,41.9],[14.4,50.1],[-8,31.6],[23.7,37.98],[-15.4,28.1]].map(P); // talked about; index 2 = Rome (taken)
const TK=2,NEW={k:'Barcelona',p:P([2.17,41.39]),e:'\u2600\uFE0F'};
const N=22;
function arc(a,b){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],Ln=Math.hypot(dx,dy)||1,o=Math.min(120,Ln*0.25);
  let cx=mx-dy/Ln*o,cy=my+dx/Ln*o;if(cy>my){cx=mx+dy/Ln*o;cy=my-dx/Ln*o}
  const pts=[];for(let j=0;j<=N;j++){const s=j/N;pts.push([(1-s)*(1-s)*a[0]+2*(1-s)*s*cx+s*s*b[0],(1-s)*(1-s)*a[1]+2*(1-s)*s*cy+s*s*b[1]].map(v=>Math.round(v*10)/10))}return pts}
let routes='';
[['t',GH[TK]],['n',NEW.p]].forEach(([id,dst])=>F.forEach((f,fi)=>arc(f.p,dst).slice(1,-1).forEach((q,j)=>{routes+=`<circle id="r${id}${fi}_${j}" cx="${q[0]}" cy="${q[1]}" r="6" fill="${f.col}" opacity="0"/>`})));
const dot=(f,n)=>`<div id="d${n}" class="dot" style="left:${f.p[0]}px;top:${f.p[1]}px;background:${f.col}">${f.i}</div><div class="city ${f.side}" style="left:${f.p[0]}px;top:${f.p[1]}px">${f.k}</div>`;
const ghosts=GH.map((p,n)=>`<div id="g${n}" class="gh" style="left:${p[0]}px;top:${p[1]}px">?</div>`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:360px;width:1080px;height:${H}px}.mapsvg,.routes{position:absolute;inset:0}.routes{z-index:2}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 10%,transparent 90%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 4%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.dot{position:absolute;z-index:4;width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:600 36px/1 Outfit;border:5px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.14);margin:-43px 0 0 -43px}
.city{position:absolute;z-index:4;font:600 40px/1 "Instrument Sans";white-space:nowrap;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4,0 0 2px #FAF8F4}
.city.L{transform:translate(calc(-100% - 52px),-50%)}.city.R{transform:translate(52px,-50%)}.city.T{transform:translate(-50%,-100px)}.city.B{transform:translate(-50%,52px)}
.gh{position:absolute;z-index:3;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:6px dashed #6F675E;background:#FAF8F4;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:700 38px/1 Outfit;color:#6F675E;opacity:0}
.pin{position:absolute;z-index:5;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:#3F3931;border:7px solid #FAF8F4;box-sizing:border-box;box-shadow:0 8px 24px rgba(63,57,49,.25);display:flex;align-items:center;justify-content:center;opacity:0;font:48px/1 "Noto Color Emoji"}
.txt{position:absolute;z-index:6;left:50px;right:50px;text-align:center;top:150px}
h1{margin:0;font:600 86px/1.06 Outfit;letter-spacing:-0.02em}
.card{position:absolute;z-index:6;left:120px;right:120px;top:1190px;height:280px;background:#fff;border-radius:52px;box-shadow:0 14px 40px rgba(63,57,49,.14);text-align:center;opacity:0}
.card .k{margin-top:40px;font:500 50px/1 "Instrument Sans";color:#8A8279}.card .v{margin-top:16px;font:700 150px/1 Outfit;letter-spacing:-0.03em}
.ticks{position:absolute;z-index:6;left:120px;right:120px;top:1190px;background:#fff;border-radius:52px;box-shadow:0 14px 40px rgba(63,57,49,.14);padding:36px 44px;opacity:0}
.ticks div{font:600 52px/1.25 Outfit;display:flex;gap:20px;align-items:center;margin:10px 0}.ticks b{width:58px;height:58px;border-radius:50%;background:#A9C9A4;display:flex;align-items:center;justify-content:center;font:700 34px/1 Outfit;flex:none}
#launch{position:absolute;z-index:6;left:0;right:0;top:1500px;text-align:center;opacity:0}
#launch span{display:inline-block;background:#3F3931;color:#FAF8F4;border-radius:60px;padding:26px 50px;font:600 56px/1 Outfit}
.dark{position:absolute;inset:0;z-index:20;background:#3F3931;color:#FAF8F4;text-align:center}
#hook .l1{position:absolute;left:0;right:0;top:480px;font:600 100px/1 Outfit}
#hook .yr{position:absolute;left:0;right:0;top:620px;font:700 380px/1 Outfit;letter-spacing:-0.04em;color:#E3C26F}
#hook .l2{position:absolute;left:0;right:0;top:1040px;font:600 100px/1.1 Outfit}
#q{display:none}#q .l{position:absolute;left:60px;right:60px;top:600px;font:700 120px/1.06 Outfit;letter-spacing:-0.02em}
</style></head><body>
<div id="t1" class="txt"><h1>Your group&rsquo;s<br>2026 travel</h1></div>
<div id="t2" class="txt" style="display:none"><h1>In 2027, this<br>gets <span style="color:#C98A5E">easier.</span></h1></div>
<div class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2"/></svg>
<svg class="routes" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${routes}</svg>${ghosts}
<div id="pt" class="pin" style="left:${GH[TK][0]}px;top:${GH[TK][1]}px">\u2708\uFE0F</div><div id="pn" class="pin" style="left:${NEW.p[0]}px;top:${NEW.p[1]}px">${NEW.e}</div>${F.map(dot).join('')}</div>
<div id="c1" class="card"><div class="k">Trips you talked about</div><div class="v">7</div></div>
<div id="c2" class="card"><div class="k">Trips you actually took</div><div class="v">1</div></div>
<div id="tk" class="ticks"><div><b>\u2713</b>A weekend you&rsquo;re all free</div><div><b>\u2713</b>A place you can all reach</div></div>
<div id="launch"><span>Luar \u00b7 launching early 2027</span></div>
<div id="hook" class="dark"><div class="l1">Your group&rsquo;s</div><div class="yr" id="yr">2026</div><div class="l2">travel, wrapped \u{1F381}</div></div>
<div id="q" class="dark"><div class="l">How many<br>did <span style="color:#E3C26F">your group</span><br>take? \u{1F447}</div></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id),L=${JSON.stringify(L)},NR=${N-1},TK=${TK};
function popEl(el,t,t0,fade=1){const q=pop(pr(t,t0-0.05,t0+0.3));el.style.opacity=cl(q)*fade;el.style.transform=\`scale(\${0.85+0.15*Math.max(0,q)})\`}
function draw(id,t,t0,fade){for(let f=0;f<4;f++)for(let j=0;j<NR;j++){const on=pr(t,t0+j*0.018,t0+0.05+j*0.018);$('r'+id+f+'_'+j).setAttribute('opacity',(on*fade*0.95).toFixed(3))}}
window.setT=function(t){
  const h=$('hook'),wq=out(pr(t,L[1]-0.35,L[1]+0.05));h.style.display=wq>=1?'none':'block';h.style.clipPath=\`circle(\${(1-wq)*120}% at 50% 50%)\`;
  $('yr').style.transform=\`scale(\${1+0.05*out(pr(t,0,L[1]))})\`;
  $('t1').style.opacity=out(pr(t,L[1]-0.05,L[1]+0.3))*(1-pr(t,L[3]-0.2,L[3]));
  $('t2').style.display=t>=L[3]-0.05?'block':'none';{const k=out(pr(t,L[3],L[3]+0.35));$('t2').style.opacity=k;$('t2').style.transform=\`translateY(\${(1-k)*40}px)\`}
  const gfade=1-0.8*out(pr(t,L[2],L[2]+0.3)),gone=1-pr(t,L[3]-0.2,L[3]);
  for(let n=0;n<7;n++){const q=pop(pr(t,L[1]+0.1+n*0.12,L[1]+0.4+n*0.12));const g=$('g'+n);g.style.opacity=cl(q)*(n===TK?(1-pr(t,L[2],L[2]+0.2)):gfade)*gone;g.style.transform=\`scale(\${Math.max(0,q)})\`}
  popEl($('c1'),t,L[1],1-pr(t,L[2]-0.15,L[2]));popEl($('c2'),t,L[2],1-pr(t,L[3]-0.2,L[3]));
  draw('t',t,L[2]+0.05,1-pr(t,L[3]-0.2,L[3]));
  {const q=pop(pr(t,L[2]+0.35,L[2]+0.65));$('pt').style.opacity=cl(q)*(1-0.7*pr(t,L[3]-0.2,L[3]));$('pt').style.transform=\`scale(\${Math.max(0,q)*(1-0.3*pr(t,L[3]-0.2,L[3]))})\`}
  draw('n',t,L[4],1);{const q=pop(pr(t,L[4]+0.4,L[4]+0.7));$('pn').style.opacity=cl(q);$('pn').style.transform=\`scale(\${Math.max(0,q)})\`}
  popEl($('tk'),t,L[4]);const tk=$('tk').children;tk[0].style.opacity=out(pr(t,L[4],L[4]+0.3));tk[1].style.opacity=out(pr(t,L[4]+1.1,L[4]+1.4));
  popEl($('launch'),t,L[5]);
  [0,1,2,3].forEach(i=>{$('d'+i).style.transform=\`scale(\${1+0.04*Math.sin(t*3+i*2)})\`});
  const qq=out(pr(t,L[6]-0.3,L[6]+0.05));const q=$('q');q.style.display=qq>0?'block':'none';q.style.clipPath=\`circle(\${qq*120}% at 50% 50%)\`;
};
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film_wr.html'),html);
console.log(F.map(f=>f.k+' '+f.p).join(' | '),'|| ghosts',GH.join(' '),'| new',NEW.p);
