const fs=require('fs'),d3=require('d3-geo'),topo=require('topojson-client');
const w=require('world-atlas/countries-50m.json');
const countries=topo.feature(w,w.objects.countries);
const W=1080,H=900;
const proj=d3.geoConicConformal().parallels([40,56]).rotate([-7,0]).center([0,48.3]).scale(2050).translate([W/2,H/2+10]).clipExtent([[-20,-20],[W+20,H+20]]);
const path=d3.geoPath(proj);
const land=path(topo.merge(w,w.objects.countries.geometries));
const borders=path(topo.mesh(w,w.objects.countries,(a,b)=>a!==b));
const C={London:[-0.12,51.5],Berlin:[13.4,52.52],Madrid:[-3.7,40.42],Rome:[12.5,41.9]};
const P={};for(const k in C)P[k]=proj(C[k]).map(v=>Math.round(v));
console.log(P);
const mapSvg=`<svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#E8DFD1"/><path d="${borders}" fill="none" stroke="#FAF8F4" stroke-width="2.5"/>ARCS</svg>`;
const arc=(a,b,bend)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return `<path d="M${a[0]} ${a[1]} Q${mx-dy*bend} ${my+dx*bend} ${b[0]} ${b[1]}"/>`};
const arcs=`<g stroke="#3F3931" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" fill="none" opacity=".75">${arc(P.London,P.Rome,-.18)}${arc(P.Berlin,P.Rome,.12)}${arc(P.Madrid,P.Rome,.2)}</g>`;
const dot=(k,l,c,side)=>`<div class="dot ${c}" style="left:${P[k][0]}px;top:${P[k][1]}px">${l}</div><div class="city ${side}" style="left:${P[k][0]}px;top:${P[k][1]}px">${k}</div>`;
const dots=dot('London','A','b','L')+dot('Berlin','M','p','R')+dot('Madrid','S','p','L');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500&display=swap" rel="stylesheet">
<style>
html,body{margin:0;background:#FAF8F4}
.s{position:relative;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;display:none}.s.on{display:block}
.map{position:absolute;left:0;top:210px;width:1080px;height:900px}
.mapsvg{position:absolute;inset:0}
.map:after{content:"";position:absolute;inset:0;background:linear-gradient(#FAF8F4,transparent 12%,transparent 86%,#FAF8F4),linear-gradient(90deg,#FAF8F4,transparent 5%,transparent 96%,#FAF8F4);pointer-events:none}
.dot{position:absolute;z-index:2;width:104px;height:104px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 46px/1 Outfit;color:#3F3931;transform:translate(-50%,-50%);border:6px solid #FAF8F4;box-shadow:0 6px 18px rgba(63,57,49,.12)}
.b{background:#D6E8F2}.p{background:#F9DCCB}
.city{position:absolute;z-index:2;font:600 34px/1 "Instrument Sans";color:#3F3931;white-space:nowrap}
.city.L{transform:translate(calc(-100% - 72px),-50%)}.city.R{transform:translate(72px,-50%)}
.dest{position:absolute;z-index:3;transform:translate(-50%,-50%);width:128px;height:128px;border-radius:30px;box-shadow:0 0 0 8px #FAF8F4,0 10px 26px rgba(63,57,49,.2)}
.txt{position:absolute;left:90px;right:90px;top:1160px;text-align:center}
h1{margin:0;font:500 84px/1.12 Outfit;letter-spacing:-0.01em;color:#3F3931}
p{margin:40px 0 0;font:400 50px/1.35 "Instrument Sans";color:#6F6860}
ul{list-style:none;margin:48px auto 0;padding:0;display:inline-block;text-align:left}
li{font:400 50px/1.2 "Instrument Sans";color:#3F3931;margin-top:26px;display:flex;align-items:center;gap:26px}
li i{flex:none;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 34px/1 Outfit;font-style:normal;color:#3F3931}
</style></head><body>
<div class="s" id="s1"><div class="map">${mapSvg.replace('ARCS','')}${dots}</div>
<div class="txt"><h1>Three friends.<br>Three cities.</h1><p>&ldquo;We should do a weekend!&rdquo;<br>And then nobody plans it.</p></div></div>
<div class="s" id="s2"><div class="map">${mapSvg.replace('ARCS',arcs)}${dots}
<img class="dest" src="tile.png" style="left:${P.Rome[0]}px;top:${P.Rome[1]}px"><div class="city R" style="left:${P.Rome[0]+14}px;top:${P.Rome[1]}px">Rome</div></div>
<div class="txt" style="top:1130px"><h1>Luar finds where<br>to meet.</h1>
<ul><li><i class="b">✓</i>A weekend you&rsquo;re all free</li><li><i class="p">✓</i>Direct flights for everyone</li><li><i class="b">✓</i>A fair price for the whole group</li></ul></div></div>
<div class="s" id="s3">
<img src="tile.png" style="position:absolute;left:390px;top:400px;width:300px;height:300px">
<div style="position:absolute;left:0;right:0;top:750px;text-align:center;font:500 130px/1 Outfit;letter-spacing:-0.01em;color:#3F3931">luar</div>
<div class="txt" style="top:960px"><h1 style="font-size:72px">From &ldquo;we should&rdquo;<br>to &ldquo;we&rsquo;re going&rdquo;.</h1>
<p>Dates, place and flights, sorted in one app. No more endless group chat.</p><p style="color:#3F3931;font-weight:500">We&rsquo;re building it now.<br>Join the waitlist 👇</p></div></div>
<script>window.show=n=>{document.querySelectorAll('.s').forEach((e,i)=>e.classList.toggle('on',i===n))}</script></body></html>`;
fs.writeFileSync('slides.html',html);
