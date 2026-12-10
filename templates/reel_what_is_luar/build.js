// Builds film.html: the "What is Luar" ad Reel picture, a pure function of time (setT(t)), 0 to 17.9 s.
// Map: world-atlas 50m + d3-geo, same projection and look as the 10 Dec Story slides.
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const W=1080,H=900;
const proj=d3.geoConicConformal().parallels([40,56]).rotate([-7,0]).center([0,48.3]).scale(2050).translate([W/2,H/2+10]).clipExtent([[-20,-20],[W+20,H+20]]);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries));
const borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
const C={London:[-0.12,51.5],Berlin:[13.4,52.52],Madrid:[-3.7,40.42],Rome:[12.5,41.9]};
const P={};for(const k in C)P[k]=proj(C[k]).map(v=>Math.round(v));
const arc=(id,a,b,bend)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return `<path id="${id}" d="M${a[0]} ${a[1]} Q${mx-dy*bend} ${my+dx*bend} ${b[0]} ${b[1]}"/>`};
const arcs=`<g stroke="#3F3931" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity=".75">${arc('ar0',P.London,P.Rome,-.18)}${arc('ar1',P.Berlin,P.Rome,.12)}${arc('ar2',P.Madrid,P.Rome,.2)}</g>`;
const tile='data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'tile.png')).toString('base64');
const dot=(n,k,l,c,side)=>`<div id="d${n}" class="dot ${c}" style="left:${P[k][0]}px;top:${P[k][1]}px">${l}</div><div id="c${n}" class="city ${side}" style="left:${P[k][0]}px;top:${P[k][1]}px">${k}</div>`;
// chat bubbles next to each friend: the group chat saying yes and then nothing happening
const bub=(n,k,txt,dx,dy,tail)=>`<div id="b${n}" class="bub ${tail}" style="left:${P[k][0]+dx}px;top:${P[k][1]+dy}px">${txt}</div>`;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<!-- Luar ad Reel "What is Luar" (10 Dec 2026), from the 10 Dec Story slides. Cues follow the voice-over word timings in cues.json (VO sped to 1.1x). -->
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:190px;width:1080px;height:900px;transform-origin:50% 60%}
.mapsvg{position:absolute;inset:0}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 12%,transparent 86%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 5%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.dot{position:absolute;z-index:2;width:104px;height:104px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 46px/1 Outfit;color:#3F3931;border:6px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.12);margin:-58px 0 0 -58px}
.b{background:#D6E8F2}.p{background:#F9DCCB}
.city{position:absolute;z-index:2;font:600 34px/1 "Instrument Sans";color:#3F3931;white-space:nowrap}
.city.L{transform:translate(calc(-100% - 72px),-50%)}.city.R{transform:translate(72px,-50%)}
.dest{position:absolute;z-index:3;width:128px;height:128px;margin:-64px 0 0 -64px;border-radius:30px;box-shadow:0 0 0 8px #FAF8F4,0 10px 26px rgba(63,57,49,.2)}
.bub{position:absolute;z-index:4;background:#fff;border-radius:34px;padding:20px 30px;font:500 38px/1.1 "Instrument Sans";white-space:nowrap;box-shadow:0 8px 24px rgba(63,57,49,.14)}
.txt{position:absolute;left:80px;right:80px;text-align:center}
h1{margin:0;font:600 96px/1.08 Outfit;letter-spacing:-0.02em}
.sub{font:500 54px/1.3 "Instrument Sans";color:#6F6860}
ul{list-style:none;margin:0;padding:0;position:absolute;left:150px;top:1400px}
li{font:400 52px/1.2 "Instrument Sans";margin-top:30px;display:flex;align-items:center;gap:28px}
li i{flex:none;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 36px/1 Outfit;font-style:normal}
</style></head><body>
<div id="map" class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2.5"/>${arcs}</svg>
${dot(0,'London','A','b','L')}${dot(1,'Berlin','M','p','R')}${dot(2,'Madrid','S','p','L')}
<img id="dest" class="dest" src="${tile}" style="left:${P.Rome[0]}px;top:${P.Rome[1]}px"><div id="cr" class="city R" style="left:${P.Rome[0]+14}px;top:${P.Rome[1]}px">Rome</div>
${bub(0,'London','We should do a weekend!',-150,-170,'')}${bub(1,'Berlin','Yes!!',40,-150,'')}${bub(2,'Madrid','100%',-40,-150,'')}
</div>
<div id="t1" class="txt" style="top:1150px"><h1 style="font-size:112px">Friends in 3<br>different cities?</h1></div>
<div id="t2" class="txt sub" style="top:1450px">&ldquo;We should do a weekend!&rdquo;</div>
<div id="t3" class="txt sub" style="top:1530px;color:#3F3931;font-weight:600">And then nobody plans it.</div>
<div id="t4" class="txt" style="top:1150px"><h1>Luar finds where<br>to meet.</h1></div>
<ul><li id="k0"><i class="b">&check;</i>A weekend you&rsquo;re all free</li><li id="k1"><i class="p">&check;</i>Direct flights for everyone</li><li id="k2"><i class="b">&check;</i>A fair price for the whole group</li></ul>
<div id="t5" class="txt" style="top:1180px"><h1 style="font-size:100px"><span id="t5a">From &ldquo;we should&rdquo;</span><br><span id="t5b">to &ldquo;we&rsquo;re going&rdquo;.</span></h1></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id);
function rise(el,t,t0,d=0.35,dy=50,fade=1){const k=out(pr(t,t0,t0+d));el.style.opacity=k*fade;el.style.transform=(el.dataset.base||'')+\` translateY(\${(1-k)*dy}px)\`}
const L=[...Array(3)].map((_,i)=>$('ar'+i).getTotalLength());
// cue times (s), from cues.json at 1.1x
const C={sub:2.0,b0:3.0,b1:3.55,b2:3.85,nobody:4.75,s2:6.6,arcs:6.9,dest:7.75,k0:8.7,k1:10.5,k2:12.4,s3:14.55,t5b:16.35,end:17.9};
window.setT=function(t){
  // scene 1: hook on frame 0 (headline + friends already on the map)
  const h=out(pr(t,-0.4,0.15));$('t1').style.opacity=h*(1-pr(t,C.s2-0.25,C.s2));
  ['d0','d1','d2'].forEach((id,i)=>{const q=1+0.04*Math.sin(t*3+i*2);$(id).style.transform=\`scale(\${q})\`;$('c'+i).style.opacity=1});
  rise($('t2'),t,C.sub,0.35,40,1-pr(t,C.s2-0.25,C.s2));
  [C.b0,C.b1,C.b2].forEach((t0,i)=>{const e=$('b'+i),q=pop(pr(t,t0,t0+0.35));const fadeOut=1-0.65*pr(t,C.nobody,C.nobody+0.5);const gone=1-pr(t,C.s2-0.3,C.s2);
    e.style.opacity=cl(q)*fadeOut*gone;e.style.transform=\`scale(\${Math.max(0,q)})\`;e.style.transformOrigin='50% 100%'});
  rise($('t3'),t,C.nobody,0.35,40,1-pr(t,C.s2-0.25,C.s2));
  // scene 2: routes meet in Rome, three ticks on the spoken lines
  rise($('t4'),t,C.s2-0.1,0.35,40,1-pr(t,C.s3-0.25,C.s3));
  L.forEach((len,i)=>{const g=out(pr(t,C.arcs+i*0.12,C.arcs+0.9+i*0.12)),e=$('ar'+i);e.style.strokeDasharray=\`2 16\`;e.style.clipPath='';e.setAttribute('pathLength',len);
    e.style.strokeDashoffset=0;e.style.opacity=g>0.01?1:0;e.style.mask='';e.setAttribute('stroke-dasharray',\`2 16\`);e.style.strokeDasharray=g>=1?'2 16':dash(len,g)});
  const d=pop(pr(t,C.dest,C.dest+0.4));$('dest').style.transform=\`scale(\${Math.max(0,d)})\`;$('cr').style.opacity=cl(d);
  ['k0','k1','k2'].forEach(k=>rise($(k),t,C[k]-0.1,0.3,30,1-pr(t,C.s3-0.25,C.s3)));
  // scene 3: payoff line, map settles back
  const m=pr(t,C.s3-0.3,C.s3+0.4);$('map').style.opacity=1-0.25*out(m);$('map').style.transform=\`scale(\${1+0.02*Math.sin(t*0.4)})\`;
  rise($('t5a'),t,C.s3,0.35,40);$('t5a').style.display='inline-block';rise($('t5b'),t,C.t5b,0.35,40);$('t5b').style.display='inline-block';
  $('t5').style.opacity=t>=C.s3-0.05?1:0;
};
// draw a dotted path up to fraction g: dots of 2 every 18, then a gap for the rest
function dash(len,g){const n=Math.floor(len*g/18);let s=[];for(let i=0;i<n;i++)s.push(2,16);s.push(0,len+20);return s.join(' ')}
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film.html'),html);
console.log(P);
