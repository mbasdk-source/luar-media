// TikTok "4 trips your group should take in 2027" (20 Dec 2026). World map, no end card, ends on a question that loops to the hook.
// Picture is a pure function of time setT(t). Cues come from cues_tt.json (VO word timings after speed-up).
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const cues=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_tt.json')));
const W=1080,H=760;
const box={type:'MultiPoint',coordinates:[[-88,62],[148,62],[-88,24],[148,24],[30,66],[30,22]]};
const proj=d3.geoNaturalEarth1().rotate([-30,0]).fitExtent([[30,40],[W-30,H-40]],box);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries));
const borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
const G=proj([16,53]).map(Math.round); // the group, in Europe
const F=[{i:'A',col:'#8DBBD6'},{i:'S',col:'#EDA886'},{i:'L',col:'#A9C9A4'},{i:'M',col:'#E3C26F'}];
const T=[{o:'Cherry blossoms',e:'\u{1F338}',k:'Tokyo',c:[139.69,35.69]},{o:'The bachelor party',e:'\u{1F942}',k:'Lisbon',c:[-9.14,38.72],lab:'L'},
         {o:'The marathon',e:'\u{1F3C3}',k:'New York',c:[-74.0,40.71],lab:'B'},{o:'The birthday weekend',e:'\u{1F382}',k:'Marrakech',c:[-7.99,31.63],lab:'B'}];
T.forEach(d=>d.p=proj(d.c).map(Math.round));
const N=26;
function arc(a,b){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,o=Math.min(140,L*0.3);
  let cx=mx-dy/L*o,cy=my+dx/L*o;if(cy>my){cx=mx+dy/L*o;cy=my-dx/L*o}
  const pts=[];for(let j=0;j<=N;j++){const s=j/N;pts.push([(1-s)*(1-s)*a[0]+2*(1-s)*s*cx+s*s*b[0],(1-s)*(1-s)*a[1]+2*(1-s)*s*cy+s*s*b[1]].map(v=>Math.round(v*10)/10))}return pts}
let routes='';T.forEach((d,ti)=>{arc(G,d.p).slice(1,-1).forEach((q,j)=>{routes+=`<circle id="r${ti}_${j}" cx="${q[0]}" cy="${q[1]}" r="7" fill="#3F3931" opacity="0"/>`})});
const stack=`<div id="grp" style="position:absolute;z-index:3;left:${G[0]}px;top:${G[1]}px;transform:translate(-50%,-50%);display:flex">${F.map((f,n)=>`<i style="width:58px;height:58px;border-radius:50%;background:${f.col};border:4px solid #FAF8F4;margin-left:${n?-18:0}px;display:flex;align-items:center;justify-content:center;font:600 28px/1 Outfit;font-style:normal;color:#3F3931">${f.i}</i>`).join('')}</div><div id="grpl" class="plab" style="left:${G[0]}px;top:${G[1]}px;transform:translate(-50%,-90px);opacity:1;font-size:36px">your group</div>`;
const pin=(d,n)=>`<div id="p${n}" class="pin" style="left:${d.p[0]}px;top:${d.p[1]}px"><span>${d.e}</span></div><div id="pl${n}" class="plab ${d.lab||''}" style="left:${d.p[0]}px;top:${d.p[1]}px">${d.k}</div>`;
const chips=T.map((d,n)=>`<div id="c${n}" class="chip"><div class="num">${n+1}/4</div><div class="em">${d.e}</div><div class="on">${d.o}</div><div class="in">in ${d.k}</div></div>`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:400px;width:1080px;height:${H}px}
.mapsvg{position:absolute;inset:0}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 12%,transparent 88%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 4%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.routes{position:absolute;inset:0;z-index:2}
.pin{position:absolute;z-index:4;width:88px;height:88px;margin:-44px 0 0 -44px;border-radius:50%;background:#3F3931;border:7px solid #FAF8F4;box-sizing:border-box;box-shadow:0 8px 24px rgba(63,57,49,.25);display:flex;align-items:center;justify-content:center;opacity:0}
.pin span{font:44px/1 "Noto Color Emoji"}
.plab{position:absolute;z-index:4;font:600 40px/1 "Instrument Sans";white-space:nowrap;transform:translate(-50%,56px);opacity:0;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4,0 0 2px #FAF8F4}
.plab.L{transform:translate(calc(-100% - 54px),-50%)}.plab.B{transform:translate(-50%,54px)}
.txt{position:absolute;z-index:5;left:50px;right:50px;text-align:center}
h1{margin:0;font:600 88px/1.06 Outfit;letter-spacing:-0.02em}
.chip{position:absolute;z-index:5;left:110px;right:110px;top:1190px;height:290px;background:#fff;border-radius:52px;box-shadow:0 14px 40px rgba(63,57,49,.14);text-align:center;opacity:0}
.chip .em{margin-top:26px;font:84px/1 "Noto Color Emoji"}
.chip .on{margin-top:18px;font:600 72px/1 Outfit;letter-spacing:-0.015em}
.chip .in{margin-top:14px;font:500 46px/1 "Instrument Sans";color:#8A8279}
.chip .num{position:absolute;left:34px;top:28px;font:600 38px/1 Outfit;color:#8A8279}
#hook{position:absolute;inset:0;z-index:20;background:#3F3931;color:#FAF8F4;text-align:center}
#hook .l1{position:absolute;left:0;right:0;top:420px;font:600 96px/1.08 Outfit;letter-spacing:-0.02em}
#hook .yr{position:absolute;left:0;right:0;top:670px;font:600 380px/1 Outfit;letter-spacing:-0.04em;color:#E3C26F}
#hook .row{position:absolute;left:0;right:0;top:1130px;display:flex;justify-content:center;gap:30px;font:110px/1 "Noto Color Emoji"}
#launch{position:absolute;z-index:5;left:0;right:0;top:1240px;text-align:center;opacity:0}
#launch span{display:inline-block;background:#3F3931;color:#FAF8F4;border-radius:60px;padding:28px 52px;font:600 60px/1 Outfit}
#q{position:absolute;inset:0;z-index:21;background:#3F3931;color:#FAF8F4;text-align:center;display:none}
#q .l{position:absolute;left:60px;right:60px;top:560px;font:600 120px/1.06 Outfit;letter-spacing:-0.02em}
#q .row{position:absolute;left:0;right:0;top:1000px;display:flex;justify-content:center;gap:30px;font:110px/1 "Noto Color Emoji"}
</style></head><body>
<div id="t1" class="txt" style="top:150px"><h1>4 trips your group<br>should take in 2027</h1></div>
<div id="t2" class="txt" style="top:150px;display:none"><h1>Plan your group<br>trip with Luar.</h1></div>
<div id="map" class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="1.6"/></svg>
<svg class="routes" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${routes}</svg>${stack}${T.map(pin).join('')}</div>
${chips}
<div id="launch"><span>Launching early 2027</span></div>
<div id="hook"><div class="l1"><span style="color:#E3C26F">4 trips</span> your group<br>should take in</div><div class="yr" id="yr">2027</div><div class="row">${T.map((d,n)=>`<span id="he${n}">${d.e}</span>`).join('')}</div></div>
<div id="q"><div class="l">Which one is<br><span style="color:#E3C26F">your group</span><br>doing?</div><div class="row">${T.map(d=>`<span>${d.e}</span>`).join('')}</div></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id);
const NR=${N-1},O=${JSON.stringify(cues.trips)},C=${JSON.stringify(cues.c)};
function rise(el,t,t0,d=0.35,dy=40){const k=out(pr(t,t0,t0+d));el.style.opacity=k;el.style.transform=\`translateY(\${(1-k)*dy}px)\`}
window.setT=function(t){
  const h=$('hook'),wq=out(pr(t,O[0]-0.35,O[0]+0.05));h.style.display=wq>=1?'none':'block';
  h.style.clipPath=\`circle(\${(1-wq)*120}% at 50% 50%)\`;$('yr').style.transform=\`scale(\${1+0.05*out(pr(t,0,2.4))})\`;
  [0,1,2,3].forEach(i=>{$('he'+i).style.display='inline-block';$('he'+i).style.transform=\`translateY(\${-22*Math.max(0,Math.sin(Math.PI*pr(t,0.25+i*0.2,0.6+i*0.2)))}px)\`});
  $('t1').style.opacity=out(pr(t,O[0]-0.05,O[0]+0.3))*(1-pr(t,C.plan-0.25,C.plan));
  for(let n=0;n<4;n++){const a=O[n],b=n<3?O[n+1]:C.plan,gone=pr(t,b-0.2,b);
    for(let j=0;j<NR;j++){const e=$('r'+n+'_'+j);const on=pr(t,a+0.02+j*0.016,a+0.06+j*0.016);e.setAttribute('opacity',(on*(1-gone*0.75)*0.9).toFixed(3))}
    const pq=pop(pr(t,a+0.3,a+0.6));let s=Math.max(0,pq)*(1-0.35*out(pr(t,b-0.2,b+0.1)));if(t>=C.plan)s=0.55-0.05*out(pr(t,C.plan,C.plan+0.4));
    $('p'+n).style.opacity=cl(pq);$('p'+n).style.transform=\`scale(\${s})\`;
    $('pl'+n).style.opacity=cl(out(pr(t,a+0.4,a+0.7))*(1-gone));
    const ch=$('c'+n),cq=pop(pr(t,a-0.05,a+0.3));ch.style.opacity=cl(cq)*(1-gone);ch.style.transform=\`scale(\${0.85+0.15*Math.max(0,cq)})\`}
  $('t2').style.display=t>=C.plan-0.05?'block':'none';rise($('t2'),t,C.plan);
  const lq=pop(pr(t,C.launch-0.05,C.launch+0.3));$('launch').style.opacity=cl(lq);$('launch').style.transform=\`scale(\${0.85+0.15*Math.max(0,lq)})\`;
  const qq=out(pr(t,C.q-0.3,C.q+0.05));const q=$('q');q.style.display=qq>0?'block':'none';q.style.clipPath=\`circle(\${qq*120}% at 50% 50%)\`;
};
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film_tt.html'),html);
console.log('G',G,T.map(d=>d.k+' '+d.p).join(' | '));
