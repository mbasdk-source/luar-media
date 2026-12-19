// Builds film.html: the "47 messages / one shared calendar" Reel picture (20 Dec 2026), a pure function of time (setT(t)), 0 to 9.6 s.
// Map: world-atlas 50m + d3-geo, same projection and look as the "What is Luar" Reel. Needs `npm i d3-geo topojson-client world-atlas`.
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const W=1080,H=900;
const proj=d3.geoConicConformal().parallels([40,56]).rotate([-4,0]).center([0,47.6]).scale(2150).translate([W/2,H/2]).clipExtent([[-20,-20],[W+20,H+20]]);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries));
const borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
// four friends, four cities (none used in earlier posts)
const F=[{k:'Lisbon',c:[-9.14,38.72],i:'J',col:'#8DBBD6',side:'R'},{k:'Amsterdam',c:[4.9,52.37],i:'N',col:'#EDA886',side:'L'},
         {k:'Vienna',c:[16.37,48.21],i:'E',col:'#A9C9A4',side:'L'},{k:'Copenhagen',c:[12.57,55.68],i:'T',col:'#E3C26F',side:'L'}];
F.forEach(f=>f.p=proj(f.c).map(Math.round));
// free days in February 2027 (1 Feb is a Monday). Only Sat 20 + Sun 21 work for all four.
const free=[[5,6,7,12,13,19,20,21,26,27],[6,7,13,14,20,21,27],[5,6,19,20,21,22,28],[12,13,14,20,21,26,27,28]];
const both=[20,21];
const dot=(f,n)=>`<div id="d${n}" class="dot" style="left:${f.p[0]}px;top:${f.p[1]}px;background:${f.col}">${f.i}</div><div class="city ${f.side}" style="left:${f.p[0]}px;top:${f.p[1]}px">${f.k}</div>`;
const msgs=[['J','Which weekend?'],['N','Not the 6th, sorry'],['E','13th?'],['T','Away the 13th'],['J','27th then?'],['E','Can\u2019t do the 27th']];
const chat=msgs.map(([i,t],n)=>{const f=F.find(x=>x.i===i);return `<div id="m${n}" class="msg"><i style="background:${f.col}">${i}</i><span>${t}</span></div>`}).join('');
let cells='';for(let d=1;d<=28;d++){const col=(d-1)%7,row=Math.floor((d-1)/7);
  const dots=F.map((f,k)=>free[k].includes(d)?`<b id="x${k}_${d}" style="background:${f.col}"></b>`:'<b class="no"></b>').join('');
  cells+=`<div id="cell${d}" class="cell${col>4?' we':''}" style="left:${col*124}px;top:${row*150}px"><span>${d}</span><div class="dd">${dots}</div></div>`}
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<!-- Luar Reel "47 messages to find one weekend" (20 Dec 2026). Cues follow the voice-over word timings in cues.json (VO at 1.1x). -->
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:380px;width:1080px;height:900px;transform-origin:50% 0}
.mapsvg{position:absolute;inset:0}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 10%,transparent 88%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 5%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.dot{position:absolute;z-index:2;width:104px;height:104px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 48px/1 Outfit;color:#3F3931;border:6px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.14);margin:-58px 0 0 -58px}
.city{position:absolute;z-index:2;font:600 52px/1 "Instrument Sans";color:#3F3931;white-space:nowrap;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4}
.city.L{transform:translate(calc(-100% - 68px),-50%)}.city.R{transform:translate(68px,-50%)}
.txt{position:absolute;z-index:5;left:60px;right:60px;text-align:center}
h1{margin:0;font:600 104px/1.05 Outfit;letter-spacing:-0.02em}
#chat{position:absolute;left:110px;right:110px;top:1300px}
.msg{display:flex;align-items:center;gap:20px;margin-top:18px}
.msg i{flex:none;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 32px/1 Outfit;font-style:normal}
.msg span{background:#fff;border-radius:30px;padding:16px 28px;font:500 38px/1.1 "Instrument Sans";box-shadow:0 6px 18px rgba(63,57,49,.12)}
#badge{position:absolute;right:70px;top:1235px;background:#3F3931;color:#FAF8F4;border-radius:40px;padding:14px 30px;font:600 38px/1 "Instrument Sans"}
#cal{position:absolute;left:58px;top:820px;width:964px;height:900px;background:#fff;border-radius:48px;box-shadow:0 14px 40px rgba(63,57,49,.14)}
#cal h2{position:absolute;left:52px;top:42px;margin:0;font:600 54px/1 Outfit}
#legend{position:absolute;right:48px;top:40px;display:flex;gap:10px}
#legend i{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 28px/1 Outfit;font-style:normal}
.wd{position:absolute;left:48px;top:130px;display:flex}.wd span{width:124px;text-align:center;font:500 30px/1 "Instrument Sans";color:#8A8279}
.grid{position:absolute;left:48px;top:180px}
.cell{position:absolute;width:116px;height:140px;border-radius:26px;background:#F6F2EC}
.cell.we{background:#EFE8DE}
.cell span{position:absolute;left:0;right:0;top:16px;text-align:center;font:500 38px/1 "Instrument Sans"}
.dd{position:absolute;left:18px;top:70px;width:80px;display:grid;grid-template-columns:repeat(2,30px);gap:10px 20px}
.dd b{width:30px;height:30px;border-radius:50%;display:block}.dd b.no{visibility:hidden}
.glow{position:absolute;z-index:-1}
#hl{position:absolute;left:${48+5*124-10}px;top:${180+2*150-10}px;width:${124+116+20}px;height:160px;border-radius:34px;border:8px solid #3F3931;box-sizing:border-box}
#tag{position:absolute;left:0;right:0;top:830px;text-align:center;font:600 44px/1 "Instrument Sans"}
</style></head><body>
<div id="t1" class="txt" style="top:110px"><h1>47 messages to find<br>one weekend?</h1></div>
<div id="t2" class="txt" style="top:120px"><h1>Or one shared<br>calendar.</h1></div>
<div id="t3" class="txt" style="top:120px"><h1 style="font-size:92px">Everyone marks the<br>days they&rsquo;re free.</h1></div>
<div id="t4" class="txt" style="top:120px"><h1 style="font-size:92px">The weekend you&rsquo;re<br>all free lights up.</h1></div>
<div id="map" class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2.5"/></svg>
${F.map(dot).join('')}</div>
<div id="badge">47 new messages</div>
<div id="chat">${chat}</div>
<div id="cal"><h2>February</h2><div id="legend">${F.map(f=>`<i style="background:${f.col}">${f.i}</i>`).join('')}</div>
<div class="wd">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div>
<div id="hl"></div><div class="grid">${cells}</div><div id="tag">All 4 free: Sat 20 &ndash; Sun 21</div></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id);
function rise(el,t,t0,d=0.35,dy=50,fade=1){const k=out(pr(t,t0,t0+d));el.style.opacity=k*fade;el.style.transform=\`translateY(\${(1-k)*dy}px)\`}
const FREE=${JSON.stringify(free)},BOTH=${JSON.stringify(both)};
// cue times (s), from cues.json at 1.1x
const C={s2:2.95,s3:4.5,s4:6.45,end:9.6};
window.setT=function(t){
  // scene 1, frame 0: headline + four named cities on the map; the group chat piles up below
  const g1=1-pr(t,C.s2-0.25,C.s2);$('t1').style.opacity=g1;
  [0,1,2,3].forEach(i=>{$('d'+i).style.transform=\`scale(\${1+0.04*Math.sin(t*3+i*2)})\`});
  for(let n=0;n<6;n++){const e=$('m'+n),q=pop(pr(t,0.25+n*0.36,0.6+n*0.36));e.style.opacity=cl(q)*g1;e.style.transform=\`translateX(\${(1-cl(q))*-40}px)\`}
  const bq=pop(pr(t,-0.4,-0.05));$('badge').style.opacity=cl(bq)*g1;$('badge').style.transform=\`scale(\${Math.max(0,bq)})\`;
  // scene 2: map shrinks up, the shared calendar rises in
  const m=out(pr(t,C.s2-0.2,C.s2+0.45));$('map').style.transform=\`translateY(\${m*-20}px) scale(\${1-0.5*m})\`;
  rise($('t2'),t,C.s2,0.35,40,1-pr(t,C.s3-0.25,C.s3));
  const c=out(pr(t,C.s2+0.05,C.s2+0.6));$('cal').style.opacity=c;$('cal').style.transform=\`translateY(\${(1-c)*260}px)\`;
  // scene 3: each friend marks their free days, one after another
  rise($('t3'),t,C.s3,0.35,40,1-pr(t,C.s4-0.25,C.s4));
  FREE.forEach((days,k)=>days.forEach((d,j)=>{const q=pop(pr(t,C.s3+0.05+k*0.4+j*0.03,C.s3+0.3+k*0.4+j*0.03));const e=$('x'+k+'_'+d);e.style.transform=\`scale(\${Math.max(0,q)})\`}));
  // scene 4: the one weekend that works for all four lights up
  rise($('t4'),t,C.s4,0.35,40);
  const h=pop(pr(t,C.s4+0.6,C.s4+1.0));$('hl').style.opacity=cl(h);$('hl').style.transform=\`scale(\${0.9+0.1*Math.max(0,h)})\`;
  const gl=out(pr(t,C.s4+0.6,C.s4+1.0));
  for(let d=1;d<=28;d++){const e=$('cell'+d);const on=BOTH.includes(d);
    e.style.background=on&&gl>0?\`rgba(255,214,120,\${gl})\`:'';e.style.opacity=on?1:1-0.45*gl;e.style.boxShadow=on?\`0 0 \${40*gl}px rgba(255,190,80,\${0.8*gl})\`:'none'}
  rise($('tag'),t,C.s4+1.0,0.35,30);
  $('t2').style.display=t>=C.s2-0.05&&t<C.s3?'block':'none';$('t3').style.display=t>=C.s3-0.05&&t<C.s4?'block':'none';$('t4').style.display=t>=C.s4-0.05?'block':'none';
};
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film.html'),html);
console.log(F.map(f=>f.k+' '+f.p));
