// TikTok "Your group's 2026 travel, wrapped" (20 Dec 2026). Map, no end card, Luar Reel look (cream, pastel pins, moon tile, persistent logo, ~1.8 s logo beat), ends on a question that loops to the hook.
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const L=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_wr.json'))).lines;
const W=1080,H=760;
const box={type:'MultiPoint',coordinates:[[-80,63],[32,63],[-80,26],[32,26],[-24,66],[-24,24]]};
const proj=d3.geoConicConformal().parallels([30,60]).rotate([25,0]).center([0,46]).fitExtent([[40,40],[W-40,H-40]],box).clipExtent([[-20,-20],[W+20,H+20]]);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries)),borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
const P=c=>proj(c).map(Math.round);
const F=[{k:'London',c:[-0.13,51.5],i:'A',col:'#D6E8F2',side:'TL'},{k:'Berlin',c:[13.4,52.5],i:'S',col:'#F9DCCB',side:'R'},
         {k:'Lisbon',c:[-9.14,38.72],i:'L',col:'#E2EBD9',side:'L'},{k:'New York',c:[-74,40.7],i:'M',col:'#F6E7B8',side:'B'}];
F.forEach(f=>f.p=P(f.c));
const GH=[[-21.9,64.1],[2.17,41.39],[12.5,41.9],[14.4,50.1],[-8,31.6],[23.7,37.98],[-15.4,28.1]].map(P); // talked about; index 2 = Rome (taken)
const TK=2,NEW={k:'Barcelona',p:P([2.17,41.39]),e:'\u2600\uFE0F'};
const N=22;const TILE='<svg viewBox="0 0 96 96" width="100%" height="100%" style="display:block"><rect width="96" height="48" fill="#D6E8F2"/><rect y="48" width="96" height="48" fill="#F9DCCB"/><path d="M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z" transform="translate(4 -2)" fill="#3F3931"/><rect y="46.75" width="96" height="2.5" fill="rgba(63,57,49,.18)"/></svg>';
function arc(a,b){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],Ln=Math.hypot(dx,dy)||1,o=Math.min(120,Ln*0.25);
  let cx=mx-dy/Ln*o,cy=my+dx/Ln*o;if(cy>my){cx=mx+dy/Ln*o;cy=my-dx/Ln*o}
  const pts=[];for(let j=0;j<=N;j++){const s=j/N;pts.push([(1-s)*(1-s)*a[0]+2*(1-s)*s*cx+s*s*b[0],(1-s)*(1-s)*a[1]+2*(1-s)*s*cy+s*s*b[1]].map(v=>Math.round(v*10)/10))}return pts}
let routes='';
[['t',GH[TK]],['n',NEW.p]].forEach(([id,dst])=>F.forEach((f,fi)=>arc(f.p,dst).slice(1,-1).forEach((q,j)=>{routes+=`<circle id="r${id}${fi}_${j}" cx="${q[0]}" cy="${q[1]}" r="5" fill="#3F3931" opacity="0"/>`})));
const dot=(f,n)=>`<div id="d${n}" class="dot" style="left:${f.p[0]}px;top:${f.p[1]}px;background:${f.col}">${f.i}</div><div class="city ${f.side}" style="left:${f.p[0]}px;top:${f.p[1]}px">${f.k}</div>`;
const ghosts=GH.map((p,n)=>`<div id="g${n}" class="gh" style="left:${p[0]}px;top:${p[1]}px">?</div>`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:560px;width:1080px;height:${H}px}.mapsvg,.routes{position:absolute;inset:0}.routes{z-index:2}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 10%,transparent 90%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 4%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.dot{position:absolute;z-index:4;width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 32px/1 "Instrument Sans";color:#3F3931;border:5px solid #FAF8F4;box-shadow:0 4px 14px rgba(63,57,49,.10);margin:-41px 0 0 -41px}
.city{position:absolute;z-index:4;font:500 36px/1 "Instrument Sans";white-space:nowrap;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4,0 0 2px #FAF8F4}
.city.L{transform:translate(calc(-100% - 50px),-50%)}.city.R{transform:translate(50px,-50%)}.city.T{transform:translate(-50%,-96px)}.city.TL{transform:translate(calc(-100% + 24px),-92px)}.city.B{transform:translate(-50%,50px)}
.gh{position:absolute;z-index:3;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;border:5px dashed #8A8279;background:#FAF8F4;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:600 32px/1 Outfit;color:#8A8279;opacity:0}
.pin{position:absolute;z-index:5;width:92px;height:92px;margin:-46px 0 0 -46px;opacity:0;box-sizing:border-box}
#pt{border-radius:50%;background:#F9DCCB;border:6px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.16);display:flex;align-items:center;justify-content:center;font:700 44px/1 Outfit;color:#3F3931}
#pn{width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:24px;overflow:hidden;box-shadow:0 8px 24px rgba(63,57,49,.22);border:5px solid #FAF8F4}
.mark{position:absolute;z-index:30;left:70px;top:190px;display:flex;align-items:center;gap:16px}
.mark .tl{width:60px;height:60px;border-radius:14px;overflow:hidden}.mark span{font:500 48px/1 Outfit;letter-spacing:-0.01em}
.txt{position:absolute;z-index:6;left:70px;right:70px;top:300px}
.eb{font:600 28px/1 "Instrument Sans";letter-spacing:.12em;color:#8A8279;margin-bottom:22px}
h1{margin:0;font:700 92px/1.04 Outfit;letter-spacing:-0.025em}
.hl{display:inline-block;background:#F9DCCB;border-radius:22px;padding:0 22px;margin-left:-6px}.hl.b{background:#D6E8F2}
.card{position:absolute;z-index:6;left:110px;right:110px;top:1330px;background:#fff;border-radius:44px;box-shadow:0 14px 40px rgba(63,57,49,.10);padding:22px 50px;opacity:0}
.row{display:flex;justify-content:space-between;align-items:center;height:110px;font:500 46px/1 "Instrument Sans"}.row+.row{border-top:2px solid #EFEAE2}
.row b{font:700 76px/1 Outfit}.row b.hl{padding:6px 22px}
.ticks div{font:500 46px/1.2 "Instrument Sans";display:flex;gap:22px;align-items:center;height:100px}.ticks i{width:56px;height:56px;border-radius:50%;background:#E2EBD9;display:flex;align-items:center;justify-content:center;font:700 32px/1 Outfit;font-style:normal;flex:none}
.full{position:absolute;inset:0;z-index:20;background:#FAF8F4}
#hook .txt,#q .txt{top:520px}#hook h1,#q h1{font-size:132px;line-height:1.02}
.av{position:absolute;left:70px;top:1180px;display:flex;gap:14px}.av div{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 36px/1 "Instrument Sans"}
.avt{position:absolute;left:70px;top:1300px;font:500 40px/1 "Instrument Sans";color:#6F6860}
#logo{display:none;z-index:25;text-align:center}#logo .tl{position:absolute;left:390px;top:560px;width:300px;height:300px;border-radius:68px;overflow:hidden}
#logo .w{position:absolute;left:0;right:0;top:920px;font:500 130px/1 Outfit;letter-spacing:-0.01em}
#logo .s{position:absolute;left:0;right:0;top:1090px;font:400 52px/1.3 "Instrument Sans"}#logo .j{position:absolute;left:0;right:0;top:1180px;font:400 44px/1.3 "Instrument Sans";color:#6F6860}
</style></head><body>
<div class="mark" id="mk"><div class="tl">${TILE}</div><span>luar</span></div>
<div id="t1" class="txt"><div class="eb">YOUR GROUP &middot; 2026</div><h1>Trips you talked<br>about vs. took.</h1></div>
<div id="t2" class="txt" style="display:none"><div class="eb">LUAR &middot; 2027</div><h1>In 2027, this<br>gets <span class="hl b">easier.</span></h1></div>
<div class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2"/></svg>
<svg class="routes" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${routes}</svg>${ghosts}
<div id="pt" class="pin" style="left:${GH[TK][0]}px;top:${GH[TK][1]}px">\u2713</div><div id="pn" class="pin" style="left:${NEW.p[0]}px;top:${NEW.p[1]}px">${TILE}</div>${F.map(dot).join('')}</div>
<div id="c1" class="card"><div class="row"><span>Trips talked about</span><b>7</b></div><div class="row" id="r2"><span>Trips actually taken</span><b class="hl">1</b></div></div>
<div id="tk" class="card ticks"><div><i>\u2713</i>A weekend you&rsquo;re all free</div><div><i>\u2713</i>A place you can all reach</div></div>
<div id="hook" class="full"><div class="txt"><div class="eb">YOUR GROUP &middot; 2026</div><h1>Your group&rsquo;s<br>2026 travel,<br><span class="hl">wrapped.</span></h1></div>
 <div class="av">${F.map(f=>`<div style="background:${f.col}">${f.i}</div>`).join('')}</div><div class="avt">4 friends. 4 cities. 1 group chat.</div></div>
<div id="logo" class="full"><div class="tl">${TILE}</div><div class="w">luar</div><div class="s">Group trips, planned together.</div><div class="j">Launching early 2027 &middot; luarapp.app</div></div>
<div id="q" class="full" style="display:none"><div class="txt"><div class="eb">YOUR TURN</div><h1>How many<br>trips did<br><span class="hl">your group</span><br>take?</h1></div></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id),L=${JSON.stringify(L)},NR=${N-1},TK=${TK};
function popEl(el,t,t0,fade=1){const q=pop(pr(t,t0-0.05,t0+0.3));el.style.opacity=cl(q)*fade;el.style.transform=\`scale(\${0.85+0.15*Math.max(0,q)})\`}
function draw(id,t,t0,fade){for(let f=0;f<4;f++)for(let j=0;j<NR;j++){const on=pr(t,t0+j*0.018,t0+0.05+j*0.018);$('r'+id+f+'_'+j).setAttribute('opacity',(on*fade*0.95).toFixed(3))}}
window.setT=function(t){
  const h=$('hook'),wq=out(pr(t,L[1]-0.35,L[1]+0.05));h.style.display=wq>=1?'none':'block';h.style.opacity=1-wq;
  $('t1').style.opacity=out(pr(t,L[1]-0.05,L[1]+0.3))*(1-pr(t,L[3]-0.2,L[3]));
  $('t2').style.display=t>=L[3]-0.05?'block':'none';{const k=out(pr(t,L[3],L[3]+0.35));$('t2').style.opacity=k;$('t2').style.transform=\`translateY(\${(1-k)*40}px)\`}
  const gfade=1-0.8*out(pr(t,L[2],L[2]+0.3)),gone=1-pr(t,L[3]-0.2,L[3]);
  for(let n=0;n<7;n++){const q=pop(pr(t,L[1]+0.1+n*0.12,L[1]+0.4+n*0.12));const g=$('g'+n);g.style.opacity=cl(q)*(n===TK?(1-pr(t,L[2],L[2]+0.2)):gfade)*gone;g.style.transform=\`scale(\${Math.max(0,q)})\`}
  popEl($('c1'),t,L[1],1-pr(t,L[3]-0.2,L[3]));{const k=pop(pr(t,L[2]+0.1,L[2]+0.4));$('r2').style.opacity=cl(k);$('r2').querySelector('b').style.transform=\`scale(\${0.6+0.4*Math.max(0,k)})\`}
  draw('t',t,L[2]+0.05,1-pr(t,L[3]-0.2,L[3]));
  {const q=pop(pr(t,L[2]+0.35,L[2]+0.65));$('pt').style.opacity=cl(q)*(1-0.7*pr(t,L[3]-0.2,L[3]));$('pt').style.transform=\`scale(\${Math.max(0,q)*(1-0.3*pr(t,L[3]-0.2,L[3]))})\`}
  draw('n',t,L[4],1);{const q=pop(pr(t,L[4]+0.4,L[4]+0.7));$('pn').style.opacity=cl(q);$('pn').style.transform=\`scale(\${Math.max(0,q)})\`}
  popEl($('tk'),t,L[4],1-pr(t,L[5]-0.2,L[5]));const tk=$('tk').children;tk[0].style.opacity=out(pr(t,L[4],L[4]+0.3));tk[1].style.opacity=out(pr(t,L[4]+1.1,L[4]+1.4));
  {const lg=$('logo'),k=out(pr(t,L[5]-0.25,L[5]+0.1));lg.style.display=k>0&&t<L[6]+0.3?'block':'none';lg.style.opacity=k;$('mk').style.opacity=1-k}
  [0,1,2,3].forEach(i=>{$('d'+i).style.transform=\`scale(\${1+0.04*Math.sin(t*3+i*2)})\`});
  const qq=out(pr(t,L[6]-0.3,L[6]+0.05));const q=$('q');q.style.display=qq>0?'block':'none';q.style.opacity=qq;
};
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film_wr.html'),html);
console.log(F.map(f=>f.k+' '+f.p).join(' | '),'|| ghosts',GH.join(' '),'| new',NEW.p);
