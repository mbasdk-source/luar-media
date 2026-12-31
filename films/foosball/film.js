// A foosball table seen from above: six wooden friends on four rods, one per city. They knock the trip around, luar blows the whistle, everyone votes, Mexico City goes in and everyone puts on a lucha mask.
const T=10.7,GOAL=6.42,LU=4.4,ASK=8.5,BACK=10.0,BG='Bungee',NV='#1D2347',CR='#FFF4DC',YE='#FFC93C',CO='#F0573C',PK='#E8447F',TE='#12857E',BL='#2F62D8';
const RY=[872,1062,1252,1442];
const R=[{n:'CHICAGO',q:'Vegas?',at:2.14,k:BL,px:540,ps:[250,830]},{n:'DALLAS',q:'Miami?',at:2.68,k:TE,px:680,ps:[330]},{n:'ATLANTA',q:'Montreal?',at:3.21,k:NV,px:400,ps:[750]},{n:'TORONTO',q:'Mexico City?',at:3.75,k:CO,px:540,ps:[250,830]}];
const F=[{r:0,p:0,s:'#F3C39B',h:'#5A2E1A',st:'curly',m:['#2F62D8','#FFC93C']},{r:0,p:1,s:'#8A5232',h:'#1D1512',st:'beard',m:['#12857E','#FFF4DC']},{r:1,p:0,s:'#E0A377',h:'#D9862F',st:'cap',m:['#E8447F','#FFF4DC']},{r:2,p:0,s:'#C98A5E',h:'#231713',st:'groom',m:['#FFF4DC','#1D2347']},{r:3,p:0,s:'#F6CFAE',h:'#E3B04B',st:'glasses',m:['#FFC93C','#F0573C']},{r:3,p:1,s:'#6E3F27',h:'#15100E',st:'flat',m:['#7A4BD0','#FFC93C']}];
const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
const slide=(r,t)=>Math.sin(t/T*TAU*(3+r)+r*2)*24*(1-prog(t,LU,.4)*(1-prog(t,BACK-.4,.6)));
const px=(r,p,t)=>R[r].ps[p]+slide(r,t);
// ball stops: time, rod, player
const B=[[0,0,0],[.48,2,0],[.95,0,1],[1.5,1,0],[2.14,0,0],[2.68,1,0],[3.21,2,0],[3.75,3,1],[4.6,3,0]],SHOT=5.98;
const at=(b,t)=>[px(b[1],b[2],t)+(b[2]?-62:62),RY[b[1]]+(b[1]===3?50:74)];
function ball(t){for(let i=0;i<B.length-1;i++)if(t<B[i+1][0]){const a=at(B[i],B[i][0]),b=at(B[i+1],B[i+1][0]),u=(t-B[i][0])/(B[i+1][0]-B[i][0]),e=i===7?out(u):lerp(u,out(u),.35);return[lerp(a[0],b[0],e),lerp(a[1],b[1],e)]}
 const s=at(B[8],B[8][0]);if(t<SHOT)return s;if(t<GOAL+.12){const u=Math.pow(prog(t,SHOT,GOAL-SHOT),.9);return[lerp(s[0],540,u),lerp(s[1],716,u)]}if(t<BACK+.1)return null;const e=at(B[0],0),u=inout(prog(t,BACK+.1,T-BACK-.1));return[lerp(540,e[0],u),lerp(716,e[1],u)]}
const kick=(t,a)=>{const d=t-a;return d<-.16?0:d<-.03?-.95*prog(d,-.16,.13):d<.07?lerp(-.95,1.15,prog(d,-.03,.1)):d<.42?1.15*(1-back(prog(d,.07,.35))):0};
function ang(r,t){let a=0;for(const b of B)if(b[1]===r)a+=kick(t,b[0])+(b[0]===0?kick(t,T):0);if(r===3)a=a+kick(t,SHOT);
 a+=TAU*inout(prog(t,LU-.05+r*.05,.55));                       // whistle: everyone spins straight
 a+=(r<3?1:0)*1.35*Math.sin(prog(t,SHOT-.1,.75)*Math.PI);      // lift the feet, let the shot through
 a+=TAU*2*inout(prog(t,GOAL+.15+r*.07,1.0));                   // goal: everyone spins
 if(t>GOAL+1.3&&t<BACK)a+=Math.sin((t-GOAL)*TAU/1.07+r*1.6)*.42*prog(t,GOAL+1.3,.3)*(1-prog(t,BACK-.3,.3));
 a+=TAU*inout(prog(t,BACK-.05+r*.04,.5));return a}
function lucha(c,col,r,moon){const[a,b]=col;circ(c,0,0,r,a);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();poly(c,[[-10,-40],[10,-40],[4,-12],[-4,-12]],b);
 for(const k of[-1,1]){c.save();c.scale(k,1);c.beginPath();c.moveTo(3,-1);c.quadraticCurveTo(10,-20,30,-16);c.quadraticCurveTo(28,6,14,8);c.quadraticCurveTo(6,8,3,-1);c.fillStyle=b;c.fill();el(c,16,-4,8.5,7,'#fff',-.25);circ(c,15,-3,4.4,'#15100E');poly(c,[[36,2],[22,14],[36,24]],b);c.restore()}
 el(c,0,19,15,9,b);el(c,0,19,10,5.4,'#7B2A22');c.fillStyle='#fff';c.fillRect(-7,14.4,14,3.4);c.restore();
 if(moon){c.save();c.translate(-9,-37);c.scale(.17,.17);c.fillStyle=YE;c.fill(new Path2D('M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z'));c.restore()}
 el(c,-r*.4,-r*.5,8,5,'rgba(255,255,255,.55)',-.6)}
function man(c,f,t,look){const x=px(f.r,f.p,t),y=RY[f.r],a=ang(f.r,t),k=Math.cos(a),s=Math.sin(a),front=k>0,g=f.st==='groom',col=g?'#262C55':R[f.r].k,m=t<9?prog(t,GOAL+.55+f.r*.07,.12):1-prog(t,BACK+.15+f.r*.04,.1);
 const jump=t>LU&&t<GOAL?Math.sin(prog(t,VT[F.indexOf(f)],.26)*Math.PI)*.16:0;
 c.save();c.translate(x,y);c.scale(1.12+jump,1.12+jump);
 el(c,16,20,48,18+58*Math.abs(k),'rgba(8,50,30,.30)');
 const Y=v=>v*k;
 const legs=()=>{const fy=Y(74)+(s>0?-s*4:0);poly(c,[[-22,Y(30)],[22,Y(30)],[19,Y(66)],[-19,Y(66)]],g?'#171B38':'#FFF4DC');ln(c,[[0,Y(36)],[0,Y(64)]],3,'rgba(0,0,0,.22)');rr(c,-25,fy-13-6*Math.abs(s),50,26+12*Math.abs(s),9,g?'#0F1226':'#3A2418');rr(c,-20,fy-10-6*Math.abs(s),40,6,3,'rgba(255,255,255,.28)')};
 const torso=()=>{const h=Math.max(18,Math.abs(Y(36)));rr(c,-40,-h,80,h*2,16,col);rr(c,-52,-h*.8,17,h*1.45,8,col);rr(c,35,-h*.8,17,h*1.45,8,col);circ(c,-43,h*.72*Math.sign(k),8,f.s);circ(c,43,h*.72*Math.sign(k),8,f.s);
  c.fillStyle='rgba(255,255,255,.16)';c.fillRect(-32,-h+5,9,h*2-10);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(24,-h+4,14,h*2-8);
  if(front&&k>.3){if(g){poly(c,[[-15,Y(-34)],[15,Y(-34)],[0,Y(26)]],'#fff');circ(c,0,Y(-4),2.6,NV);circ(c,0,Y(8),2.6,NV);poly(c,[[-17,Y(-31)],[-17,Y(-15)],[0,Y(-23)]],CO);poly(c,[[17,Y(-31)],[17,Y(-15)],[0,Y(-23)]],CO);circ(c,0,Y(-23),4.5,'#B93524');circ(c,25,Y(-16),7,PK);circ(c,25,Y(-16),3,YE)}
   else{c.save();c.scale(1,k);txt(c,String(f.r*2+f.p+2),0,16,`400 38px ${BG}`,'rgba(255,255,255,.95)','center');c.restore()}}
  else if(!front&&!g){c.save();c.scale(1,-k);c.restore()}};
 const headF=()=>{const hy=Y(-60),r=33;c.save();c.translate(0,hy);
  if(m>0&&k>-.1){const p=1+.25*Math.sin(m*Math.PI);c.save();c.scale(p,p);lucha(c,f.m,r+3,g);c.restore();c.restore();return}
  if(m>0){circ(c,0,0,r+3,f.m[0]);ln(c,[[-8,-18],[8,-6],[-8,6],[8,18]],4,f.m[1]);c.restore();return}
  if(f.st==='curly')for(let i=0;i<9;i++){const b=Math.PI+i*Math.PI/8;circ(c,Math.cos(b)*27,Math.sin(b)*24-6,14,f.h)}
  circ(c,0,0,r,front?f.s:f.h);
  if(front){c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();const o=(1-k)*-16;c.translate(0,o);
   if(f.st==='curly'){for(let i=0;i<6;i++)circ(c,-26+i*10.4,-27+Math.abs(i-2.5)*2,10,f.h)}
   if(f.st==='beard'){el(c,0,-34,34,16,f.h);c.beginPath();c.moveTo(-36,2);c.quadraticCurveTo(0,22,36,2);c.lineTo(36,44);c.lineTo(-36,44);c.fillStyle=f.h;c.fill()}
   if(f.st==='groom'){c.beginPath();c.moveTo(-36,-8);c.quadraticCurveTo(-14,-14,2,-24);c.quadraticCurveTo(18,-12,36,-8);c.lineTo(36,-44);c.lineTo(-36,-44);c.fillStyle=f.h;c.fill()}
   if(f.st==='glasses'){poly(c,[[-36,-10],[-20,-20],[14,-14],[36,-22],[36,-44],[-36,-44]],f.h)}
   if(f.st==='flat'){c.fillStyle=f.h;c.fillRect(-36,-44,72,27)}
   el(c,-20,9,6,4,'rgba(235,90,70,.35)');el(c,20,9,6,4,'rgba(235,90,70,.35)');
   for(const e of[-1,1]){el(c,e*12,-3,7.6,8.6,'#fff');circ(c,e*12+look(x,y)[0]*3.4,-3+look(x,y)[1]*3.6,4.2,'#15100E');ln(c,[[e*7,-16+(t<LU?-e*0-1:0)],[e*18,-15-(t<LU?-3:3)]],3.4,f.st==='glasses'?'#A8781F':f.h)}
   if(f.st==='glasses')for(const e of[-1,1]){c.beginPath();c.arc(e*12,-3,11,0,TAU);c.strokeStyle=NV;c.lineWidth=3.6;c.stroke()}
   const op=t>R[f.r].at-.1&&t<R[f.r].at+.55;if(op||(t>GOAL&&t<BACK))el(c,0,17,8,7,'#7B2A22');else if(t>LU+.3&&t<BACK){c.beginPath();c.arc(0,11,10,.15,Math.PI-.15);c.lineWidth=4;c.strokeStyle='#7B2A22';c.stroke()}else ln(c,[[-7,18],[7,16]],4,'#7B2A22');
   c.restore();if(f.st==='cap'){c.save();c.translate(0,o*.6);c.beginPath();c.arc(0,-6,34.5,Math.PI*1.04,Math.PI*1.96);c.closePath();c.fillStyle=YE;c.fill();rr(c,-37,-16,74,10,5,'#E39A1C');c.restore()}
   if(g){c.save();c.translate(0,-30+o*.5);poly(c,[[-20,6],[-24,-16],[-10,-5],[0,-21],[10,-5],[24,-16],[20,6]],YE);circ(c,0,-20,4,CO);circ(c,-23,-16,3.4,CO);circ(c,23,-16,3.4,CO);c.restore()}}
  el(c,-14,-20,9,5,'rgba(255,255,255,.35)',-.6);c.restore()};
 if(s>=0){headF();torso();legs()}else{legs();torso();headF()}
 // collars where the rod goes in
 rr(c,-62,-11,13,22,5,'#23262F');rr(c,49,-11,13,22,5,'#23262F');c.restore()}
const VT=[4.95,5.12,5.29,5.46,5.63,5.8];
function floor(c){const s=180;for(let y=0;y<11;y++)for(let x=0;x<6;x++){c.fillStyle=(x+y)%2?'#F7DDC4':'#EE9F7C';c.fillRect(x*s,y*s,s,s);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x*s+6,y*s+6,s-12,5)}
 const g=c.createRadialGradient(540,900,300,540,900,1200);g.addColorStop(0,'rgba(120,40,30,0)');g.addColorStop(1,'rgba(110,30,40,.5)');c.fillStyle=g;c.fillRect(0,0,W,H)}
function table(c){for(let i=0;i<8;i++)rr(c,44+i*2,668+i*8,1010-i*2,944,50,'rgba(70,20,20,.06)');
 for(const x of[90,900]){rr(c,x,1560,96,150,20,'#5A2D1B')}
 rr(c,34,650,1012,944,44,'#6B361F');rr(c,34,650,1012,924,44,'#94502C');rr(c,46,660,988,900,36,'#A95F36');
 c.save();c.beginPath();c.roundRect(46,660,988,900,36);c.clip();for(let i=0;i<26;i++){c.strokeStyle='rgba(90,40,20,.2)';c.lineWidth=2+rnd(i)*3;c.beginPath();const y=660+i*36;c.moveTo(40,y);c.bezierCurveTo(300,y+rnd(i+5)*24-12,700,y-rnd(i+9)*24+12,1040,y+rnd(i)*10);c.stroke()}c.restore();
 rr(c,92,716,896,798,20,'#5A2D1B');rr(c,100,726,880,786,14,'#2FA56E');c.save();c.beginPath();c.roundRect(100,726,880,786,14);c.clip();for(let i=0;i<8;i+=2){c.fillStyle='#38B57B';c.fillRect(100,726+i*98.25,880,98.25)}
 c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=7;c.strokeRect(116,742,848,754);ln(c,[[116,1157],[964,1157]],7,'rgba(255,255,255,.75)');c.beginPath();c.arc(540,1157,120,0,TAU);c.stroke();c.strokeRect(350,742,380,100);c.strokeRect(350,1396,380,100);
 const g=c.createLinearGradient(0,726,0,800);g.addColorStop(0,'rgba(0,40,20,.45)');g.addColorStop(1,'rgba(0,40,20,0)');c.fillStyle=g;c.fillRect(100,726,880,74);c.restore();
 // goals
 for(const y of[672,1500]){rr(c,392,y,296,62,14,'#3A1B10');c.save();c.beginPath();c.roundRect(400,y+6,280,50,10);c.clip();c.fillStyle='#120A10';c.fillRect(400,y,280,70);for(let i=-4;i<20;i++){ln(c,[[400+i*20,y],[470+i*20,y+70]],2,'rgba(255,255,255,.45)');ln(c,[[470+i*20,y],[400+i*20,y+70]],2,'rgba(255,255,255,.45)')}c.restore()}
 for(const[x,y]of[[72,690],[1008,690],[72,1530],[1008,1530]]){circ(c,x,y,13,'#C98B2F');circ(c,x-2,y-2,9,YE);ln(c,[[x-5,y-5],[x+3,y+3]],3,'#9A6516')}}
function rod(c,r,t){const y=RY[r],o=slide(r,t),L=r%2;c.fillStyle='rgba(8,50,30,.28)';c.fillRect(100,y+14,880,12);const g=c.createLinearGradient(0,y-9,0,y+9);g.addColorStop(0,'#8C93A3');g.addColorStop(.35,'#FFFFFF');g.addColorStop(1,'#717889');c.fillStyle=g;c.fillRect(L?0:40+o*.5,y-9,L?1040+o*.5:1040,18);
 for(const x of[40,1010]){rr(c,x-8,y-24,46,48,10,'#23262F');rr(c,x-3,y-20,36,8,4,'rgba(255,255,255,.25)')}
 const hx=L?-34+o*.5:1052+o*.5;rr(c,hx,y-27,76,54,20,R[r].k===NV?PK:R[r].k);rr(c,hx+8,y-20,60,9,5,'rgba(255,255,255,.4)')}
function plate(c,r,t){const o=R[r],x=o.px+slide(r,t)*.5,y=RY[r],b=1+.12*Math.sin(prog(t,2.42+r*.14,.3)*Math.PI);c.save();c.translate(x,y);c.scale(b,b);const w=r===0||r===3?286:290;rr(c,-w/2+5,-32,w,78,14,'rgba(8,50,30,.35)');rr(c,-w/2,-38,w,76,14,CR);rr(c,-w/2+6,-32,w-12,64,10,o.k);txt(c,o.n,0,16,`400 46px ${BG}`,CR,'center');c.restore();
 const p=back(prog(t,o.at-.02,.26))*(1-prog(t,LU+.1,.18));if(p>0){const f='800 50px Outfit';c.font=f;const bw=c.measureText(o.q).width+56,dir=r===1?-1:r===2?1:r===0?-1:1;c.save();c.translate(x,y-78);c.rotate(Math.sin(t*7+r)*.025+(r%2?.04:-.04));c.scale(p,p);rr(c,-bw/2+5,-46,bw,88,34,'rgba(8,50,30,.3)');poly(c,[[dir*bw*.3,20],[dir*bw*.42,20],[dir*(bw/2+30),52]],'#fff');rr(c,-bw/2,-52,bw,88,34,'#fff');txt(c,o.q,0,9,f,NV,'center');c.restore()}}
function vote(c,t){F.forEach((f,i)=>{const p=back(prog(t,VT[i],.22))*(1-prog(t,SHOT+.1,.15));if(p>0){const x=px(f.r,f.p,t)+50,y=RY[f.r]-92;c.save();c.translate(x,y);c.scale(p,p);circ(c,0,4,31,'rgba(8,50,30,.35)');circ(c,0,0,31,'#fff');circ(c,0,0,25,i===0?BL:i===2?TE:CO);ln(c,[[-11,1],[-3,10],[12,-9]],7,'#fff');c.restore()}})}
const fit=(c,s,x,y,z,w,f,font=BG,wt=400)=>{c.font=`${wt} ${z}px ${font}`;c.letterSpacing='0px';const m=c.measureText(s).width;if(m>w)z*=w/m;txt(c,s,x,y,`${wt} ${z}px ${font}`,f,'center')};
function papel(c,y,p,t){if(p<=0)return;c.save();c.translate(0,lerp(-260,0,back(p)));ln(c,Array.from({length:13},(_,i)=>[i*90,y+Math.sin(i/12*Math.PI)*18]),4,'#fff');const K=[PK,YE,TE,CO,'#7A4BD0',BL];for(let i=0;i<8;i++){const x=i*136-4,yy=y+Math.sin((x+60)/1080*Math.PI)*18;c.save();c.translate(x+64,yy);c.transform(1,0,Math.sin(t*4+i)*.09,1,0,0);c.fillStyle=K[i%6];c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.lineTo(60,82);for(let j=0;j<6;j++)c.quadraticCurveTo(50-j*20,104,40-j*20,82);c.closePath();
  const h=(x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,TAU,true)};h(0,42,15);for(let j=0;j<8;j++)h(Math.cos(j*TAU/8)*28,42+Math.sin(j*TAU/8)*28,6);for(const k of[-1,1]){h(k*46,18,6);h(k*46,66,6)}c.fill('evenodd');c.restore()}c.restore()}
function panel(c,t){const X=60,Y=228,PW=960,PH=392;rr(c,X+8,Y+14,PW,PH,34,'rgba(90,25,30,.35)');ln(c,[[250,600],[250,680]],22,'#C98B2F');ln(c,[[830,600],[830,680]],22,'#C98B2F');rr(c,X,Y,PW,PH,34,'#C98B2F');rr(c,X+4,Y+4,PW-8,PH-12,31,YE);rr(c,X+16,Y+16,PW-32,PH-36,22,NV);
 for(let i=0;i<30;i++){const u=i/30,per=2*(PW+PH),d=u*per;let x,y;if(d<PW){x=X+d;y=Y+8}else if(d<PW+PH){x=X+PW-8;y=Y+d-PW}else if(d<2*PW+PH){x=X+PW-(d-PW-PH);y=Y+PH-12}else{x=X+8;y=Y+PH-(d-2*PW-PH)}}
 const S=[[BACK+.12-T,LU-.04],[LU-.04,GOAL],[GOAL,ASK],[ASK,BACK+.12],[BACK+.12,T+LU]];
 S.forEach(([a,b],i)=>{if(t<a||t>=b)return;const o=out(prog(t,a,.16)),q=i===4||i===0?0:i;c.save();c.beginPath();c.roundRect(X+16,Y+16,PW-32,PH-36,22);c.clip();c.translate(540,Y+PH/2);c.scale(1,o);c.translate(-540,-(Y+PH/2));
  if(q===0){const b=z=>1+.05*Math.sin(prog(t,z,.3)*Math.PI);fit(c,'BACHELOR PARTY',540,342,120*b(.15),880,CR);fit(c,'IN 2027?',540,444,104*b(.7),880,CR);
   c.save();c.translate(540,548);const k=t<9?t:-1;c.scale(b(1.5),b(1.5));txt(c,'6 friends. 4 cities.',0,0,'800 80px Outfit',YE,'center');c.restore()}
  if(q===1){tile(c,96,262,76);txt(c,'luar',190,324,'500 80px Outfit',CR);txt(c,'Everyone votes',984,322,'800 66px Outfit',YE,'right');
   const O=[['Vegas',BL,[0]],['Miami',TE,[2]],['Montreal',PK,[]],['Mexico City',CO,[1,3,4,5]]];O.forEach(([n,k,v],j)=>{const y=358+j*59;txt(c,n,100,y+37,`${j===3?800:600} 42px Outfit`,CR);rr(c,376,y+3,602,44,12,'rgba(255,255,255,.12)');const w=v.reduce((s,z)=>s+out(prog(t,VT[z],.2)),0);if(w>0.02)rr(c,376,y+3,Math.max(24,w*150.5),44,12,k);const N=v.filter(z=>t>VT[z]+.05).length;if(N)txt(c,String(N),376+Math.max(40,w*150.5)-18,y+38,'800 36px Outfit','#fff','right')})}
  if(q===2){fit(c,'MEXICO CITY',540,362,132*(1+.1*Math.sin(prog(t,GOAL,.4)*Math.PI)),880,YE);const p=out(prog(t,GOAL+.5,.25));c.globalAlpha=p;txt(c,'April 16 to 18, all 6 are free',540,456,'800 60px Outfit',CR,'center');c.globalAlpha=out(prog(t,GOAL+.95,.25));rr(c,130,494,820,82,41,TE);txt(c,'Direct flights from all 4 cities',540,551,'700 50px Outfit','#fff','center');c.globalAlpha=1}
  if(q===3){fit(c,'WHERE ARE YOU',540,330,92,860,CR);fit(c,'TAKING THE GROOM?',540,416,92,870,YE);follow(c,540,444,84,CO,CR);txt(c,'Launching early 2027 · luarapp.app',540,574,'700 38px Outfit',CR,'center')}
  c.restore()});
 // bulbs around the frame
 const run=t*8|0;for(let i=0;i<22;i++){const x=X+34+i*(PW-68)/21;for(const y of[Y+9,Y+PH-13])circ(c,x,y,5.5,(i+run)%3?'#FFF6D8':CO)}}
window.FILM={T,fonts:[`400 60px ${BG}`,'800 60px Outfit','700 60px Outfit','600 60px Outfit','500 60px Outfit'],draw(c,t){
 const hit=B.concat([[SHOT]]).reduce((s,b)=>s+(t>=b[0]&&t<b[0]+.12?1-(t-b[0])/.12:0),0),gs=t>GOAL&&t<GOAL+.4?1-(t-GOAL)/.4:0;
 floor(c);c.save();c.translate(Math.sin(t*70)*(hit*3+gs*14),Math.cos(t*61)*(hit*2+gs*12));table(c);
 const b=ball(t),look=(x,y)=>{const q=b||[540,300],d=Math.hypot(q[0]-x,q[1]-y)||1;return[(q[0]-x)/d,(q[1]-y)/d]};
 if(b){for(let i=6;i>0;i--){const q=ball(Math.max(0,t-i*.018));if(q&&!(t>BACK&&t-i*.018<BACK+.1))circ(c,q[0],q[1],25-i*2,`rgba(255,255,255,${.28-i*.035})`)}
  circ(c,b[0]+9,b[1]+13,26,'rgba(8,50,30,.35)');circ(c,b[0],b[1],27,'#FFFDF5');c.save();c.beginPath();c.arc(b[0],b[1],27,0,TAU);c.clip();c.translate(b[0],b[1]);c.rotate((b[0]+b[1])*.03);for(let i=0;i<5;i++)circ(c,Math.cos(i*TAU/5)*23,Math.sin(i*TAU/5)*23,7,NV);circ(c,0,0,8,NV);c.restore();el(c,b[0]-9,b[1]-11,7,4,'#fff',-.6)}
 for(let r=0;r<4;r++)rod(c,r,t);F.forEach(f=>man(c,f,t,look));for(let r=0;r<4;r++)plate(c,r,t);vote(c,t);
 // kick sparks
 for(const k of B.concat([[SHOT,3,0]])){const u=prog(t,k[0]-.05,.24);if(u>0&&u<1&&k[0]!==4.6){const q=at(k,k[0]);for(let i=0;i<8;i++){const a=i*TAU/8+.3;ln(c,[[q[0]+Math.cos(a)*(34+u*34),q[1]+Math.sin(a)*(34+u*34)],[q[0]+Math.cos(a)*(44+u*52),q[1]+Math.sin(a)*(44+u*52)]],7*(1-u)+1,YE)}}}
 c.restore();panel(c,t);
 papel(c,-4,prog(t,GOAL+.2,.4)*(1-prog(t,BACK,.3)),t);
 // marigold and paper confetti out of the goal
 if(t>GOAL&&t<GOAL+3.4)for(let i=0;i<110;i++){const u=t-GOAL-rnd(i+9)*.15;if(u<0)continue;const a=rnd(i)*Math.PI*1.1-.05*Math.PI,v=500+rnd(i+40)*900,x=540+Math.cos(a)*v*out(clamp(u*.9)),y=700+Math.sin(a)*v*.55*out(clamp(u))*(i%3?1:-1)+430*u*u*(.5+rnd(i+3));if(y>1960)continue;c.save();c.translate(x,y);c.rotate(i+u*5);c.scale(1,Math.cos(u*7+i));if(i%3===0){for(let j=0;j<6;j++)circ(c,Math.cos(j*TAU/6)*10,Math.sin(j*TAU/6)*10,8,'#FF9A1F');circ(c,0,0,8,'#E8651A')}else{c.fillStyle=[PK,YE,TE,BL,CR][i%5];c.fillRect(-14,-9,28,18)}c.restore()}
 const g=back(prog(t,GOAL+.02,.28))*(1-prog(t,GOAL+.95,.18));if(g>0){c.save();c.translate(540,1130);c.rotate(-.09);c.scale(g,g);c.font=`400 190px ${BG}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=NV;c.lineWidth=44;c.strokeText('GOAL!',0,60);c.strokeText('GOAL!',0,74);txt(c,'GOAL!',0,60,`400 190px ${BG}`,YE,'center');c.restore()}
 mark(c,64,142,60,NV,HANDLE);
}};
