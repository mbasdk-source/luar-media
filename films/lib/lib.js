// Shared helpers for the canvas films. Each film.js sets window.FILM={T,fonts,draw(c,t)}; draw is a pure function of time.
const W=1080,H=1920,TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p,prog=(t,a,d)=>clamp((t-a)/d);
const out=p=>1-Math.pow(1-p,3),inout=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const back=p=>p<=0?0:p>=1?1:1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
const rnd=i=>{let x=Math.imul(i+1,0x9E3779B1);x^=x>>>15;x=Math.imul(x,0x85EBCA6B);x^=x>>>13;x=Math.imul(x,0xC2B2AE35);x^=x>>>16;return(x>>>0)/4294967296};
const mix=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],p)).toString(16).padStart(2,'0')).join('')};
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}}
function poly(c,p,f){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()}
function circ(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function txt(c,s,x,y,font,f,al='left',ls='0px'){c.font=font;c.textAlign=al;c.textBaseline='alphabetic';c.letterSpacing=ls;c.fillStyle=f;c.fillText(s,x,y);c.letterSpacing='0px'}
function tile(c,x,y,s){c.save();rr(c,x,y,s,s,s*.225);c.clip();c.fillStyle='#D6E8F2';c.fillRect(x,y,s,s/2);c.fillStyle='#F9DCCB';c.fillRect(x,y+s/2,s,s/2);
 c.translate(x,y);c.scale(s/96,s/96);c.translate(4,-2);c.fillStyle='#3F3931';c.fill(new Path2D('M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z'));c.restore();c.fillStyle='rgba(63,57,49,.18)';c.fillRect(x,y+s*.487,s,s*.026)}
// Pass HANDLE as the label to show the account name from the first second.
function mark(c,x,y,s,col,label='luar'){tile(c,x,y,s);txt(c,label,x+s*1.25,y+s*.74,`500 ${s*.8}px Outfit`,col)}
// Follow button: HANDLE is @luarapp.app on Instagram and @luarapp on TikTok (set by render.js from APP=ig|tt)
function follow(c,cx,y,h,bg,ink){const f=`800 ${h*.56}px Outfit`,s='Follow '+HANDLE;c.font=f;c.letterSpacing='0px';const w=c.measureText(s).width+h*1.1;rr(c,cx-w/2,y,w,h,h/2,bg);txt(c,s,cx,y+h*.7,f,ink,'center')}
window.addEventListener('load',async()=>{const F=window.FILM;await Promise.all(F.fonts.map(f=>document.fonts.load(f)));const cv=document.getElementById('c');const c=cv.getContext('2d');
 window.frame=(t,q)=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);F.draw(c,t);return cv.toDataURL('image/jpeg',q||.93)};window.READY=true});
