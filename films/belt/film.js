// 4 suitcases from 4 cities on one baggage belt. The arrivals doors carry the headline, slide open on Istanbul, then close again: a seamless loop.
// One belt lap = T, so the last frame flows into the first.
const T=10,OPEN=4.1,CLOSE=9.45;
const CASES=[{n:'MANCHESTER',f:'#FFC629',s:'#E09A00',k:'#2A2320',w:330,h:380,d:'bee'},{n:'DUBLIN',f:'#1FA36B',s:'#127449',k:'#FFF6E3',w:300,h:330,d:'trunk'},{n:'BERLIN',f:'#FF7FA8',s:'#D44E7C',k:'#3A1226',w:290,h:410,d:'ribs'},{duck:1},{n:'MADRID',f:'#E8452F',s:'#B32A18',k:'#FFF6E3',w:320,h:340,d:'dots'}];
function wheel(c,x,y){circ(c,x,y,17,'#241C2B');circ(c,x,y,7,'#8E8699')}
function suitcase(c,q){const{w,h}=q,x=-w/2,y=-h-24;
 wheel(c,x+44,-15);wheel(c,x+w-44,-15);wheel(c,x+w+16,-22);
 c.lineWidth=15;c.strokeStyle='#4A4356';c.beginPath();c.roundRect(-62,y-74,124,110,20);c.stroke();rr(c,-74,y-86,148,30,15,'#241C2B');
 rr(c,x+16,y-8,w+18,h,40,q.s);rr(c,x,y,w,h,40,q.f);
 c.save();rr(c,x,y,w,h,40);c.clip();
 if(q.d=='bee'){c.fillStyle='rgba(42,35,32,.92)';c.fillRect(x,y+44,w,34);c.fillRect(x,y+100,w,34);
  c.save();c.translate(70,y+h-62);c.rotate(-.2);c.fillStyle='rgba(255,255,255,.85)';for(const a of[-.6,.35]){c.beginPath();c.ellipse(a*24,-32,15,25,a,0,TAU);c.fill()}c.fillStyle='#FFE27A';c.beginPath();c.ellipse(0,0,42,27,0,0,TAU);c.fill();c.fillStyle='#2A2320';c.fillRect(-16,-26,11,52);c.fillRect(8,-26,11,52);circ(c,34,-5,5,'#2A2320');c.restore()}
 if(q.d=='trunk'){c.fillStyle='#8A5A2B';c.fillRect(x+48,y,34,h);c.fillRect(x+w-82,y,34,h);for(const u of[x+65,x+w-65]){rr(c,u-25,y+40,50,42,8,'#F2C14E');rr(c,u-12,y+51,24,20,5,'#8A5A2B')}
  for(const a of[0,1,2]){const g=a*TAU/3-Math.PI/2;circ(c,Math.cos(g)*20,y+h-62+Math.sin(g)*20,18,'#BDF2CF')}}
 if(q.d=='ribs'){for(let i=0;i<5;i++)rr(c,x+30+i*50,y+26,22,h-52,11,i%2?'rgba(255,255,255,.34)':'rgba(160,30,80,.25)');circ(c,-70,y+66,38,'#8BE0FF');c.lineWidth=6;c.strokeStyle='#3A1226';c.beginPath();c.moveTo(-94,y+66);c.lineTo(-46,y+66);c.moveTo(-70,y+42);c.lineTo(-70,y+90);c.stroke()}
 if(q.d=='dots'){for(let r=0;r<6;r++)for(let i=0;i<7;i++)circ(c,x+(r%2?24:0)+i*54,y+20+r*62,12,'rgba(255,246,227,.8)');circ(c,84,y+h-56,38,'#FFC629');c.strokeStyle='#FFC629';c.lineWidth=8;for(let i=0;i<10;i++){const a=i*TAU/10;c.beginPath();c.moveTo(84+Math.cos(a)*44,y+h-56+Math.sin(a)*44);c.lineTo(84+Math.cos(a)*58,y+h-56+Math.sin(a)*58);c.stroke()}}
 c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.moveTo(x,y);c.lineTo(x+80,y);c.lineTo(x+20,y+h);c.lineTo(x,y+h);c.fill();c.restore();
 c.save();c.translate(0,y+h*.52);c.rotate(-.05);rr(c,-w/2+14,-46,w-28,92,14,'#FFFDF6');c.font='700 66px Oswald';c.letterSpacing='1px';const m=c.measureText(q.n).width,z=Math.min(1,(w-60)/m);c.save();c.scale(z,z);txt(c,q.n,0,24,'700 66px Oswald','#241C2B','center','1px');c.restore();c.restore()}
function duck(c){c.fillStyle='#FFD23F';c.beginPath();c.ellipse(0,-66,104,66,0,0,TAU);c.fill();poly(c,[[70,-96],[138,-128],[96,-56]],'#FFD23F');circ(c,-44,-150,58,'#FFD23F');c.fillStyle='#FF8A2A';c.beginPath();c.ellipse(-108,-140,34,15,.1,0,TAU);c.fill();circ(c,-62,-166,9,'#241C2B');circ(c,-59,-169,3,'#fff');c.fillStyle='#F0B51F';c.beginPath();c.ellipse(24,-72,52,30,-.2,0,TAU);c.fill();
 c.save();c.translate(20,-14);c.rotate(.07);rr(c,-86,-34,172,56,10,'#FFFDF6');txt(c,'not ours?',0,8,'700 38px Oswald','#241C2B','center');c.restore()}
function mosque(c,x,y,s,f){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=f;c.fillRect(-190,-90,380,90);c.beginPath();c.arc(0,-120,104,Math.PI,0);c.fill();c.fillRect(-104,-122,208,40);for(const k of[-1,1]){c.beginPath();c.arc(k*122,-84,56,Math.PI,0);c.fill();c.beginPath();c.arc(k*66,-104,44,Math.PI,0);c.fill();for(const m of[214,262]){c.fillRect(k*m-9,-300+(m>230?46:0),18,300-(m>230?46:0));rr(c,k*m-16,-208,32,14,4,f);poly(c,[[k*m-12,-298+(m>230?46:0)],[k*m+12,-298+(m>230?46:0)],[k*m,-366+(m>230?46:0)]],f)}}c.fillRect(-3,-262,6,44);c.restore()}
function city(c,t){let g=c.createLinearGradient(0,150,0,1120);g.addColorStop(0,'#FFB38A');g.addColorStop(.45,'#FFD9A0');g.addColorStop(.8,'#FFEFC9');c.fillStyle=g;c.fillRect(0,0,W,1160);
 circ(c,770,760,190,'rgba(255,255,255,.35)');circ(c,770,760,140,'#FFF7DF');
 c.fillStyle='rgba(255,255,255,.55)';for(const[x,y,r]of[[150,640,1],[900,560,.8]]){const X=x+Math.sin(t/T*TAU)*24;for(const[a,b,q]of[[0,0,46],[50,-18,54],[108,0,42]]){c.beginPath();c.arc(X+a*r,y+b*r,q*r,0,TAU);c.fill()}}
 c.fillStyle='#E9A08F';for(let i=0;i<16;i++)c.fillRect(i*72-10,862-rnd(i)*66,70,200);
 mosque(c,330,930,1,'#B4576B');mosque(c,800,936,.62,'#C9707A');
 c.fillStyle='#8E3F5C';c.fillRect(588,760,74,180);poly(c,[[578,762],[672,762],[625,660]],'#6E2D4A');for(let i=0;i<3;i++)rr(c,600+i*20,784,10,24,5,'#FFD9A0');
 for(let i=0;i<18;i++){const h=40+rnd(i+30)*60;c.fillStyle=i%2?'#8E3F5C':'#7A3452';c.fillRect(i*62-14,945-h,60,h+40);c.fillStyle='#FFD98A';for(let j=0;j<2;j++)c.fillRect(i*62+4+j*22,962-h,9,14)}
 c.fillStyle='#2F8FA8';c.fillRect(0,945,W,260);c.fillStyle='rgba(255,244,214,.65)';for(let i=0;i<22;i++){const w=30+rnd(i+60)*90;rr(c,rnd(i+80)*1040+Math.sin(t/T*TAU*2+i)*14-w/2,962+rnd(i+99)*130,w,7,4);c.fill()}
 c.save();c.translate(lerp(960,640,clamp((t-OPEN)/(CLOSE-OPEN))),1016+Math.sin(t*2.5)*4);poly(c,[[-130,0],[140,0],[104,44],[-104,44]],'#FFFDF6');c.fillStyle='#E8452F';c.fillRect(-116,8,236,9);rr(c,-84,-40,168,42,8,'#FFFDF6');c.fillStyle='#2F6F88';for(let i=0;i<6;i++)c.fillRect(-72+i*26,-28,16,16);rr(c,16,-82,34,44,4,'#E8452F');c.restore();
 c.strokeStyle='#6E2D4A';c.lineWidth=6;c.lineCap='round';for(let i=0;i<4;i++){const x=180+i*96+(t-OPEN)*32,y=700-i%2*46+i*8,f=10+Math.sin(t*9+i)*8;c.beginPath();c.moveTo(x-22,y-f);c.quadraticCurveTo(x-8,y-f,x,y);c.quadraticCurveTo(x+8,y-f,x+22,y-f);c.stroke()}}
function door(c){c.fillStyle='#0E5C63';c.fillRect(0,0,W,1180);c.fillStyle='#12717A';for(let i=0;i<9;i++)c.fillRect(i*120+8,0,104,1180);
 c.fillStyle='rgba(255,255,255,.07)';poly(c,[[120,0],[420,0],[0,1180],[-300,1180]],'rgba(255,255,255,.06)');poly(c,[[820,0],[960,0],[540,1180],[400,1180]],'rgba(255,255,255,.06)');
 c.fillStyle='#08393E';c.fillRect(537,0,6,1180);
 const f='900 150px Outfit';txt(c,'4 friends.',84,400,f,'#FFF6E3','left','-5px');txt(c,'4 airports.',84,560,f,'#FFF6E3','left','-5px');txt(c,'1 baggage belt.',84,712,'900 128px Outfit','#FFC629','left','-5px');}
window.FILM={T,fonts:['900 60px Outfit','800 60px Outfit','700 60px Outfit','500 60px Outfit','700 60px Oswald'],draw(c,t){
 const o=inout(prog(t,OPEN,.55))*(1-inout(prog(t,CLOSE,.5)));
 city(c,t);
 if(o>0){const p=prog(t,OPEN+.15,.5)*(1-prog(t,6.35,.2));if(p>0){c.globalAlpha=clamp(p*2);const z=lerp(.7,1,back(p));c.save();c.translate(540,440);c.scale(z,z);txt(c,'ISTANBUL',0,20,'900 196px Outfit','#7A1F3D','center','-6px');txt(c,'your 2027 group trip',0,112,'800 76px Outfit','#7A1F3D','center','-2px');c.restore();c.globalAlpha=1}
  const q=prog(t,6.5,.45);if(q>0){c.save();c.translate(0,(1-back(q))*60);c.globalAlpha=clamp(q*2);tile(c,330,236,130);txt(c,'luar',492,338,'500 134px Outfit','#4A1530');txt(c,'finds the weekend',540,452,'800 88px Outfit','#4A1530','center','-3px');txt(c,'you’re all free',540,548,'800 88px Outfit','#4A1530','center','-3px');const r=back(prog(t,7.5,.4));if(r>0){c.save();c.translate(540,640);c.scale(r,r);follow(c,0,-52,112,'#E8452F','#FFFDF6');c.restore();if(r>.9){rr(c,300,720,480,68,34,'rgba(255,246,227,.92)');txt(c,'Launching early 2027',540,769,'700 44px Outfit','#4A1530','center')}}c.restore();c.globalAlpha=1}}
 for(const k of[0,1]){c.save();c.translate((k?1:-1)*o*546,0);c.beginPath();c.rect(k?540:0,0,540,1180);c.clip();door(c);c.restore()}
 if(o<.5){c.globalAlpha=1-o*2;mark(c,84,150,64,'#FFF6E3',HANDLE);c.globalAlpha=1}
 // floor
 c.fillStyle='#F6DCC4';c.fillRect(0,1090,W,830);c.fillStyle='#E9C3A6';c.fillRect(0,1090,W,14);
 if(o>0){c.globalAlpha=o*.6;poly(c,[[100,1104],[980,1104],[1080,1500],[0,1500]],'#FFF3CF');c.globalAlpha=1}
 for(let i=0;i<90;i++){const y=1120+rnd(i+200)*780;c.fillStyle=['#D98E73','#7FB3AE','#FFF6E3','#C9A27F'][i%4];c.save();c.translate(rnd(i+300)*W,y);c.rotate(rnd(i)*3);c.fillRect(-9,-5,18+rnd(i+5)*10,9);c.restore()}
 // carousel
 const cx=540,cy=1330,rx=400,ry=150;const E=(a,b,x,y,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=f;c.fill()};
 E(rx+176,ry+112,cx,cy+74,'rgba(110,60,40,.25)');E(rx+158,ry+100,cx,cy+44,'#8C93A3');E(rx+158,ry+100,cx,cy+22,'#C9CED9');E(rx+136,ry+82,cx,cy+10,'#2B2633');
 const rot=t/T*TAU;c.strokeStyle='#4B4456';c.lineWidth=5;for(let i=0;i<40;i++){const a=i*TAU/40+rot,b=a+.09;c.beginPath();c.moveTo(cx+Math.sin(a)*(rx-96),cy+10+Math.cos(a)*(ry-62));c.lineTo(cx+Math.sin(b)*(rx+134),cy+10+Math.cos(b)*(ry+80));c.stroke()}
 E(rx-96,ry-62,cx,cy+8,'#C9CED9');E(rx-112,ry-74,cx,cy-4,'#E7EAF0');
 const its=CASES.map((q,i)=>{const a=-i*TAU/5+rot;return{q,i,x:cx+Math.sin(a)*(rx+16),y:cy+8+Math.cos(a)*(ry+10),d:(Math.cos(a)+1)/2,a}}).sort((A,B)=>A.y-B.y);
 for(const{q,i,x,y,d,a}of its){const s=lerp(.66,1.12,d);let hop=0;const cue=[1.36,1.6,1.84,2.3,2.08][i];for(const[at,h]of[[cue,46],[OPEN+.35+i*.07,130],[8.32+i*.05,60]]){const p=(t-at)/.42;if(p>0&&p<1)hop=Math.sin(p*Math.PI)*h}
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+4,150*s*(1-hop/400),30*s,0,0,TAU);c.fill();c.save();c.translate(x,y-hop*s);c.scale(s,s);c.rotate(Math.sin(rot*3+i*2)*.02+(hop?Math.sin(t*22)*.03:0));q.duck?duck(c):suitcase(c,q);c.restore()}
 // confetti when the doors open
 if(t>OPEN+.3&&t<8.4)for(let i=0;i<70;i++){const u=t-OPEN-.3-rnd(i)*.25;if(u<0)continue;const x=540+(rnd(i+11)-.5)*1300*Math.min(1,u*1.3),y=1050-rnd(i+22)*900*Math.min(1,u*2.2)+u*u*150;if(y>1920)continue;c.save();c.translate(x,y);c.rotate(u*6+i);c.fillStyle=['#FFC629','#E8452F','#1FA36B','#FF7FA8','#FFFDF6'][i%5];c.fillRect(-12,-6*Math.abs(Math.cos(u*8+i)),24,12*Math.abs(Math.cos(u*8+i))+2);c.restore()}
}};
