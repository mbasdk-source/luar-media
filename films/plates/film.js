// A circus poster: an octopus spins four plates, one per friend. They all slip, luar's banner drops, the plates land in a neat stack as everyone marks their days, one weekend is left. The plates fly back up and loop.
const T=10.8,DROP=5.42,BACK=10.12,AF='"Alfa Slab One"',INK='#1B2350',CR='#FFF6E0',CO='#F2583E',CD='#C93A2B',YE='#FFC83D',TE='#12857E';
const P=[{n:'CHICAGO',q:'“maybe?”',at:2.05,x:182,y:900,k:'#2F6BE0',k2:'#A9CBFF',land:6.45},{n:'TORONTO',q:'“not May”',at:3.15,x:416,y:722,k:'#E8447F',k2:'#FFC1D8',land:6.75},{n:'BERLIN',q:'no reply',at:4.45,x:664,y:722,k:'#12857E',k2:'#9FE3D3',land:7.05},{n:'LONDON',q:'“what trip?”',at:4.95,x:898,y:900,k:'#7A4BD0',k2:'#D8C2FF',land:7.32}];
const HAND=[[222,1190],[404,1036],[676,1036],[858,1190]],REST=[[196,1130],[262,968],[818,968],[884,1150]];
const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
const bz=(p,u)=>{const v=1-u;return[0,1].map(i=>v*v*v*p[0][i]+3*v*v*u*p[1][i]+3*v*u*u*p[2][i]+u*u*u*p[3][i])};
const cyc=(t,k,o=0)=>Math.sin(t/T*TAU*k+o);
// tentacle: tapered, inked, suckers along one side
function arm(c,p,w0,w1,side,front){const N=64,q=[];for(let i=0;i<=N;i++)q.push([...bz(p,i/N),lerp(w0,w1,Math.pow(i/N,.8))]);
 for(const[x,y,w]of q)circ(c,x,y,w+7,INK);for(const[x,y,w]of q)circ(c,x,y,w,front?CO:CD);
 for(let i=6;i<N-2;i+=5){const[x,y,w]=q[i],[a,b]=q[i+1],d=Math.hypot(a-x,b-y)||1,nx=-(b-y)/d*side,ny=(a-x)/d*side;circ(c,x+nx*w*.5,y+ny*w*.5,w*.36,'#FFB49A');circ(c,x+nx*w*.5,y+ny*w*.5,w*.17,CD)}}
function star(c,x,y,r,f,a=0){c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.42:r,b=i*TAU/10-TAU/4;c.lineTo(Math.cos(b)*q,Math.sin(b)*q)}c.closePath();c.fillStyle=f;c.fill();c.restore()}
function plate(c,x,y,a,ph,o,ry=30,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);el(c,0,13,46,13,INK);el(c,0,6,120,ry+6,INK);el(c,0,0,113,ry,o.k);el(c,0,-1,100,ry*.86,'#FFFDF4');
 for(let i=0;i<9;i++){const b=ph+i*TAU/9;c.beginPath();c.ellipse(0,-1,88,ry*.74,0,b,b+.36);c.strokeStyle=o.k;c.lineWidth=9;c.lineCap='butt';c.stroke()}
 el(c,0,-1,54,ry*.46,o.k2);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.ellipse(0,0,107,ry*.93,0,Math.PI*1.1,Math.PI*1.4);c.stroke();c.restore()}
function tag(c,x,y,o,q,rot,s){if(s<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);rr(c,-122,8,250,122,12,'rgba(27,35,80,.35)');rr(c,-125,0,250,122,12,INK);rr(c,-118,7,236,108,8,CR);txt(c,o.n,0,50,`400 40px ${AF}`,o.k,'center');
 if(q>0){c.save();c.translate(0,92);c.scale(q,q);txt(c,o.q,0,8,`800 39px Outfit`,INK,'center');c.restore()}else{for(let i=0;i<3;i++)circ(c,-26+i*26,88,7,'#C9C2B4')}c.restore()}
function bg(c,t){c.fillStyle='#FFD25E';c.fillRect(0,0,W,H);const n=16,r=t/T*TAU/n*2;for(let i=0;i<n;i++){const a=r+i*TAU/n;poly(c,[[540,1260],[540+Math.cos(a)*1900,1260+Math.sin(a)*1900],[540+Math.cos(a+TAU/n/2)*1900,1260+Math.sin(a+TAU/n/2)*1900]],'#FBB52F')}
 let g=c.createRadialGradient(540,1200,80,540,1200,900);g.addColorStop(0,'rgba(255,250,220,.85)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let y=0;y<26;y++)for(let x=0;x<28;x++){const X=x*40+(y%2)*20,Y=700+y*34,d=Math.abs(X-540)/540;circ(c,X,Y,7*clamp(d*1.5-.6),'rgba(233,120,30,.28)')}
 // canopy
 for(let i=0;i<9;i++){const x=i*120,sw=Math.sin(t/T*TAU*3+i*.8)*5;c.beginPath();c.moveTo(x,0);c.lineTo(x+120,0);c.lineTo(x+120,58);c.quadraticCurveTo(x+60+sw,124,x,58);c.closePath();c.fillStyle=INK;c.fill();c.beginPath();c.moveTo(x+4,0);c.lineTo(x+116,0);c.lineTo(x+116,54);c.quadraticCurveTo(x+60+sw,112,x+4,54);c.closePath();c.fillStyle=i%2?CR:TE;c.fill()}
 // ring
 el(c,540,1660,760,190,INK);el(c,540,1650,740,178,'#E9A13C');el(c,540,1640,690,150,'#F7C873');for(let i=0;i<60;i++)el(c,rnd(i)*1080,1540+rnd(i+70)*190,3+rnd(i+9)*5,2+rnd(i+9)*2,'rgba(160,90,20,.3)');
 c.fillStyle=INK;c.beginPath();c.moveTo(0,1700);c.quadraticCurveTo(540,1810,1080,1700);c.lineTo(1080,1920);c.lineTo(0,1920);c.fill();c.save();c.beginPath();c.moveTo(0,1712);c.quadraticCurveTo(540,1822,1080,1712);c.lineTo(1080,1920);c.lineTo(0,1920);c.clip();for(let i=-1;i<10;i++){c.fillStyle=i%2?CO:CR;c.fillRect(i*120+10,1690,120,240);}c.restore();for(let i=0;i<9;i++){const u=(i*120+70)/1080;star(c,i*120+70,1822+Math.sin(u*Math.PI)*42,32,i%2?CO:CR,cyc(t,2,i)*.15)}}
// goldfish judge in a bowl
function fish(c,t,ok){c.save();c.translate(112,1600);c.scale(.92,.92);el(c,0,64,92,16,'rgba(27,35,80,.3)');circ(c,0,0,84,INK);circ(c,0,0,77,'#D7F3F7');c.save();c.beginPath();c.arc(0,0,77,0,TAU);c.clip();c.fillStyle='#6FCBE0';c.fillRect(-80,-34+cyc(t,6)*3,160,130);const x=cyc(t,3)*10;el(c,x,14,34,22,'#FF8A1F');poly(c,[[x-28,14],[x-58,-8],[x-58,36]],'#FF8A1F');circ(c,x+15,8,9,'#fff');circ(c,x+18,6,5,INK);ln(c,ok?[[x+18,22],[x+25,25],[x+31,20]]:[[x+22,24],[x+29,24]],4,INK);for(let i=0;i<4;i++){const p=(t/T*4+i*.25)%1;circ(c,x+36+i*4,8-p*40,4,'rgba(255,255,255,.8)')}c.restore();ln(c,[[-52,-34],[-40,-50],[-22,-60]],9,'rgba(255,255,255,.9)');rr(c,-56,-92,112,20,10,INK);rr(c,-50,-88,100,12,6,'#BFE9F2');
 // score card
 c.translate(104,-54);c.rotate(.1+cyc(t,5)*.05);ln(c,[[0,40],[0,86]],10,INK);rr(c,-54,-42,108,84,10,INK);rr(c,-48,-36,96,72,6,CR);txt(c,ok?'10':'uh oh',0,ok?22:12,`400 ${ok?56:31}px ${AF}`,ok?TE:CD,'center');c.restore()}
function octo(c,t,calm,look,panic){const X=540+Math.sin(t*38)*5*panic,Y=1330+cyc(t,8)*7;c.save();c.translate(X,Y);
 c.beginPath();c.moveTo(-150,150);c.bezierCurveTo(-190,60,-250,20,-240,-90);c.bezierCurveTo(-225,-240,-110,-282,0,-282);c.bezierCurveTo(110,-282,225,-240,240,-90);c.bezierCurveTo(250,20,190,60,150,150);c.closePath();c.fillStyle=CO;c.fill();c.lineWidth=14;c.strokeStyle=INK;c.lineJoin='round';c.stroke();
 c.save();c.clip();el(c,-110,-190,90,60,'rgba(255,170,130,.75)',-.6);el(c,0,170,260,90,'rgba(190,40,30,.35)');[[150,-170,20],[178,-120,13],[120,-216,12],[-190,-60,12]].forEach(([x,y,r])=>circ(c,x,y,r,CD));c.restore();
 // top hat
 c.save();c.translate(26,-272);c.rotate(.14+cyc(t,8,.6)*.03+Math.sin(t*38)*.05*panic);rr(c,-92,-14,184,30,14,INK);poly(c,[[-60,-8],[60,-8],[70,-104],[-70,-104]],INK);el(c,0,-104,70,13,'#33407F');c.fillStyle=YE;c.fillRect(-61,-36,122,22);c.restore();
 // face
 el(c,-150,30,34,20,'rgba(255,160,140,.95)');el(c,150,30,34,20,'rgba(255,160,140,.95)');
 for(const k of[-1,1]){circ(c,k*80,-50,72,INK);circ(c,k*80,-50,63,'#fff');const r=lerp(30,17,panic);circ(c,k*80+look[0]*30,-50+look[1]*30,r,INK);circ(c,k*80+look[0]*30-r*.35,-50+look[1]*30-r*.4,r*.35,'#fff');ln(c,[[k*40,-134+lerp(0,-20,panic)*1],[k*120,-128+lerp(-16,22,panic)]],14,INK)}
 if(calm<.5){const o=panic;c.beginPath();if(o>.35){c.ellipse(0,64,44,18+o*26,0,0,TAU);c.fillStyle=INK;c.fill();el(c,0,64+o*22,26,10*o+2,'#FF8FA0')}else{c.moveTo(-46,64);for(let i=0;i<=8;i++)c.lineTo(-46+i*11.5,64+(i%2?-9:9));c.lineWidth=11;c.strokeStyle=INK;c.stroke()}}
 else{c.beginPath();c.moveTo(-62,46);c.quadraticCurveTo(0,130,62,46);c.closePath();c.fillStyle=INK;c.fill();el(c,0,80,26,10,'#FF8FA0')}
 // sunglasses slide down
 if(calm>0){c.save();c.translate(0,lerp(-420,0,back(calm)));c.globalAlpha=clamp(calm*4);for(const k of[-1,1]){c.beginPath();c.roundRect(k*82-78,-100,156,102,[18,18,52,52]);c.fillStyle=INK;c.fill();poly(c,[[k*82-40,-90],[k*82-10,-90],[k*82-44,-12],[k*82-60,-30]],'rgba(255,255,255,.35)')}rr(c,-30,-92,60,18,8,INK);c.restore()}
 // sweat
 if(calm<=0)for(let i=0;i<6;i++){const p=(t*1.5+i/6)%1,k=i%2?1:-1,x=k*(215+p*105),y=-170-Math.sin(p*Math.PI)*70+p*110+i*14;c.save();c.translate(x,y);c.rotate(-k*.7);c.globalAlpha=(1-p)*(t<.3?t/.3:1);c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(20,4,0,16);c.quadraticCurveTo(-20,4,0,-26);c.fillStyle='#4DB7E8';c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.restore()}
 c.restore()}
const head=(c,s,y,z,f,p)=>{if(p<=0)return;c.save();c.translate(540,y-z*.35);c.scale(p,p);c.translate(0,z*.35);c.font=`400 ${z}px ${AF}`;c.textAlign='center';c.lineJoin='round';c.letterSpacing='0px';c.strokeStyle=INK;c.lineWidth=z*.2;c.strokeText(s,0,0);c.strokeText(s,0,z*.07);txt(c,s,0,0,`400 ${z}px ${AF}`,f,'center');c.restore()};
window.FILM={T,fonts:[`400 60px ${AF}`,'800 60px Outfit','700 60px Outfit','500 60px Outfit'],draw(c,t){
 const R=inout(prog(t,BACK,.6)),D=inout(prog(t,DROP+.25,.6))*(1-R),danger=clamp((t-1.2)/4)*(t<DROP?1:0),calm=t<9?prog(t,7.35,.4):1-prog(t,BACK-.02,.25);
 const panic=t<DROP?.25+danger*.75:t<7?1-prog(t,6.3,.5):R*.25;
 bg(c,t);
 const hp=i=>HAND[i].map((v,j)=>lerp(v,REST[i][j],D)+(j?cyc(t,8,i)*8:cyc(t,5,i*2)*9*(1-D)));
 // back tentacles on the floor
 const w=k=>cyc(t,4,k)*14,wb=i=>cyc(t,11+i,i*2+1)*.13;
 arm(c,[[450,1450],[330,1560],[250,1640+w(1)],[330,1650]],50,17,1,0);arm(c,[[630,1450],[750,1560],[830,1640+w(2)],[750,1650]],50,17,-1,0);
 // plates on poles
 const pl=P.map((o,i)=>{const h=hp(i),amp=.27*danger*danger+(t>o.at-.6&&t<o.at+.5?.12:0),a=t<DROP?wb(i)+Math.sin(t*(9+i)+i*2)*amp:0,sx=o.x+Math.sin(t*(4.5+i*.4)+i)*26*danger*Math.min(1,t);return{h,a,x:sx,y:o.y+Math.abs(a)*30}});
 P.forEach((o,i)=>{const q=pl[i],f=prog(t,DROP+.05,.7);if(t<DROP+.75){const dy=f*f*1500,ro=f*(i<2?-1:1)*.8;c.save();c.translate(q.h[0],q.h[1]+dy);c.rotate(ro);c.translate(-q.h[0],-q.h[1]);ln(c,[[q.x,q.y+8],[q.h[0],q.h[1]+30]],20,INK);ln(c,[[q.x,q.y+8],[q.h[0],q.h[1]+30]],9,CR);const u=.17;tag(c,lerp(q.x,q.h[0],u),q.y+44,o,back(prog(t,o.at,.3)),q.a*.5,1+.16*Math.sin(prog(t,o.at-.1,.45)*Math.PI));c.restore()}
  if(R>0){const y0=(1-R)*900;ln(c,[[o.x,o.y+8+y0],[q.h[0],q.h[1]+30+y0]],20,INK);ln(c,[[o.x,o.y+8+y0],[q.h[0],q.h[1]+30+y0]],9,CR);tag(c,lerp(o.x,q.h[0],.17),o.y+44+y0+Math.abs(wb(i))*30,o,0,wb(i)*.5,1)}});
 const root=[[400,1420],[430,1400],[650,1400],[680,1420]];
 const work=L=>L.forEach(i=>{const h=hp(i),k=i<2?-1:1,o=i%3===0;arm(c,o?[root[i],[540+k*300,1520],[h[0]+k*90,h[1]+190],[h[0],h[1]+18]]:[root[i],[540+k*330,1420],[h[0]+k*(D*40+60),h[1]+200],[h[0],h[1]+18]],44,21,-k,1)});
 work([1,2]);
 octo(c,t,calm,t<DROP?(()=>{const i=t<1.3?-1:t<2.6?0:t<3.9?1:t<4.85?2:3;return i<0?[cyc(t,9)*.8,-.6]:[[-.85,-.35,.35,.85][i],-.8]})():[-.8*(1-R),-.5],panic);
 // front tentacles; the four that work the poles
 
 arm(c,[[470,1470],[420,1590],[330+w(3),1560],[290,1610]],46,15,1,1);arm(c,[[610,1470],[660,1590],[750+w(4),1560],[790,1610]],46,15,-1,1);
 work([0,3]);
 fish(c,t,t>7.4&&t<BACK+.3);
 // drink in the right hand
 const dk=back(prog(t,7.45,.35))*(1-prog(t,BACK,.2));if(dk>0){const h=hp(3);c.save();c.translate(h[0]+6,h[1]-6);c.rotate(.08+cyc(t,6)*.05);c.scale(dk,dk);ln(c,[[14,-60],[48,-150]],12,CO);poly(c,[[-56,-108],[56,-108],[38,20],[-38,20]],INK);poly(c,[[-46,-98],[46,-98],[31,11],[-31,11]],'#FFF6E0');poly(c,[[-42,-70],[42,-70],[31,11],[-31,11]],'#FF9A3D');circ(c,-44,-108,30,INK);circ(c,-44,-108,23,YE);circ(c,-44,-108,14,'#FFF1B8');c.restore()}
 // flying plates -> stack in the left hand
 const sh=hp(0);P.forEach((o,i)=>{const q=pl[i],ph=t/T*TAU*(14+i),st=[sh[0]-10,sh[1]-26-i*30];
  if(t<DROP)return plate(c,q.x,q.y,q.a,ph,o);
  if(t<o.land){const p=prog(t,DROP,o.land-DROP),e=lerp(p,inout(p),.5),y=lerp(q.y,st[1],e)-Math.sin(p*Math.PI)*(170+i*40);return plate(c,lerp(q.x,st[0],e),y,Math.sin(p*Math.PI)*(i<2?-1:1)*2.4*(1-p*.3),ph,o,30)}
  const b=i=>P.reduce((s,z)=>s+(t>z.land&&t<z.land+.25?Math.sin((t-z.land)/.25*Math.PI)*10:0),0);
  if(R<=0)return plate(c,st[0]+cyc(t,7,i)*2,st[1]+b(),cyc(t,7,i)*.02,ph,o);
  plate(c,lerp(st[0],o.x,R),lerp(st[1],o.y+Math.abs(wb(i))*30,R)-Math.sin(R*Math.PI)*130,Math.sin(R*Math.PI)*.8*(i<2?-1:1)+wb(i)*R,ph,o)});
 // confetti
 if(t>7.85&&t<BACK+.4)for(let i=0;i<80;i++){const u=t-7.85,k=i%2?1:-1,x=540-k*560+k*(120+rnd(i)*760)*out(clamp(u*1.4)),y=1150-(500+rnd(i+50)*700)*out(clamp(u*1.6))+240*u*u*(.7+rnd(i+3));if(y<1950){c.save();c.translate(x+Math.sin(u*4+i)*20,y);c.rotate(i+u*(4+rnd(i)*4));c.scale(1,Math.cos(u*8+i));c.fillStyle=[CO,CR,'#2F6BE0',TE,'#E8447F'][i%5];c.fillRect(-14,-9,28,18);c.restore()}}
 // the weekend board, held by the two inner arms
 const B=back(prog(t,7.78,.36))*(1-prog(t,BACK-.08,.22));if(B>0){c.save();c.translate(540,950+cyc(t,8)*6);c.rotate(-.025+cyc(t,5)*.012);c.scale(B,B);rr(c,-296,-88,600,196,22,'rgba(27,35,80,.35)');rr(c,-304,-100,608,196,22,INK);rr(c,-292,-88,584,172,14,TE);txt(c,'JUNE 4 TO 6',0,0,`400 80px ${AF}`,CR,'center');txt(c,'everyone’s free',0,58,'800 46px Outfit',YE,'center');c.restore();
  for(const i of[1,2]){const h=hp(i);circ(c,h[0],h[1]+18-6,28,INK);circ(c,h[0],h[1]+12,21,CO)}}
 // words
 mark(c,64,150,60,INK,HANDLE);
 const hv=t<DROP+.1?1-prog(t,DROP,.1):back(prog(t,BACK+.22,.4)),bp=a=>1+.06*Math.sin(prog(t,a,.32)*Math.PI);
 head(c,'POV: you plan',368,112,CR,hv*bp(.12));head(c,'every group trip',508,108,YE,hv*bp(.6));
 // luar banner
 const N=t<9?out(prog(t,DROP+.08,.34)):1-inout(prog(t,BACK,.28));if(N>0){const X=70,BW=940,Y=236,BH=560*N;ln(c,[[400,40],[400,Y]],8,INK);ln(c,[[680,40],[680,Y]],8,INK);
  c.save();c.beginPath();c.rect(0,Y-20,W,BH+24);c.clip();rr(c,X,Y,BW,560,10,INK);c.fillStyle=CR;c.fillRect(X+10,Y,BW-20,552);c.strokeStyle=CO;c.lineWidth=6;c.strokeRect(X+30,Y+34,BW-60,500);
  const Z=prog(t,8.68,.18),A=1-Z;
  c.globalAlpha=A;if(A>0){tile(c,328,296,118);txt(c,'luar',472,393,'500 122px Outfit',INK);txt(c,'Everyone marks their days',540,500,'800 60px Outfit',INK,'center');
   P.forEach((o,i)=>{const x=i%2?556:112,y=536+(i>1?112:0),on=back(prog(t,o.land,.28));rr(c,x,y,412,94,18,on>0?o.k:'#E9DFC6');txt(c,o.n,x+30,y+63,`400 46px ${AF}`,on>0?'#fff':'#A99F88');if(on>0){c.save();c.translate(x+356,y+47);c.scale(on,on);circ(c,0,0,33,'#fff');ln(c,[[-14,1],[-4,12],[15,-11]],10,o.k);c.restore()}})}
  c.globalAlpha=Z;if(Z>0){txt(c,'Who’s the octopus',540,366,`400 80px ${AF}`,CO,'center');txt(c,'in your group?',540,462,`400 80px ${AF}`,CO,'center');const f=back(prog(t,9.0,.3));if(f>0){c.save();c.translate(540,560);c.scale(f,f);follow(c,0,-52,104,INK,CR);c.restore()}tile(c,196,652,62);txt(c,'Launching early 2027 · luarapp.app',276,700,'700 38px Outfit',INK)}
  c.globalAlpha=1;c.restore();rr(c,50,Y-22,980,34,17,INK);rr(c,58,Y-16,964,14,7,YE);rr(c,50,Y+BH-8,980,30,15,INK);rr(c,58,Y+BH-3,964,11,6,YE);circ(c,46,Y+BH+7,22,INK);circ(c,1034,Y+BH+7,22,INK)}
}};
