// TikTok "The trip they never took" FUN cut (20 Dec 2026): kinetic type synced to VO words, chat stickers, NEVER BOOKED stamp,
// destination postcards dropping on the beat, BOOKED stamp, luar logo beat. Luar palette. ~8.6 s, hard-cut loop to frame 0.
const fs=require('fs'),path=require('path');
const TILE='<svg viewBox="0 0 96 96" width="100%" height="100%" style="display:block"><rect width="96" height="48" fill="#D6E8F2"/><rect y="48" width="96" height="48" fill="#F9DCCB"/><path d="M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z" transform="translate(4 -2)" fill="#3F3931"/><rect y="46.75" width="96" height="2.5" fill="rgba(63,57,49,.18)"/></svg>';
// VO word starts (s)
const W1=[['Every',0],['friend',.4],['group',.76],['has',1.0],['that',1.24],['trip',1.48],['they',1.76],['never',2.08],['took.',2.4]];
const W2=[['Luar',3.12],['makes',3.6],['2027',3.88],['the',4.88],['year',5.04],['you',5.36],['take',5.56],['it.',5.76]];
const BUB=[['Lisbon next summer?? \u{1F1F5}\u{1F1F9}',.25,70,330,-5,'#fff'],['100% in \u{1F64C}',.6,650,430,4,'#D6E8F2'],['let\u2019s pick dates!',.95,600,1330,-3,'#fff'],
  ['\u{1F44D}\u{1F44D}\u{1F44D}',1.3,90,1350,6,'#F9DCCB'],['...',1.75,820,1470,0,'#fff'],['maybe 2027 \u{1F605}',2.15,200,1490,-4,'#F6E7B8']];
const PC=[['Lisbon','\u{1F1F5}\u{1F1F9}','#F9DCCB',-8,120,420],['Tokyo','\u{1F338}','#D6E8F2',6,560,380],['Rome','\u{1F355}','#F6E7B8',-3,330,300],
  ['New York','\u{1F5FD}','#E2EBD9',9,620,560],['Marrakech','\u{1F42A}','#F9DCCB',-10,90,610],['Reykjavik','\u{1F30B}','#D6E8F2',4,360,520],['Barcelona','\u2600\uFE0F','#F6E7B8',-5,240,700]];
const PCT=[3.12,3.37,3.62,3.88,4.13,4.38,4.63]; // card drops on the half-beat grid
const words=(W,id)=>W.map(([w,t],i)=>`<span class="w" id="${id}${i}">${w}</span>`).join(' ');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
#stage{position:absolute;inset:0;transform-origin:50% 50%}
.mark{position:absolute;z-index:40;left:70px;top:190px;display:flex;align-items:center;gap:14px}.mark .tl{width:58px;height:58px;border-radius:13px;overflow:hidden}.mark span{font:500 46px/1 Outfit}
.big{position:absolute;left:80px;right:80px;z-index:10;font:800 132px/1.03 Outfit;letter-spacing:-0.03em}
.w{display:inline-block;transform-origin:50% 70%;margin:0 0.04em}
#s1{top:640px}#s2{top:1020px;font-size:138px}
.hl{background:#F9DCCB;border-radius:26px;padding:0 18px;margin:0 -6px}.hl2{background:#D6E8F2;border-radius:26px;padding:0 18px;margin:0 -6px}
.bub{position:absolute;z-index:5;font:600 44px/1 "Instrument Sans","Noto Color Emoji";padding:26px 34px;border-radius:40px;box-shadow:0 10px 28px rgba(63,57,49,.12);white-space:nowrap;opacity:0}
.stamp{position:absolute;z-index:30;font:800 92px/1 Outfit;letter-spacing:.04em;padding:18px 36px;border:10px solid;border-radius:26px;opacity:0;white-space:nowrap}
#st1{left:150px;top:1150px;color:#D9776B;border-color:#D9776B;background:rgba(250,248,244,.85)}
#st2{left:300px;top:560px;color:#5E9C6A;border-color:#5E9C6A;background:rgba(250,248,244,.88)}
.pc{position:absolute;z-index:4;width:400px;height:300px;border-radius:34px;box-shadow:0 16px 40px rgba(63,57,49,.16);border:12px solid #fff;box-sizing:border-box;opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.pc .e{font:130px/1 "Noto Color Emoji"}.pc .n{margin-top:14px;font:700 46px/1 Outfit}
#fl{position:absolute;inset:0;z-index:50;background:#F9DCCB;opacity:0}
#logo{position:absolute;inset:0;z-index:45;background:#FAF8F4;display:none}
#logo .tl{position:absolute;left:390px;top:620px;width:300px;height:300px;border-radius:68px;overflow:hidden;box-shadow:0 20px 50px rgba(63,57,49,.14)}
#logo .wm{position:absolute;left:0;right:0;top:980px;text-align:center;font:500 140px/1 Outfit}
#logo .s{position:absolute;left:0;right:0;top:1160px;text-align:center;font:500 50px/1.3 "Instrument Sans"}
#logo .s b{background:#F9DCCB;border-radius:16px;padding:4px 16px}
</style></head><body><div id="stage">
<div class="mark" id="mk"><div class="tl">${TILE}</div><span>luar</span></div>
${BUB.map(([t,_,x,y,r,c],i)=>`<div class="bub" id="b${i}" style="left:${x}px;top:${y}px;background:${c}">${t}</div>`).join('')}
<div id="s1" class="big">${W1.slice(0,5).map(([w],i)=>`<span class="w" id="a${i}">${w}</span>`).join(' ')} <span class="w hl" id="a5">trip</span> ${W1.slice(6).map(([w],i)=>`<span class="w" id="a${i+6}">${w}</span>`).join(' ')}</div>
<div id="st1" class="stamp">NEVER BOOKED</div>
${PC.map(([n,e,c,r,x,y],i)=>`<div class="pc" id="p${i}" style="left:${x}px;top:${y}px;background:${c}"><div class="e">${e}</div><div class="n">${n}</div></div>`).join('')}
<div id="s2" class="big" style="display:none">${W2.map(([w],i)=>`<span class="w${w==='2027'?' hl2':''}" id="c${i}">${w}</span>`).join(' ')}</div>
<div id="st2" class="stamp">BOOKED \u2713</div>
</div>
<div id="logo"><div class="tl">${TILE}</div><div class="wm">luar</div><div class="s">Group trips, actually taken.<br><b>Launching early 2027</b> &middot; luarapp.app</div></div>
<div id="fl"></div>
<script>
const cl=x=>Math.min(1,Math.max(0,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),out=k=>1-Math.pow(1-k,3);
const back=k=>{if(k<=0)return 0;if(k>=1)return 1;const c1=2.2,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const $=i=>document.getElementById(i);const W1=${JSON.stringify(W1)},W2=${JSON.stringify(W2)},BUB=${JSON.stringify(BUB.map(b=>[b[1],b[4]]))},PC=${JSON.stringify(PC.map(p=>p[3]))},PCT=${JSON.stringify(PCT)};
const CUT=3.06,LOGO=6.3,END=8.6;
function pulse(t,t0){const u=t-t0;if(u<=0)return 1;return 1+0.15*Math.exp(-u*8)*Math.sin(u*24)}
function stampT(el,t,t0,rot){const k=pr(t,t0,t0+0.16);el.style.opacity=k>0?1:0;const s=3-2*out(k);el.style.transform='rotate('+rot+'deg) scale('+s+')'}
window.setT=function(t){
 const p1=t<CUT,p2=t>=CUT&&t<LOGO;
 // shake after stamps
 let sh=0;[[2.4,14],[5.62,14]].forEach(([s,a])=>{const u=t-s-0.16;if(u>0&&u<0.35)sh+=a*Math.exp(-u*12)*Math.sin(u*70)});
 $('stage').style.transform='translate('+sh+'px,'+(sh*0.6)+'px)';
 // part 1
 $('s1').style.display=p1?'block':'none';
 W1.forEach(([w,s],i)=>{const e=$('a'+i);e.style.transform='scale('+pulse(t,s)+')';e.style.opacity=t<0.001?1:(t>=s?1:0.32)});
 if(t<0.001)W1.forEach((_,i)=>{$('a'+i).style.opacity=1});
 BUB.forEach(([s,r],i)=>{const e=$('b'+i);const k=back(pr(t,s,s+0.28));e.style.display=p1?'block':'none';e.style.opacity=cl(k*3)*(t<0.001?0:1);e.style.transform='rotate('+r+'deg) scale('+(0.3+0.7*k)+')'});
 stampT($('st1'),t,2.4,-8);$('st1').style.display=p1?'block':'none';
 // whip transition
 const wp=pr(t,CUT-0.12,CUT+0.12);$('fl').style.opacity=(t>CUT-0.08&&t<CUT+0.14)?(1-Math.abs(t-CUT)/0.14)*0.9:0;
 if(p1&&t>CUT-0.12){$('s1').style.transform='translateY('+(-600*out(pr(t,CUT-0.12,CUT)))+'px)';$('s1').style.filter='blur('+(20*pr(t,CUT-0.12,CUT))+'px)'}else{$('s1').style.transform='none';$('s1').style.filter='none'}
 // part 2
 $('s2').style.display=p2?'block':'none';
 W2.forEach(([w,s],i)=>{const e=$('c'+i);const k=back(pr(t,s-0.04,s+0.2));e.style.opacity=cl(k*4);e.style.transform='translateY('+(60*(1-Math.min(1,k)))+'px) scale('+(w==='2027'?pulse(t,s)*(0.6+0.4*k):(0.6+0.4*k))+')'});
 PC.forEach((r,i)=>{const e=$('p'+i);const s=PCT[i];const k=back(pr(t,s,s+0.22));e.style.display=p2?'flex':'none';e.style.opacity=cl(k*3);e.style.transform='translateY('+(-500*(1-Math.min(1,k)))+'px) rotate('+(r+(1-Math.min(1,k))*25)+'deg) scale('+(1.3-0.3*Math.min(1,k))+')'});
 stampT($('st2'),t,5.62,-6);$('st2').style.display=p2?'block':'none';
 $('mk').style.display=(p1||p2)?'flex':'none';
 // logo beat
 const lg=$('logo');lg.style.display=t>=LOGO?'block':'none';
 if(t>=LOGO){const k=back(pr(t,LOGO,LOGO+0.35));lg.querySelector('.tl').style.transform='scale('+k+') rotate('+(-10*(1-Math.min(1,k)))+'deg)';
  const k2=out(pr(t,LOGO+0.2,LOGO+0.5));lg.querySelector('.wm').style.opacity=k2;lg.querySelector('.wm').style.transform='translateY('+(40*(1-k2))+'px)';
  const k3=out(pr(t,LOGO+0.45,LOGO+0.75));lg.querySelector('.s').style.opacity=k3;lg.querySelector('.s').style.transform='translateY('+(40*(1-k3))+'px)'}
};setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film_fn.html'),html);
