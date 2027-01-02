// TikTok "The trip they never took" (20 Dec 2026): one line hook, one answer, Luar style, ~8 s, loops.
const fs=require('fs'),path=require('path');
const C=JSON.parse(fs.readFileSync(path.join(__dirname,'cues_nt.json')));
const TILE='<svg viewBox="0 0 96 96" width="100%" height="100%" style="display:block"><rect width="96" height="48" fill="#D6E8F2"/><rect y="48" width="96" height="48" fill="#F9DCCB"/><path d="M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z" transform="translate(4 -2)" fill="#3F3931"/><rect y="46.75" width="96" height="2.5" fill="rgba(63,57,49,.18)"/></svg>';
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1080px;height:1920px;background:#FAF8F4;overflow:hidden;color:#3F3931}
.s{position:absolute;left:90px;right:90px;top:560px}
h1{margin:0;font:700 128px/1.04 Outfit;letter-spacing:-0.025em}
.hl{display:inline-block;background:#F9DCCB;border-radius:26px;padding:0 24px;margin-left:-8px}.hl.b{background:#D6E8F2}
.mark{position:absolute;left:90px;top:1180px;display:flex;align-items:center;gap:20px}
.mark .tl{width:84px;height:84px;border-radius:19px;overflow:hidden}.mark span{font:500 66px/1 Outfit;letter-spacing:-0.01em}
.sub{position:absolute;left:90px;top:1300px;font:400 46px/1.3 "Instrument Sans";color:#6F6860}
</style></head><body>
<div id="a" class="s"><h1>Every friend<br>group has that<br><span class="hl">trip they<br>never took.</span></h1></div>
<div id="b" class="s" style="opacity:0"><h1>Luar makes<br><span class="hl b">2027</span> the year<br>you take it.</h1>
</div><div id="m" style="opacity:0"><div class="mark"><div class="tl">${TILE}</div><span>luar</span></div><div class="sub">Launching early 2027 &middot; luarapp.app</div></div>
<script>
const cl=(x)=>Math.min(1,Math.max(0,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),out=k=>1-Math.pow(1-k,3);
const B=${C.b},E=${C.end};
window.setT=function(t){
 const a=document.getElementById('a'),b=document.getElementById('b'),m=document.getElementById('m');
 const x=out(pr(t,B-0.3,B));a.style.opacity=1-x;a.style.transform='translateY('+(-40*x)+'px)';
 const y=out(pr(t,B-0.05,B+0.3));b.style.opacity=y*(1-pr(t,E-0.25,E));b.style.transform='translateY('+(40*(1-y))+'px)';
 const z=out(pr(t,B+0.6,B+0.95));m.style.opacity=z*(1-pr(t,E-0.25,E));m.style.transform='translateY('+(30*(1-z))+'px)';
 if(t>E-0.25){a.style.opacity=pr(t,E-0.25,E);a.style.transform='none'}
};setT(0);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'film_nt.html'),html);
