// Builds film.html: the "Where's your group going in 2027?" Reel picture (27 Dec 2026), a pure function of time (setT(t)), 0 to 10.25 s.
// Aspirational: four friends in four cities, four trips they could take in 2027 (bachelor party, weekend away, marathon trip,
// Erasmus reunion), each drawn as dotted routes meeting in one place. No group-chat pain, no prices, no flight claims.
// Map: world-atlas 50m + d3-geo, same look as the other map Reels. Needs `npm i d3-geo topojson-client world-atlas`.
const fs=require('fs'),path=require('path'),d3=require('d3-geo'),topo=require('topojson-client');
// Variant: `node build.js` = A (frame 0 is the map), `node build.js b` = B (19 Dec, Max asked for a stronger hook on its own
// screen before the map: "4 trips your group should take in 2027" on a dark full screen, then a circle wipe into the map).
const B=process.argv[2]==='b';
const w=require('world-atlas/countries-50m.json');
const W=1080,H=900;
const proj=d3.geoConicConformal().parallels([40,56]).rotate([-6,0]).center([0,46.5]).scale(2000).translate([W/2,H/2]).clipExtent([[-20,-20],[W+20,H+20]]);
const gp=d3.geoPath(proj);
const land=gp(topo.merge(w,w.objects.countries.geometries));
const borders=gp(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
// four friends, four cities (none used in earlier posts)
const F=[{k:'Dublin',c:[-6.26,53.35],i:'A',col:'#8DBBD6',side:'R'},{k:'Paris',c:[2.35,48.86],i:'S',col:'#EDA886',side:'L'},
         {k:'Munich',c:[11.58,48.14],i:'L',col:'#A9C9A4',side:'T'},{k:'Barcelona',c:[2.17,41.39],i:'M',col:'#E3C26F',side:'R'}];
F.forEach(f=>f.p=proj(f.c).map(Math.round));
// four 2027 trips, each a new destination for the feed
const T=[{o:'The bachelor party',e:'\u{1F942}',k:'Budapest',c:[19.04,47.5],s:'T'},{o:'The weekend away',e:'\u2600\uFE0F',k:'Porto',c:[-8.61,41.15]},
         {o:'The marathon trip',e:'\u{1F3C3}',k:'Valencia',c:[-0.38,39.47]},{o:'The Erasmus reunion',e:'\u{1F393}',k:'Bologna',c:[11.34,44.49],s:'R'}];
T.forEach(d=>d.p=proj(d.c).map(Math.round));
// dotted route from each friend to each destination: a gentle arc, 22 dots
const N=22;
function arc(a,b){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,o=Math.min(90,L*0.22);
  const cx=mx-dy/L*o,cy=my+dx/L*o-o*0.3;const pts=[];
  for(let j=0;j<=N;j++){const s=j/N;pts.push([(1-s)*(1-s)*a[0]+2*(1-s)*s*cx+s*s*b[0],(1-s)*(1-s)*a[1]+2*(1-s)*s*cy+s*s*b[1]].map(v=>Math.round(v*10)/10))}return pts}
let routes='';const R={};
T.forEach((d,ti)=>F.forEach((f,fi)=>{const pts=arc(f.p,d.p);R[ti+'_'+fi]=pts;
  routes+=pts.slice(1,-1).map((q,j)=>`<circle id="r${ti}_${fi}_${j}" cx="${q[0]}" cy="${q[1]}" r="6" fill="${f.col}" opacity="0"/>`).join('')}));
const dot=(f,n)=>`<div id="d${n}" class="dot" style="left:${f.p[0]}px;top:${f.p[1]}px;background:${f.col}">${f.i}</div><div class="city ${f.side}" style="left:${f.p[0]}px;top:${f.p[1]}px">${f.k}</div>`;
const pin=(d,n)=>`<div id="p${n}" class="pin" style="left:${d.p[0]}px;top:${d.p[1]}px"><span>${d.e}</span></div><div id="pl${n}" class="plab ${d.s||''}" style="left:${d.p[0]}px;top:${d.p[1]}px">${d.k}</div>`;
const chips=T.map((d,n)=>`<div id="c${n}" class="chip">${B?`<div class="num">${n+1}/4</div>`:''}<div class="em">${d.e}</div><div class="on">${d.o}</div><div class="in">in ${d.k}</div></div>`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<!-- Luar Reel "Where's your group going in 2027?" (27 Dec 2026). Cues follow the voice-over word timings in cues.json (VO at 1.1x). -->
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.map{position:absolute;left:0;top:330px;width:1080px;height:900px}
.mapsvg{position:absolute;inset:0}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 9%,transparent 90%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 5%,transparent 96%,#FAF8F4);pointer-events:none;z-index:1}
.routes{position:absolute;inset:0;z-index:2}
.dot{position:absolute;z-index:3;width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 44px/1 Outfit;color:#3F3931;border:6px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.14);margin:-54px 0 0 -54px}
.city{position:absolute;z-index:3;font:600 50px/1 "Instrument Sans";color:#3F3931;white-space:nowrap;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4,0 0 2px #FAF8F4}
.city.L{transform:translate(calc(-100% - 64px),-50%)}.city.R{transform:translate(64px,-50%)}.city.T{transform:translate(-50%,-122px)}
.pin{position:absolute;z-index:4;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;background:#3F3931;border:7px solid #FAF8F4;box-sizing:border-box;box-shadow:0 8px 24px rgba(63,57,49,.25);display:flex;align-items:center;justify-content:center;opacity:0}
.pin span{font:56px/1 "Noto Color Emoji"}
.plab{position:absolute;z-index:4;font:600 46px/1 "Instrument Sans";white-space:nowrap;transform:translate(-50%,70px);opacity:0;text-shadow:0 0 10px #FAF8F4,0 0 4px #FAF8F4}
.plab.T{transform:translate(-30%,64px)}.plab.R{transform:translate(calc(-100% - 70px),-50%)}
.txt{position:absolute;z-index:5;left:50px;right:50px;text-align:center}
h1{margin:0;font:600 100px/1.05 Outfit;letter-spacing:-0.02em}
.chip{position:absolute;z-index:5;left:90px;right:90px;top:1270px;height:330px;background:#fff;border-radius:56px;box-shadow:0 14px 40px rgba(63,57,49,.14);text-align:center;opacity:0}
.chip .em{margin-top:34px;font:96px/1 "Noto Color Emoji"}
.chip .on{margin-top:22px;font:600 80px/1 Outfit;letter-spacing:-0.015em}
.chip .in{margin-top:18px;font:500 48px/1 "Instrument Sans";color:#8A8279}
#hook{position:absolute;inset:0;z-index:20;background:#3F3931;color:#FAF8F4;text-align:center}
#hook .l1{position:absolute;left:0;right:0;top:470px;font:600 96px/1.08 Outfit;letter-spacing:-0.02em}
#hook .yr{position:absolute;left:0;right:0;top:720px;font:600 400px/1 Outfit;letter-spacing:-0.04em;color:#E3C26F}
#hook .row{position:absolute;left:0;right:0;top:1230px;display:flex;justify-content:center;gap:34px}
#hook .row i{width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:600 72px/1 Outfit;font-style:normal;color:#3F3931}
.chip .num{position:absolute;left:36px;top:30px;font:600 40px/1 Outfit;color:#8A8279}
#launch{position:absolute;z-index:5;left:0;right:0;top:1350px;text-align:center;opacity:0}
#launch span{display:inline-block;background:#3F3931;color:#FAF8F4;border-radius:60px;padding:30px 56px;font:600 64px/1 Outfit;letter-spacing:-0.01em}
</style></head><body>
${B?'<div id="t1" class="txt" style="top:110px"><h1 style="font-size:84px">4 trips your group<br>should take in 2027</h1></div>':'<div id="t1" class="txt" style="top:90px"><h1>Where&rsquo;s your group<br>going in 2027?</h1></div>'}
${B?'<div id="t2" class="txt" style="top:120px"><h1>Plan your group<br>trip with Luar.</h1></div>':'<div id="t2" class="txt" style="top:120px"><h1>Plan them<br>together.</h1></div>'}
<div id="map" class="map"><svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2.5"/></svg>
<svg class="routes" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${routes}</svg>
${F.map(dot).join('')}${T.map(pin).join('')}</div>
${chips}
${B?`<div id="hook"><div class="l1"><span style="color:#E3C26F">4 trips</span> your group<br>should take in</div><div class="yr" id="yr">2027</div><div class="row">${F.map((f,n)=>`<i id="hn${n}" style="background:${f.col}">${n+1}</i>`).join('')}</div></div>`:''}
<div id="launch"><span>Launching early 2027</span></div>
<script>
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a));
const out=k=>1-Math.pow(1-k,3),pop=k=>{if(k<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=id=>document.getElementById(id);
function rise(el,t,t0,d=0.35,dy=50,fade=1){const k=out(pr(t,t0,t0+d));el.style.opacity=k*fade;el.style.transform=\`translateY(\${(1-k)*dy}px)\`}
const NR=${N-1};
// cue times (s), from cues.json at 1.1x: the four trips, "Plan them together", "Launching early 2027", end of picture
const B=${B};
const O=B?[2.75,3.78,4.83,5.98]:[2.27,3.42,4.51,5.79],C=B?{plan:7.35,launch:8.9,end:10.58}:{plan:7.27,launch:8.58,end:10.25};
window.setT=function(t){
  // B: hook screen (readable at frame 0), the numbers bounce, then a circle wipe opens onto the map
  if(B){const h=$('hook'),w=out(pr(t,O[0]-0.35,O[0]+0.05));h.style.display=w>=1?'none':'block';
    h.style.clipPath=\`circle(\${(1-w)*120}% at 50% 62%)\`;$('yr').style.transform=\`scale(\${1+0.04*out(pr(t,0,2.5))})\`;
    [0,1,2,3].forEach(i=>{$('hn'+i).style.transform=\`translateY(\${-18*Math.max(0,Math.sin(Math.PI*pr(t,0.3+i*0.18,0.65+i*0.18)))}px)\`})}
  // frame 0: the question in big type over the map with the four friends' named cities
  $('t1').style.opacity=(B?out(pr(t,O[0]-0.05,O[0]+0.3)):1)*(1-pr(t,C.plan-0.25,C.plan));
  [0,1,2,3].forEach(i=>{$('d'+i).style.transform=\`scale(\${1+0.04*Math.sin(t*3+i*2)})\`});
  // each trip: dotted routes from all four cities meet at the destination, the trip card pops in below
  for(let n=0;n<4;n++){
    const a=O[n],b=n<3?O[n+1]:C.plan;const gone=pr(t,b-0.2,b);
    for(let f=0;f<4;f++)for(let j=0;j<NR;j++){const e=$('r'+n+'_'+f+'_'+j);const on=pr(t,a+0.05+j*0.022,a+0.1+j*0.022);e.setAttribute('opacity',(on*(1-gone)*0.95).toFixed(3))}
    const pq=pop(pr(t,a+0.4,a+0.7));
    // a trip's pin stays on the map, smaller, once the next trip starts; at "Plan them together" all four settle at 0.8
    const final=pr(t,C.plan,C.plan+0.4);
    let s=Math.max(0,pq)*(1-0.4*out(pr(t,b-0.2,b+0.1)));
    if(t>=C.plan) s=0.6+0.2*out(final);
    $('p'+n).style.opacity=cl(pq);$('p'+n).style.transform=\`scale(\${s})\`;
    const lab=out(pr(t,a+0.5,a+0.8))*(1-gone)+out(final);$('pl'+n).style.opacity=cl(lab);
    const ch=$('c'+n),cq=pop(pr(t,a-0.05,a+0.3));ch.style.opacity=cl(cq)*(1-gone);ch.style.transform=\`scale(\${0.85+0.15*Math.max(0,cq)})\`;
  }
  // "Plan them together.": all four trips on the map, then "Launching early 2027"
  rise($('t2'),t,C.plan,0.35,40);
  const lq=pop(pr(t,C.launch-0.05,C.launch+0.3));$('launch').style.opacity=cl(lq);$('launch').style.transform=\`scale(\${0.85+0.15*Math.max(0,lq)})\`;
  $('t2').style.display=t>=C.plan-0.05?'block':'none';
};
setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,B?'film_b.html':'film.html'),html);
console.log(F.map(f=>f.k+' '+f.p).join(' | '),'||',T.map(d=>d.k+' '+d.p).join(' | '));
