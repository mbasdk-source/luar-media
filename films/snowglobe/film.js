// Two souvenir snow globes on a shelf, New York and London. They clink, everything goes white, and one big globe is left: Reykjavik. Then two empty "?" globes ask for the viewer's cities and turn back into New York and London (loop).
const SH=1210,T=9.6,HIT=3.28,Q=6.3,RST=8.85;
const F1='"Lilita One"',CR='#FFF4DF',INK='#3A1420';
const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const sky=(c,...k)=>{const g=c.createLinearGradient(0,-100,0,70);k.forEach((x,i)=>g.addColorStop(i/(k.length-1),x));R(c,-110,-110,220,220,'#fff');c.fillStyle=g;c.fillRect(-110,-110,220,220)};
const lit=(c,x,y,w,h,k,s,dx=7,dy=8)=>{for(let j=0;j<(h-6)/dy;j++)for(let i=0;i<(w-5)/dx-.4;i++)if(rnd(s+i*7+j*31)>.35)R(c,x+3.5+i*dx,y+5+j*dy,3.4,4.4,k)};
const ground=(c,y=46,k='#F6FBFF',k2='#D5E5F2')=>{c.beginPath();c.moveTo(-110,y+4);c.bezierCurveTo(-60,y-8,-20,y+8,20,y-1);c.bezierCurveTo(60,y-9,90,y+3,110,y-2);c.lineTo(110,110);c.lineTo(-110,110);c.closePath();c.fillStyle=k;c.fill();c.beginPath();c.moveTo(-110,y+30);c.bezierCurveTo(-40,y+16,20,y+34,110,y+20);c.lineTo(110,110);c.lineTo(-110,110);c.closePath();c.fillStyle=k2;c.fill()};
const S={
ny(c,t){sky(c,'#122A5C','#2F5FA8','#F2A08A');circ(c,52,-58,11,'#FFF2C9');
 [[-88,-8,24],[-66,-34,22],[-46,-16,20],[22,-30,22],[44,-10,20],[62,-40,22],[82,-14,20]].forEach(([x,y,w],i)=>{R(c,x,y,w,90,i%2?'#1D3566':'#274680');lit(c,x,y,w,70,'#FFD978',i*40);R(c,x,y-1.5,w,3,'#EAF4FF')});
 R(c,-22,-34,40,100,'#33548F');R(c,-15,-54,26,22,'#33548F');R(c,-9,-66,14,14,'#33548F');ln(c,[[-2,-66],[-2,-90]],2.6,'#C9D8EE');lit(c,-22,-34,40,84,'#FFE39A',400);lit(c,-15,-54,26,18,'#FFE39A',500);R(c,-16,-56,28,3,'#EAF4FF');R(c,-23,-36,42,3,'#EAF4FF');
 ground(c);
 // Liberty
 c.save();c.translate(52,48);R(c,-13,-14,26,18,'#B9A88C');R(c,-10,-20,20,8,'#CDBE9F');poly(c,[[-8,-20],[8,-20],[5,-50],[-5,-50]],'#5FB79E');poly(c,[[1,-20],[8,-20],[5,-50],[2,-50]],'#489A84');circ(c,0,-55,5,'#6CC5AB');for(let i=-3;i<4;i++)ln(c,[[i*1.1,-58],[i*3,-66+Math.abs(i)*1.6]],1.5,'#6CC5AB');ln(c,[[5,-47],[12,-68]],3.6,'#5FB79E');poly(c,[[9,-68],[15,-68],[14,-72],[10,-72]],'#C98A2B');circ(c,12,-75,3.6,'#FFC02E');R(c,-10,-42,6,9,'#489A84');c.restore();
 // taxi
 c.save();c.translate(-34,62);rr(c,-26,-12,52,15,5,'#FFC21C');poly(c,[[-15,-12],[-9,-23],[10,-23],[17,-12]],'#FFC21C');poly(c,[[-11,-12],[-7,-20],[0,-20],[0,-12]],'#BFE4F7');poly(c,[[2,-12],[2,-20],[8,-20],[13,-12]],'#BFE4F7');for(let i=0;i<8;i++)R(c,-22+i*5.6,-7+(i%2)*2.6,3,2.6,'#2A1B1F');R(c,-5,-27,11,4,'#FFF4DF');circ(c,-15,4,6,'#2A1B1F');circ(c,15,4,6,'#2A1B1F');circ(c,-15,4,2.4,'#ddd');circ(c,15,4,2.4,'#ddd');R(c,-9,-25.5,20,2.4,'#fff');c.restore()},
ldn(c,t){sky(c,'#3B2A6B','#A5558F','#FFB27A');
 // the Eye
 c.strokeStyle='#F3D9E8';c.lineWidth=2.6;c.beginPath();c.arc(48,-6,40,0,TAU);c.stroke();c.lineWidth=.9;for(let i=0;i<12;i++){const a=i/12*TAU+t/T*TAU/12;c.beginPath();c.moveTo(48,-6);c.lineTo(48+Math.cos(a)*40,-6+Math.sin(a)*40);c.stroke();el(c,48+Math.cos(a)*43,-6+Math.sin(a)*43,4,3,'#FFF1D0')}ln(c,[[48,-6],[34,52]],3,'#D9B7CC');ln(c,[[48,-6],[62,52]],3,'#D9B7CC');
 [[-100,18,34],[-70,6,30],[2,22,30],[72,24,34]].forEach(([x,y,w],i)=>{R(c,x,y,w,60,'#5A3B78');lit(c,x,y,w,34,'#FFD27A',i*60);R(c,x,y-2,w,3,'#F4ECFF')});
 // Big Ben
 R(c,-32,-46,25,100,'#D9A45B');R(c,-32,-46,6,100,'#BD8540');for(let i=0;i<5;i++)R(c,-24+i*3.4,-18,1.4,60,'#A87231');R(c,-35,-50,31,30,'#E7B96E');circ(c,-19.5,-35,11.5,'#7A4A1E');circ(c,-19.5,-35,9.6,'#FFF9E6');ln(c,[[-19.5,-35],[-19.5,-42]],1.5,INK);ln(c,[[-19.5,-35],[-14.5,-32]],1.5,INK);R(c,-36,-53,33,4,'#FFFFFF');poly(c,[[-34,-53],[-5,-53],[-13,-70],[-26,-70]],'#3E6A63');R(c,-25,-77,11,8,'#E7B96E');poly(c,[[-27,-77],[-12,-77],[-19.5,-96]],'#3E6A63');
 ground(c);
 // bus
 c.save();c.translate(30,56);rr(c,-31,-36,62,38,5,'#D9262E');R(c,-31,-18,62,3,'#FFE9C9');for(let i=0;i<5;i++){rr(c,-27+i*11.2,-32,9,10,2,'#CBEBFA');if(i<4)rr(c,-27+i*11.2,-13,9,9,2,'#CBEBFA')}rr(c,18,-13,9,15,2,'#8E1620');circ(c,-17,4,6.4,'#22151C');circ(c,17,4,6.4,'#22151C');circ(c,-17,4,2.6,'#ddd');circ(c,17,4,2.6,'#ddd');R(c,-30,-38.5,60,3.6,'#fff');c.restore();
 // phone box
 c.save();c.translate(-60,60);R(c,-10,-36,20,38,'#C81F28');R(c,-12,-40,24,6,'#E03A40');R(c,-12,-43,24,4,'#fff');for(let j=0;j<4;j++)for(let i=0;i<2;i++)R(c,-7+i*7.6,-31+j*7.4,6.2,6,'#FFE7B0');c.restore()},
rey(c,t){sky(c,'#081338','#14346E','#3C6FA5');for(let i=0;i<34;i++)circ(c,rnd(i+60)*200-100,rnd(i+90)*110-100,.5+rnd(i)*.7,'rgba(255,255,255,.85)');
 for(let k=0;k<3;k++){const w=q=>-50+k*15+Math.sin(q/26+k*1.4+t/T*TAU*2)*11+Math.sin(q/11+t/T*TAU*3)*3;for(let x=-104;x<104;x+=2){const y=w(x),h=30+12*Math.sin(x/17+k*2+t/T*TAU*2),g=c.createLinearGradient(0,y-h,0,y+7);const col=['64,255,170','90,240,215','190,120,255'][k];g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(.8,`rgba(${col},.55)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x,y-h,2.1,h+7)}}
 poly(c,[[-110,30],[-84,2],[-66,14],[-40,-8],[-14,20],[20,10],[52,-6],[78,12],[110,-2],[110,50],[-110,50]],'#BFD4EA');poly(c,[[-84,2],[-94,14],[-82,10],[-76,14],[-66,14]],'#fff');poly(c,[[-40,-8],[-54,3],[-42,0],[-34,6],[-26,8]],'#fff');poly(c,[[52,-6],[36,2],[50,1],[58,7],[66,3]],'#fff');
 // Hallgrimskirkja
 c.save();c.translate(4,34);for(let i=9;i>0;i--){const h=62*Math.pow(1-i/10.5,1.7)+12;R(c,-i*4.4-2,-h,4.6,h,i%2?'#C9C2B8':'#DDD7CD');R(c,i*4.4-2.6,-h,4.6,h,i%2?'#B4ADA3':'#CBC4BA')}R(c,-8,-74,16,74,'#E9E4DB');R(c,2,-74,6,74,'#CFC8BE');poly(c,[[-8,-74],[8,-74],[0,-93]],'#E9E4DB');poly(c,[[0,-74],[8,-74],[0,-93]],'#CFC8BE');ln(c,[[0,-93],[0,-100]],1.2,'#E9E4DB');ln(c,[[-2.4,-97.5],[2.4,-97.5]],1.2,'#E9E4DB');rr(c,-3.4,-60,6.8,18,[3.4,3.4,0,0],'#FFDB83');rr(c,-3,-11,6,11,[3,3,0,0],'#7A4A2B');c.restore();
 [['#E4543D',-92],['#F5C242',-70],['#2FA6C4',-48],['#EDEDED',30],['#58B27A',52],['#E98AAE',74]].forEach(([k,x],i)=>{R(c,x,20,19,24,k);poly(c,[[x-2.5,21],[x+9.5,8],[x+21.5,21]],'#2A3354');poly(c,[[x+1,17.6],[x+9.5,8],[x+18,17.6],[x+9.5,11.8]],'#fff');R(c,x+3,25,5,6,'#FFE58A');R(c,x+11,25,5,6,'#FFE58A')});
 ground(c,42);
 // hot pool with two puffins, a taxi cap and a bowler hat
 el(c,0,70,56,17,'#8797A8');for(let i=0;i<18;i++){const a=i/18*TAU;el(c,Math.cos(a)*54,70+Math.sin(a)*15.5,6.4,4.4,i%2?'#6D7C8E':'#99A8B8')}el(c,0,70,49,12.6,'#45C6D6');el(c,-6,68,34,6,'#83E3EA');
 [[-25,1],[25,-1]].forEach(([x,f],i)=>{c.save();c.translate(x,67+Math.sin(t/T*TAU*5+i*2)*1.2);c.scale(f*1.12,1.12);c.beginPath();c.rect(-20,-40,44,44);c.clip();el(c,0,-2,11,14,'#1E1D2B');el(c,3,1,7.6,11,'#fff');circ(c,1,-17,9.2,'#1E1D2B');el(c,3.6,-16.5,6.4,6.6,'#fff');circ(c,4.4,-18,1.6,'#1E1D2B');poly(c,[[8.4,-20.5],[18,-15.5],[8.4,-11.5]],'#FF8A2B');poly(c,[[8.4,-20.5],[11.6,-19],[11.4,-13],[8.4,-11.5]],'#FFD04A');
  if(!i){c.beginPath();c.arc(1,-23,8.8,Math.PI,0);c.fillStyle='#FFC21C';c.fill();rr(c,-8,-24.6,19.5,3.4,1.6,'#2A1B1F');for(let j=0;j<4;j++)R(c,-6+j*4,-27.6,2,2.4,'#2A1B1F')}else{c.beginPath();c.arc(1,-23.5,7.6,Math.PI,0);c.fillStyle='#2C2230';c.fill();rr(c,-10.5,-25,23,3.2,1.6,'#2C2230');R(c,-6.6,-27.4,15.2,2.4,'#D9262E')}c.restore();ln(c,[[x-13,71],[x+13,71]],1.6,'rgba(255,255,255,.8)')});
 for(let i=0;i<7;i++){const p=(rnd(i+5)+t/T*3)%1;el(c,-42+i*14+Math.sin(p*7+i)*4,62-p*34,5+p*6,4+p*4,`rgba(255,255,255,${.34*(1-p)*Math.min(1,p*5)})`)}},
q(c,t){sky(c,'#FF9E7A','#FFC79A','#FFE9C8');ground(c,44)}};
function snow(c,t,seed,ag,n=70){for(let i=0;i<n;i++){const k=1+Math.floor(rnd(seed+i)*3),p=(rnd(seed+i+200)+k*t/T)%1;let x=(rnd(seed+i+400)*2-1)*92+Math.sin(p*9+i)*6,y=-100+p*175;const a=t*7*(rnd(seed+i+600)>.5?1:1)+rnd(seed+i+700)*TAU,r=20+rnd(seed+i+800)*72;x=lerp(x,Math.cos(a)*r,ag);y=lerp(y,Math.sin(a)*r*.95,ag);circ(c,x,y,1+rnd(seed+i+900)*1.7,'rgba(255,255,255,.95)')}}
function globe(c,o,t){const{x,y,r,s,name,seed=1,ag=0,rot=0,white=0,s2,ch,plate='#FFD989'}=o;c.save();
 // y is the shelf line under the base
 c.translate(x,y);c.rotate(rot);c.scale(r/100,r/100);
 el(c,8,2,104,9,'rgba(40,8,20,.34)');
 // base
 const g=c.createLinearGradient(-90,0,90,0);['#5B2616','#A6512F','#C87446','#8C3F24','#4B1E12'].forEach((k,i)=>g.addColorStop(i/4,k));
 c.beginPath();c.moveTo(-68,-46);c.bezierCurveTo(-74,-24,-90,-18,-92,-2);c.lineTo(92,-2);c.bezierCurveTo(90,-18,74,-24,68,-46);c.closePath();c.fillStyle=g;c.fill();rr(c,-94,-8,188,10,4,g);R(c,-94,-8,188,2,'rgba(255,220,180,.35)');rr(c,-70,-52,140,9,4,'#E7B25A');R(c,-68,-51,136,2.4,'#FFE7AE');
 // glass
 const G=-132;c.save();c.beginPath();c.arc(0,G,98,0,TAU);c.clip();c.save();c.translate(0,G);S[s](c,t);if(s2)0;if(ch){c.save();c.translate(0,18+Math.sin(t*8+seed)*3);c.rotate(Math.sin(t*6+seed)*.07);txt(c,ch,0,8,`120px ${F1}`,'#fff','center');c.lineWidth=5;c.strokeStyle='#E2502F';c.lineJoin='round';c.strokeText(ch,0,8);txt(c,ch,0,8,`120px ${F1}`,'#fff','center');c.restore()}snow(c,t,seed*1000,ag);if(white>0){c.fillStyle=`rgba(255,255,255,${white})`;c.fillRect(-110,-110,220,220)}c.restore();
 let v=c.createRadialGradient(-10,G-12,58,0,G,100);v.addColorStop(0,'rgba(255,255,255,0)');v.addColorStop(.75,'rgba(200,230,255,.08)');v.addColorStop(.93,'rgba(215,238,255,.42)');v.addColorStop(1,'rgba(255,255,255,.75)');c.fillStyle=v;c.fillRect(-100,G-100,200,200);
 c.restore();
 c.save();c.translate(0,G);c.strokeStyle='rgba(255,255,255,.85)';c.lineCap='round';c.lineWidth=7;c.beginPath();c.arc(0,0,84,Math.PI*1.08,Math.PI*1.33);c.stroke();c.beginPath();c.arc(0,0,84,Math.PI*1.38,Math.PI*1.42);c.stroke();c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(0,0,87,Math.PI*.1,Math.PI*.32);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(120,50,50,.35)';c.beginPath();c.arc(0,0,98.5,0,TAU);c.stroke();c.restore();
 // brass plate
 const f=`${name.length>8?24:25}px ${F1}`;c.font=f;c.letterSpacing='1px';const w=Math.max(70,c.measureText(name).width+22);rr(c,-w/2+1,-38,w,31,5,'rgba(40,10,5,.4)');rr(c,-w/2,-40,w,31,5,plate);rr(c,-w/2+2,-38,w-4,3,2,'rgba(255,255,255,.6)');txt(c,name,.5,-15.6,f,INK,'center','1px');c.restore()}
function plane(c,x,y,s,dir,k){c.save();c.translate(x,y);c.scale(dir*s,s);c.rotate(.1);el(c,0,0,62,13,'#fff');el(c,0,5,58,7,'#D8E2EE');poly(c,[[-60,0],[-78,-34],[-60,-34],[-38,-6]],k);poly(c,[[-6,4],[-34,40],[-16,40],[24,4]],'#B9C8DA');poly(c,[[4,-8],[-14,-28],[-4,-28],[24,-8]],'#DCE6F1');for(let i=0;i<7;i++)circ(c,-32+i*10,-3,2.6,'#3A6EA5');el(c,50,-3,7,4,'#3A6EA5');c.restore()}
const head=(c,s,y,z,f,p,rot=0,cx=540)=>{if(p<=0)return;c.save();c.translate(cx,y-z*.34);c.rotate(rot*(1-p));c.scale(p,p);c.translate(0,z*.34);const F=`${z}px ${F1}`;c.font=F;c.textAlign='center';c.lineJoin='round';c.letterSpacing='0px';c.strokeStyle='rgba(60,10,25,.55)';c.lineWidth=z*.13;c.strokeText(s,0,z*.05);txt(c,s,0,0,F,f,'center');c.restore()};
function room(c,t){let g=c.createLinearGradient(0,0,0,1330);g.addColorStop(0,'#A52F45');g.addColorStop(1,'#D9603F');R(c,0,0,W,1340,g);
 for(let j=0;j<14;j++)for(let i=0;i<9;i++){const x=i*135+(j%2)*67,y=j*104+30;c.save();c.translate(x,y);c.globalAlpha=.13;for(let k=0;k<3;k++){c.rotate(TAU/6);ln(c,[[-20,0],[20,0]],4,'#FFE3C2')}circ(c,0,0,6,'#FFE3C2');c.restore()}
 g=c.createRadialGradient(540,900,60,540,900,820);g.addColorStop(0,'rgba(255,214,140,.55)');g.addColorStop(1,'rgba(255,190,120,0)');c.fillStyle=g;c.fillRect(0,0,W,1340);
 // string of lights
 c.strokeStyle='#4C1626';c.lineWidth=5;const sag=x=>70+34*Math.sin(((x%360)/360)*Math.PI);c.beginPath();for(let x=0;x<=W;x+=10)x?c.lineTo(x,sag(x)):c.moveTo(x,sag(x));c.stroke();for(let i=0;i<12;i++){const x=45+i*90,y=sag(x)+16,k=['#FFD34D','#7FE0D0','#FF9FB5','#FFF1C9'][i%4],b=.55+.45*Math.sin(t/T*TAU*6+i*1.7);circ(c,x,y+8,34,`rgba(255,220,130,${.22*b})`);el(c,x,y+8,10,15,mix('#8C4A3A',k,.4+.6*b));R(c,x-6,y-10,12,9,'#4C1626')}
 // shelf and cupboard
 c.save();c.translate(0,SH-1312); R(c,0,1330,W,760,'#5C1D2A');g=c.createLinearGradient(0,1300,0,1385);g.addColorStop(0,'#F0B676');g.addColorStop(.42,'#D98F50');g.addColorStop(.45,'#A85A32');g.addColorStop(1,'#8A4326');R(c,0,1296,W,92,g);for(let i=0;i<9;i++)ln(c,[[rnd(i)*1000,1308+i%4*7],[rnd(i)*1000+130,1310+i%4*7]],2,'rgba(130,60,30,.35)');R(c,0,1388,W,20,'rgba(30,5,12,.45)');
 // passport peeking out of the left drawer
 c.save();c.translate(170,1432);c.rotate(-.12);rr(c,-56,-34,112,60,8,'#1F4D7A');txt(c,'PASSPORT',0,-8,'800 19px Outfit','#FFD989','center','1px');c.restore();
 [[40,1436],[560,1436]].forEach(([x,y])=>{rr(c,x,y,480,330,14,'#75283A');c.strokeStyle='#4A1420';c.lineWidth=6;c.stroke();rr(c,x+30,y+30,420,270,8,'#823046');c.strokeStyle='#943C53';c.lineWidth=4;c.stroke();circ(c,x+240,y+172,26,'rgba(30,5,12,.4)');circ(c,x+240,y+164,24,'#E7B25A');circ(c,x+233,y+156,8,'#FFF0C6')});R(c,0,1800,W,260,'#4A1420');c.restore()}
window.FILM={T,fonts:[`60px ${F1}`,'800 60px Outfit','700 60px Outfit','500 60px Outfit'],draw(c,t){
 const sh=t>HIT&&t<HIT+.45?(1-(t-HIT)/.45)*20:0;c.save();c.translate(Math.sin(t*95)*sh,Math.cos(t*80)*sh);
 room(c,t);
 const rs=inout(prog(t,RST,.6)),L={x:276,y:SH,r:222},Rr={x:804,y:SH,r:222};
 const hop=(a,h)=>{const p=prog(t,a,.42);return p>0&&p<1?Math.sin(p*Math.PI)*h:0};
 const wob=(a,k)=>{const p=t-a;return p>0&&p<.9?Math.sin(p*22)*k*(1-p/.9):0};
 // act 2: the big globe
 if(t>HIT+.02&&t<RST+.6){const p=back(prog(t,HIT+.06,.42)),m=inout(prog(t,Q,.5));const r=lerp(284,180,m)*lerp(.55,1,p);
  globe(c,{x:540,y:lerp(SH,972,m),r:r*(1-rs*.999)+.01,s:'rey',name:'REYKJAVIK',seed:3,ag:1-prog(t,HIT,1.5),rot:wob(HIT+.4,.05)},t)
 }
 // planes that fly in from both sides
 [[-1,4.25,'#FFC21C'],[1,4.55,'#D9262E']].forEach(([d,a,k])=>{const p=prog(t,a,1.15);if(p<=0||p>=1)return;const e=inout(p),x0=540+d*760,x1=540+d*90,x=lerp(x0,x1,e),y=lerp(600,850,e)-Math.sin(e*Math.PI)*190;c.save();c.setLineDash([4,26]);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=9;c.lineCap='round';c.beginPath();for(let i=0;i<=30*e;i++){const q=i/30,X=lerp(x0,x1,q),Y=lerp(600,850,q)-Math.sin(q*Math.PI)*190;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();c.restore();plane(c,x,y,lerp(1.7,.35,e*e),-d,k)});
 // act 1: the two city globes; act 3: the "?" globes, which turn back into the cities
 if(t<HIT){const w=inout(prog(t,2.62,.3)),z=Math.pow(prog(t,2.92,HIT-2.92),2),dx=-w*46+z*(46+88+0);
  globe(c,{...L,x:L.x+dx+z*0,y:L.y-hop(.62,64),s:'ny',name:'NEW YORK',seed:1,ag:prog(t,2.4,.6),rot:wob(.62,.07)-w*.07*(1-z)+z*.12},t);
  globe(c,{...Rr,x:Rr.x-dx,y:Rr.y-hop(1.8,64),s:'ldn',name:'LONDON',seed:2,ag:prog(t,2.4,.6),rot:wob(1.8,.07)+w*.07*(1-z)-z*.12},t)}
 if(t>=Q){[[L,'ny','NEW YORK',1,-1],[Rr,'ldn','LONDON',2,1]].forEach(([o,s,n,seed,d],i)=>{const p=back(prog(t,Q+.12+i*.2,.45)),sw=prog(t,RST+.05,.5),flip=sw>.5;const r=lerp(164,222,rs);
  globe(c,{x:lerp(540+d*900,lerp(540+d*314,o.x,rs),p),y:SH-hop(7.0+i*.16,46),r,s:flip?s:'q',ch:flip?'':'?',name:flip?n:i?'CITY 2':'CITY 1',seed,ag:Math.sin(Math.min(1,sw)*Math.PI),white:sw>0&&sw<1?Math.sin(sw*Math.PI):0,rot:(1-p)*d*.5},t)})}
 // snow burst
 if(t>HIT-.04&&t<HIT+1.5){const p=(t-HIT+.04)/1.54,q=out(clamp(p*1.5));for(let i=0;i<190;i++){const a=rnd(i+20)*TAU,d=(120+rnd(i+40)*1150)*q,x=540+Math.cos(a)*d,y=930+Math.sin(a)*d+p*p*340;circ(c,x,y,7+rnd(i+70)*20*(1-p*.5),`rgba(255,255,255,${clamp((1-p)*1.6)})`)}const f=1-prog(t,HIT+.03,.36);c.fillStyle=`rgba(255,255,255,${f*(t<HIT?.5:1)})`;c.fillRect(-60,-60,W+120,H+120)}
 // words
 mark(c,64,134,60,CR,HANDLE);
 const tag=(p)=>{if(p<=0)return;c.save();c.translate(540,258);c.scale(p,p);rr(c,-318,-37,636,74,37,'#FFD34D');txt(c,'Where should friends meet?  Part 1',0,13,'800 36px Outfit',INK,'center');c.restore()};tag(1);
 if(t<HIT||t>RST+.2){const p=t<HIT?1:back(prog(t,RST+.22,.36)),bump=a=>1+.06*Math.sin(prog(t,a,.35)*Math.PI);const a=t<HIT?1:0;
  head(c,'New York',428,114,'#FFD34D',p*(a?bump(.62):1),.2,288);head(c,'+',428,114,CR,p,0,556);head(c,'London',428,114,'#FFD34D',p*(a?bump(1.8):1),-.2,788);
  head(c,'Where do you meet?',560,106,CR,p*(a?bump(2.6):1))}
 if(t>=HIT+.08&&t<Q+.12){const z=1-prog(t,Q,.12);head(c,'Reykjavik!',430,170,'#FFD34D',back(prog(t,HIT+.12,.34))*z,-.16);head(c,'Direct flights from both',532,80,CR,back(prog(t,4.35,.36))*z,.1)}
 if(t>=Q+.1&&t<RST+.24){const z=1-prog(t,RST+.1,.14);head(c,'Your two cities?',414,130,'#FFD34D',back(prog(t,Q+.12,.36))*z,-.12);head(c,'Comment them for part 2',518,78,CR,back(prog(t,Q+.5,.36))*z,.1)}
 // the luar card hangs from the shelf
 const N=back(prog(t,4.75,.5)),Z=inout(prog(t,RST,.45));if(t>4.75&&Z<1){c.save();c.translate(540,SH+78);c.translate(0,lerp(-420,0,Math.min(1.04,N))-Z*420);c.beginPath();c.rect(-540,-lerp(-420,0,Math.min(1.04,N))+Z*420,1080,700);c.clip();c.rotate(wob(5.15,.02));ln(c,[[-300,0],[-300,40]],6,'#FFE7AE');ln(c,[[300,0],[300,40]],6,'#FFE7AE');rr(c,-428,30,872,282,20,'rgba(30,5,12,.4)');rr(c,-440,18,880,282,20,'#FFF4DF');circ(c,-300,34,8,'#5C1D2A');circ(c,300,34,8,'#5C1D2A');
  tile(c,-370,48,80);txt(c,'luar',-276,108,'500 80px Outfit',INK);txt(c,'finds where',-100,108,`80px ${F1}`,INK);txt(c,'you can all fly direct',0,192,`80px ${F1}`,'#D9432F','center');
  const q=back(prog(t,7.3,.35)),v=1-prog(t,7.22,.1);if(q>0){c.save();c.translate(0,250);c.scale(q,q);follow(c,0,-39,78,'#D9432F','#FFF4DF');c.restore()}if(v>0){c.globalAlpha=v;txt(c,'Launching early 2027 · luarapp.app',0,264,'700 44px Outfit','#7A4A4A','center')}c.restore()}
 c.restore()}};
