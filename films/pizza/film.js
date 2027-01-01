// A half-and-half pizza on a blue tiled counter: one half Madrid, one half Berlin, two friends on each. A cutter pulls them 1,870 km apart, then they snap back together as a Margherita, the tiles flip into a mural of Naples and the pizza becomes its sun. Luar's menu, a vote, then the pizza asks for the viewer's two cities and turns back into Madrid and Berlin (loop).
const T=10.2,HIT=3.4,MENU=5.5,ASK=7.95,RST=9.3;
const BF='"Bowlby One"',INK='#14234F',CR='#FFF6E3',TO='#E2452F',YE='#FFC53D',BL='#1F58B8',GR='#3E8F4B',PR=400,PY=1130;
const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
const off=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;f(v.getContext('2d'));return v};
const blob=(c,r,amp,seed,f)=>{c.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,d=r+amp*(Math.sin(a*3+seed)+.7*Math.sin(a*7+seed*2)+.5*Math.sin(a*13+seed*3));c.lineTo(Math.cos(a)*d,Math.sin(a)*d)}c.closePath();c.fillStyle=f;c.fill()};
let PZ,WALL,MUR;
function init(){
 PZ=off(900,900,c=>{c.translate(450,450);
  let g=c.createRadialGradient(-60,-80,250,0,0,PR+10);g.addColorStop(0,'#F0B35C');g.addColorStop(.72,'#EBA64C');g.addColorStop(.88,'#F3BE6C');g.addColorStop(1,'#B9661F');blob(c,PR-8,3.4,1,g);
  for(let i=0;i<46;i++){const a=i/46*TAU+rnd(i)*.1,r=PR-32+rnd(i+3)*16;el(c,Math.cos(a)*r,Math.sin(a)*r,16+rnd(i+7)*16,9+rnd(i+9)*8,i%3?'rgba(255,222,150,.55)':'rgba(122,58,18,.42)',a+Math.PI/2)}
  for(let i=0;i<16;i++){const a=rnd(i+70)*TAU,r=PR-26+rnd(i+71)*12;el(c,Math.cos(a)*r,Math.sin(a)*r,12+rnd(i+5)*9,6+rnd(i+6)*6,'rgba(66,28,10,.6)',a+Math.PI/2)}
  blob(c,PR-54,3.5,2.4,'#A82B16');blob(c,PR-59,3.5,2.4,'#DB4526');
  blob(c,PR-76,7,4.1,'#F7C65B');blob(c,PR-86,7,4.1,'#FFDB7E');
  for(let i=0;i<48;i++){const a=rnd(i+200)*TAU,r=Math.sqrt(rnd(i+201))*(PR-115);el(c,Math.cos(a)*r,Math.sin(a)*r,18+rnd(i+202)*34,12+rnd(i+203)*20,i%3?'rgba(255,241,190,.6)':'rgba(232,120,40,.32)',rnd(i)*3)}
  for(let i=0;i<22;i++){const a=rnd(i+300)*TAU,r=Math.sqrt(rnd(i+301))*(PR-110);el(c,Math.cos(a)*r,Math.sin(a)*r,7+rnd(i)*7,5+rnd(i+1)*4,'rgba(160,78,20,.5)',rnd(i)*3)}
  for(let i=0;i<60;i++){const a=rnd(i+400)*TAU,r=Math.sqrt(rnd(i+401))*(PR-100);el(c,Math.cos(a)*r,Math.sin(a)*r,5,2,'rgba(62,120,50,.75)',rnd(i)*6)}
  c.save();c.beginPath();c.arc(0,0,PR,0,TAU);c.clip();c.globalCompositeOperation='source-atop';const s=c.createRadialGradient(-130,-170,60,0,0,PR);s.addColorStop(0,'rgba(255,255,255,.28)');s.addColorStop(.5,'rgba(255,255,255,0)');s.addColorStop(1,'rgba(90,30,0,.18)');c.fillStyle=s;c.fillRect(-450,-450,900,900);c.restore()});
 WALL=off(W,H+60,c=>{for(let y=0;y<11;y++)for(let x=0;x<6;x++){c.save();c.translate(x*180+90,y*180+90);c.fillStyle='#F4F6F1';c.fillRect(-90,-90,180,180);
   for(let k=0;k<4;k++){c.save();c.rotate(k*Math.PI/2);c.beginPath();c.moveTo(-90,-90);c.lineTo(-26,-90);c.quadraticCurveTo(-34,-34,-90,-26);c.closePath();c.fillStyle='#2C66C4';c.fill();c.beginPath();c.moveTo(-90,-90);c.lineTo(-54,-90);c.quadraticCurveTo(-60,-60,-90,-54);c.closePath();c.fillStyle='#FFC53D';c.fill();
    c.beginPath();c.moveTo(0,-8);c.bezierCurveTo(-24,-30,-16,-58,0,-74);c.bezierCurveTo(16,-58,24,-30,0,-8);c.fillStyle='#86B4EA';c.fill();c.beginPath();c.moveTo(0,-18);c.bezierCurveTo(-10,-32,-7,-46,0,-56);c.bezierCurveTo(7,-46,10,-32,0,-18);c.fillStyle='#2C66C4';c.fill();c.rotate(Math.PI/4);el(c,0,-46,7,17,'#F2894E');c.restore()}
   circ(c,0,0,13,'#FFC53D');circ(c,0,0,6,'#E2452F');c.restore();gloss(c,x,y)}
  c.fillStyle='rgba(255,246,227,.34)';c.fillRect(0,0,W,H+60)});
 MUR=off(W,H+60,c=>{mural(c);for(let y=0;y<11;y++)for(let x=0;x<6;x++)gloss(c,x,y)});
}
function gloss(c,x,y){const X=x*180,Y=y*180;c.fillStyle='rgba(255,255,255,.4)';c.fillRect(X+6,Y+5,168,4);c.fillRect(X+5,Y+6,4,166);c.fillStyle='rgba(20,35,79,.13)';c.fillRect(X+6,Y+172,169,4);c.fillRect(X+172,Y+6,4,169);c.strokeStyle='#D9D3C4';c.lineWidth=5;c.strokeRect(X,Y,180,180)}
function mural(c){let g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#3E86DA');g.addColorStop(.38,'#9CCBEE');g.addColorStop(.72,'#FFE0A8');g.addColorStop(1,'#FFB27A');c.fillStyle=g;c.fillRect(0,0,W,H+60);
 for(let i=0;i<24;i++){c.save();c.translate(540,790);c.rotate(i*TAU/24);poly(c,[[-22,-235],[22,-235],[54,-620],[-54,-620]],'rgba(255,236,170,.36)');c.restore()}
 // Vesuvius, two peaks
 const V=(k,o)=>{c.beginPath();c.moveTo(-40,1290);c.bezierCurveTo(180,1230,300,1090,392,1000+o);c.bezierCurveTo(430,965+o,455,985+o,486,1010+o);c.bezierCurveTo(520,1025+o,545,985+o,590,955+o);c.lineTo(668,958+o);c.bezierCurveTo(760,1060,900,1220,1130,1280);c.lineTo(1130,1400);c.lineTo(-40,1400);c.closePath();c.fillStyle=k;c.fill()};V('#2B4FA0',0);
 c.save();V('#2B4FA0',0);c.clip();for(const[x,y,a]of[[430,1010,.5],[500,1060,.2],[600,980,-.1],[690,1020,-.5],[760,1120,-.7],[330,1120,.8]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-16,-30],[14,-30],[40,260],[-46,260]],'rgba(120,160,225,.5)');c.restore()}el(c,540,1345,620,110,'#4E8C6A');for(let i=0;i<40;i++){const x=i*28,h=14+rnd(i)*26;c.fillStyle=['#FFF1D6','#F7B79B','#FFD27A','#F08A6A'][i%4];c.fillRect(x,1262-h+Math.abs(x-540)*.03,24,h+40);poly(c,[[x-2,1262-h+Math.abs(x-540)*.03],[x+12,1252-h+Math.abs(x-540)*.03],[x+26,1262-h+Math.abs(x-540)*.03]],'#C4512F')}c.restore();
 // smoke
 for(let i=0;i<5;i++)el(c,636+i*16,938-i*24,20+i*8,15+i*5,'rgba(255,255,255,.75)');
 g=c.createLinearGradient(0,1290,0,H);g.addColorStop(0,'#2F8FCB');g.addColorStop(1,'#123E86');c.fillStyle=g;c.fillRect(0,1290,W,700);
 for(let i=0;i<70;i++){const y=1304+Math.pow(rnd(i+20),1.4)*640,w=40+rnd(i+8)*120*(y-1200)/400,x=rnd(i)*1080;ln(c,[[x-w/2,y],[x,y-5],[x+w/2,y]],4+(y-1290)/120,i%3?'rgba(160,215,245,.5)':'rgba(255,214,130,.55)')}
 // sailboat
 c.save();c.translate(250,1330);poly(c,[[-52,0],[58,0],[38,24],[-36,24]],TO);poly(c,[[-4,-8],[-4,-118],[54,-8]],'#fff');poly(c,[[-12,-8],[-12,-96],[-48,-8]],YE);c.restore();
 // umbrella pine on a headland
 c.beginPath();c.moveTo(-20,1620);c.bezierCurveTo(100,1560,190,1600,250,1700);c.lineTo(300,1990);c.lineTo(-20,1990);c.closePath();c.fillStyle='#2F7A4C';c.fill();ln(c,[[80,1620],[92,1420],[78,1240]],24,'#6B3A22');ln(c,[[90,1330],[150,1240]],14,'#6B3A22');ln(c,[[86,1330],[20,1230]],14,'#6B3A22');
 for(const[x,y,a,b]of[[70,1205,170,52],[150,1178,120,44],[0,1180,110,42],[75,1160,120,44]]){el(c,x,y,a,b,'#1F6A43');el(c,x-10,y-12,a*.86,b*.66,'#3E9A5C')}
 // pastel houses on the right
 [[820,1560,120,440,'#F7B79B'],[930,1480,170,520,'#FFD27A'],[730,1660,110,330,'#FFF1D6'],[1010,1610,90,380,'#F08A6A']].forEach(([x,y,w,h,k],j)=>{c.fillStyle=k;c.fillRect(x,y,w,h);c.fillStyle='rgba(20,35,79,.12)';c.fillRect(x+w-16,y,16,h);c.fillStyle='#C4512F';c.fillRect(x-7,y-16,w+14,20);for(let r=0;r<4;r++)for(let q=0;q<(w>130?3:2);q++){const X=x+18+q*46,Y=y+28+r*82;rr(c,X,Y,24,42,[12,12,0,0],'#2C66C4');c.fillStyle=GR;c.fillRect(X-9,Y,8,42);c.fillRect(X+25,Y,8,42)}});
 // lemons in the corners
 for(const k of[-1,1]){c.save();c.translate(k<0?0:W,0);c.scale(-k,1);for(const[x,y,r]of[[50,40,.5],[150,30,.1],[40,130,1.1],[240,24,-.1],[30,230,1.3]]){c.save();c.translate(x,y);c.rotate(r);el(c,0,-10,64,24,'#2F7A4C');ln(c,[[-58,-10],[58,-10]],3,'#7FC08A');c.restore()}for(const[x,y]of[[96,104],[196,70],[60,196]]){c.save();c.translate(x,y);c.rotate(.5);el(c,0,0,46,36,'#F2AE1E');el(c,-3,-4,42,31,'#FFD23F');el(c,45,0,9,8,'#F2AE1E');el(c,-16,-13,12,6,'rgba(255,255,255,.7)',-.5);c.restore()}c.restore()}}
// toppings: [kind,x,y,rot,half]
const TOP=[['jam',-250,-90,.5],['jam',-120,120,-.6],['jam',-215,205,.2],['jam',-95,-245,.9],['man',-315,55,.3],['man',-60,10,1.9],['man',-165,-175,2.6],['man',-85,255,.8],['pep',-205,-245,.4],['pep',-70,-110,-.5],['pep',-290,140,1.2],['pep',-150,290,-.2],
 ['fry',85,-250,.5],['fry',250,-165,-.7],['fry',70,20,1.1],['fry',275,160,.3],['fry',120,275,-.5],['fry',305,-20,1.4],['pic',170,-235,0],['pic',60,-130,0],['pic',195,255,0],['pic',320,70,0],['pic',62,175,0],['cur',190,-95,0],['cur',180,215,0]];
const MOZ=[[-210,-160],[120,-250],[250,-60],[-90,-270],[-290,40],[-170,250],[70,275],[265,170],[20,20],[-60,-90],[150,90]],BAS=[[-130,-60,.4],[60,-150,2],[210,-180,1],[-240,160,2.6],[170,230,.2],[-20,160,1.4],[310,50,.8],[-30,-320,0]];
function topping(c,k){if(k==='jam'){c.beginPath();c.moveTo(-60,8);c.bezierCurveTo(-40,-34,-16,18,4,-16);c.bezierCurveTo(24,-40,40,6,62,-10);c.bezierCurveTo(66,18,40,36,18,20);c.bezierCurveTo(0,8,-20,44,-60,8);c.fillStyle='#B32438';c.fill();c.strokeStyle='#FFD9CF';c.lineWidth=5;c.stroke();ln(c,[[-36,6],[-8,8],[14,2],[40,8]],4,'rgba(255,200,190,.75)')}
 if(k==='man'){poly(c,[[-38,24],[40,24],[0,-36]],'#8A5A22');poly(c,[[-33,16],[35,16],[0,-34]],'#FFF0B8');for(let i=0;i<4;i++)circ(c,-12+i*9,2+(i%2)*7,2.4,'#E5C56F')}
 if(k==='pep'){c.beginPath();c.arc(0,0,34,.5,2.9);c.strokeStyle='#A81C12';c.lineWidth=17;c.lineCap='round';c.stroke();c.beginPath();c.arc(0,-2,34,.5,2.9);c.strokeStyle='#E8392A';c.lineWidth=11;c.stroke()}
 if(k==='fry'){rr(c,-50,-11,100,24,5,'#C98516');rr(c,-50,-13,100,20,5,'#FFCB45');c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-42,-10,80,4)}
 if(k==='pic'){circ(c,0,0,29,'#3F7A2C');circ(c,0,-1,24,'#A9CF62');for(let i=0;i<7;i++)el(c,Math.cos(i*TAU/7)*12,Math.sin(i*TAU/7)*12,5,2.4,'#EAF2B4',i*TAU/7)}
 if(k==='cur'){const p=[];for(let i=0;i<=8;i++)p.push([-112+i*28,i%2?18:-18]);ln(c,p,17,'#8E2413');ln(c,p.map(q=>[q[0],q[1]-3]),9,'#D9482A');for(let i=0;i<16;i++)circ(c,-110+rnd(i)*220,-30+rnd(i+4)*60,2.6,'#E9A21C')}
 if(k==='pin'){c.beginPath();c.moveTo(-34,-20);c.quadraticCurveTo(0,-42,34,-20);c.lineTo(17,26);c.quadraticCurveTo(0,16,-17,26);c.closePath();c.fillStyle='#D9960F';c.fill();c.beginPath();c.moveTo(-28,-20);c.quadraticCurveTo(0,-37,28,-20);c.lineTo(13,18);c.quadraticCurveTo(0,9,-13,18);c.closePath();c.fillStyle='#FFE04D';c.fill();ln(c,[[-9,-22],[-5,8]],3,'#E2A81B');ln(c,[[9,-22],[5,8]],3,'#E2A81B')}}
// the four friends: two olives (Madrid), two sausage slices (Berlin)
const FR=[['o',-300,-20,0],['o',-175,45,1],['s',170,45,2],['s',300,-20,3]];
function face(c,k,i,mood,lx,ly,t){const r=58,bl=(t*.9+i*.37)%2.2<.1?.12:1;el(c,7,11,r,r*.96,'rgba(90,35,5,.28)');
 if(k==='o'){circ(c,0,0,r,'#6C8A1E');circ(c,-2,-3,r-5,i?'#86A62B':'#9CBA3C');el(c,0,-r+10,17,10,'#5B1512');el(c,0,-r+8,13,8,'#E8392A');el(c,-27,-26,11,6,'rgba(255,255,255,.6)',-.7)}
 else{circ(c,0,0,r,'#8A2C1C');circ(c,0,-2,r-7,i===2?'#E27A5B':'#D86A4C');for(let j=0;j<9;j++)circ(c,Math.cos(j*2.4)*36,Math.sin(j*2.4)*36,3.4,'rgba(255,214,190,.8)');el(c,-24,-32,12,6,'rgba(255,255,255,.55)',-.7);
  if(i===3){c.strokeStyle=INK;c.lineWidth=5;for(const e of[-1,1]){c.beginPath();c.arc(e*20,-6,18,0,TAU);c.stroke()}}}
 if(i===1){ln(c,[[-34,19],[-18,13],[0,19],[18,13],[34,19]],7,'#3A2312')}
 if(i===2){c.beginPath();c.arc(0,-20,44,Math.PI*1.08,Math.PI*1.92);c.closePath();c.fillStyle=BL;c.fill();rr(c,-48,-38,96,13,6,'#163F8C');circ(c,0,-66,8,YE)}
 for(const e of[-1,1]){el(c,e*20,-6,13,14*bl,'#fff');if(bl===1)circ(c,e*20+lx*6,-6+ly*6,7,'#17110D')}
 const my=i===1?31:25;if(mood>0){c.beginPath();c.arc(0,my-9,15,.1,Math.PI-.1);c.closePath();c.fillStyle='#7B1E17';c.fill();el(c,0,my+1,7,4,'#F27D6B')}else if(mood<0){c.beginPath();c.arc(0,my+9,11,Math.PI+.3,TAU-.3);c.strokeStyle='#4A1810';c.lineWidth=5;c.lineCap='round';c.stroke();for(const e of[-1,1])ln(c,[[e*9,-27],[e*30,-20]],5,'#3A1A10')}else el(c,0,my,6,7,'#4A1810')}
const gapAt=t=>t<.82?0:t<2.75?112*back(prog(t,.82,.5))+4*Math.sin(t*9)*prog(t,1.3,.2):t<HIT?112*(1+.16*Math.sin(prog(t,2.75,.4)*Math.PI/2))*(1-Math.pow(prog(t,3.15,HIT-3.15),3)):0;
function pz(t){const a=inout(prog(t,HIT+.22,.5)),b=inout(prog(t,ASK-.08,.5)),u=a*(1-b);const pop=t>HIT?Math.sin(prog(t,HIT,.22)*Math.PI)*.1:0;return{x:540,y:lerp(PY,790,u),s:lerp(1,.58,u)*(1+pop),rot:u*Math.sin(t*1.5)*.05}}
function flag(c,x,y,s,a,k,rot){if(a<=0)return;c.save();c.translate(x,y);c.scale(a,a);c.rotate(rot);ln(c,[[-4,2],[-4,104]],9,'#B98142');c.font=`400 50px ${BF}`;const w=c.measureText(s).width+52;c.fillStyle='rgba(60,20,0,.25)';c.fillRect(-w/2+8,-76,w,88);rr(c,-w/2,-86,w,88,8,CR);rr(c,-w/2+7,-79,w-14,74,5,k);txt(c,s,0,-24,`400 50px ${BF}`,CR,'center');c.restore()}
function panel(c,t,y,a,L1,L2,sz1,sz2){if(a<=0)return;c.save();c.translate(540,y);c.scale(a,a);c.translate(-540,-y);const h=392;rr(c,62,y-h/2+14,960,h,34,'rgba(14,25,60,.28)');rr(c,58,y-h/2,964,h,34,INK);rr(c,70,y-h/2+12,940,h-24,26,CR);c.strokeStyle=TO;c.lineWidth=6;c.beginPath();c.roundRect(84,y-h/2+26,912,h-52,18);c.stroke();
 L1(c,y);L2(c,y);c.restore()}
function series(c,x,y,a,s){if(a<=0)return;c.save();c.translate(x,y);c.scale(a,a);c.rotate(.1);c.beginPath();for(let i=0;i<32;i++){const r=i%2?82:92,b=i/32*TAU;c.lineTo(Math.cos(b)*r,Math.sin(b)*r)}c.closePath();c.fillStyle=TO;c.fill();txt(c,'PART',0,-6,'800 32px Outfit',CR,'center','2px');txt(c,s,0,50,`400 58px ${BF}`,YE,'center');c.restore()}
function cutter(c,t){let y,x=540,a=1;const back_=prog(t,9.72,T-9.72);if(t<1.25){y=lerp(742,1640,Math.pow(prog(t,0,.95),1.15))+(t>.95?(t-.95)*1800:0)}else if(back_>0)y=lerp(742+420,742,1),x=lerp(1330,540,out(back_));else return;
 c.save();c.translate(x,y);c.rotate(-.12);el(c,16,14,92,92,'rgba(70,25,0,.25)');rr(c,-17,70,34,250,16,'#7A1D12');rr(c,-17,120,34,200,16,TO);rr(c,-9,130,8,176,4,'rgba(255,255,255,.4)');circ(c,0,302,7,CR);poly(c,[[-24,0],[24,0],[17,100],[-17,100]],'#9AA6B8');circ(c,0,0,90,'#7C889C');circ(c,0,0,85,'#DDE4EE');circ(c,0,0,66,'#C3CDDC');c.save();c.rotate(t*16);for(let i=0;i<3;i++){c.rotate(TAU/3);poly(c,[[-6,-16],[6,-16],[14,-80],[-14,-80]],'rgba(255,255,255,.6)')}c.restore();circ(c,0,0,20,INK);circ(c,0,0,9,YE);c.restore()}
function menu(c,t){const a=back(prog(t,MENU,.42)),z=prog(t,ASK,.3),y0=lerp(H+80,1035,a)+z*z*1100;if(a<=0||z>=1)return;c.save();c.translate(540,y0);c.rotate(lerp(.09,-.012,a));
 rr(c,-438,16,892,520,26,'rgba(10,22,60,.35)');rr(c,-446,0,892,520,26,CR);c.strokeStyle=BL;c.lineWidth=7;c.beginPath();c.roundRect(-428,18,856,484,16);c.stroke();
 tile(c,-394,46,70);txt(c,'luar',-306,100,'600 62px Outfit',INK);txt(c,'suggests places',-170,100,'800 50px Outfit',INK);
 ln(c,[[-394,142],[394,142]],4,'rgba(20,35,79,.25)');
 const N=['Lisbon','Naples','Athens'];N.forEach((n,i)=>{const y=156+i*84,w=i===1?prog(t,6.45,.2):0;if(w>0)rr(c,-402,y-1,804*out(w),80,16,YE);txt(c,n,-376,y+60,`400 ${54}px ${BF}`,i===1?TO:INK)});
 const p=back(prog(t,7.1,.3));if(p>0){c.save();c.translate(0,478);c.scale(p,p);txt(c,'Your group picks.',0,0,'800 54px Outfit',BL,'center');c.restore()}c.restore()}
const MX=i=>600+i*102,MYY=1035+156+84+38;
function draw(c,t){if(!PZ)init();
 c.drawImage(WALL,0,0);
 const shake=(a,d,m)=>t>=a&&t<a+d?(1-(t-a)/d)*m:0,S=shake(HIT,.35,16)+shake(0,.12,4);c.save();c.translate(Math.sin(t*80)*S,Math.cos(t*67)*S);
 // tiles flip from the middle outwards
 for(let y=0;y<11;y++)for(let x=0;x<6;x++){const d=Math.hypot(x-2.5,y-5.5)*.055,a=prog(t,HIT+.02+d,.3),b=prog(t,ASK-.05+d,.3),u=b>0?b:a,show=b>0?b<.5:a>=.5,sx=Math.abs(Math.cos(u*Math.PI));const im=show?MUR:WALL;c.fillStyle='#C9C2B2';if(sx<.999){c.fillRect(x*180,y*180,180,180)}c.drawImage(im,x*180,y*180,180,180,x*180+90-90*sx,y*180,180*sx,180)}
 const P=pz(t),g=gapAt(t);
 // shadow + halves
 const half=(k,f)=>{c.save();c.translate(P.x+k*g,P.y);c.rotate(P.rot+k*g*.0006);c.scale(P.s,P.s);f();c.restore()};
 const sun=inout(prog(t,HIT+.22,.5))*(1-inout(prog(t,ASK-.08,.5)));
 for(const k of[-1,1])half(k,()=>{c.beginPath();c.rect(k<0?-500:0,-500,500,1000);c.clip();c.fillStyle=`rgba(14,25,60,${.28*(1-sun)})`;c.beginPath();c.arc(k<0?10:6,26,PR-4,0,TAU);c.fill()});
 // cheese strings
 if(g>6){const br=t>3.15?0:1;for(let i=0;i<9;i++){const y=PY-250+i*62+rnd(i)*20,w=lerp(26,5,clamp(g/130))*(1+rnd(i+3)*.8);if(i%3===1&&g>90&&t<2.9)continue;c.strokeStyle='#F2B545';c.lineWidth=w+4;c.lineCap='butt';const q=()=>{c.beginPath();c.moveTo(540-g-26,y);c.quadraticCurveTo(540,y+g*.34+Math.sin(t*12+i)*3,540+g+26,y+4);c.stroke()};q();c.strokeStyle='#FFE08C';c.lineWidth=w;q()}}
 const fl=prog(t,HIT,.34),rain=i=>prog(t,RST+.02*i,.26);
 for(const k of[-1,1])half(k,()=>{c.save();c.beginPath();c.rect(k<0?-500:0,-500,500,1000);c.clip();c.drawImage(PZ,-450,-450);
   if(t<HIT||t>RST){}
   c.restore();
   if(g>2){ln(c,[[0,-PR+12],[0,PR-12]],7,'#C97A2A')}else if(t<.95){const y=lerp(742,1640,Math.pow(prog(t,0,.95),1.15))-PY;ln(c,[[0,-PR+12],[0,Math.min(PR-12,y)]],6,'#9A4A16')}
   TOP.forEach((o,i)=>{if((o[1]<0?-1:1)!==k)return;let x=o[1],y=o[2],s=1,al=1,r=o[3];if(t>=HIT&&t<RST){if(fl>=1)return;const m=1+fl*1.9;x*=m;y=y*m+fl*fl*260;r+=fl*5;al=1}else if(t>=RST){const u=rain(i);if(u<=0)return;s=lerp(2.6,1,out(u));al=clamp(u*3);y-=(1-out(u))*300}
    c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(r);c.scale(s,s);topping(c,o[0]);c.restore()});});
 // margherita
 if(t>HIT&&t<RST){c.save();c.translate(P.x,P.y);c.rotate(P.rot);c.scale(P.s,P.s);const o=1-prog(t,ASK,.3);MOZ.forEach(([x,y],i)=>{const a=back(prog(t,HIT+.04+i*.015,.25))*o;if(a<=0)return;c.save();c.translate(x,y);c.scale(a,a);el(c,3,5,52,42,'rgba(190,110,30,.35)',i);el(c,0,0,50,40,'#FFF8EA',i);el(c,-8,-8,30,20,'#FFFFFF',i);c.restore()});
  BAS.forEach(([x,y,r],i)=>{const a=back(prog(t,HIT+.16+i*.02,.25))*o;if(a<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(a,a);c.beginPath();c.moveTo(-48,0);c.bezierCurveTo(-20,-36,24,-32,50,0);c.bezierCurveTo(24,32,-20,36,-48,0);c.fillStyle='#2C7A35';c.fill();c.beginPath();c.moveTo(-42,-2);c.bezierCurveTo(-18,-28,20,-26,44,-2);c.fillStyle='#4FA84C';c.fill();ln(c,[[-44,0],[42,0]],3,'#BFE3A0');c.restore()});c.restore()}
 // the pineapple: thrown out of Naples
 {const X=540+g+62,Y=PY+110;let s=1.15,x=X,y=Y,r=.3,sh=1;if(t>=HIT&&t<RST+.3){const u=t-HIT-.02;x=X+u*560;y=Y-1150*u+1500*u*u;r+=u*11;s=1.15+u*1.2;if(u>1.5)sh=0}else if(t>=RST+.3){const u=prog(t,RST+.3,.26);s=lerp(3,1.15,out(u));y-=(1-out(u))*300}if(sh){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);topping(c,'pin');c.restore()}}
 // impact flour
 if(t>HIT&&t<HIT+.8)for(let i=0;i<70;i++){const u=prog(t,HIT,.5+rnd(i)*.3);if(u>=1)continue;const a=rnd(i+5)*TAU,d=150+out(u)*(350+rnd(i+6)*450);circ(c,540+Math.cos(a)*d,PY+Math.sin(a)*d,(10+rnd(i+8)*26)*(1-u),`rgba(255,250,240,${.9*(1-u)})`)}
 menu(c,t);
 // flags
 const fa=t<HIT?1-prog(t,HIT-.06,.06):back(prog(t,ASK+.35,.3)),sw=t>RST?prog(t,RST+.12,.34):0,fs=sw>0&&sw<1?Math.abs(Math.cos(sw*Math.PI)):1,q=t>=HIT&&(sw<.5);
 const FL=(x,s,k)=>{c.save();c.translate(x,0);c.scale(fs,1);flag(c,0,960,s,fa,k,Math.sin(t/T*TAU*4+x)*.03);c.restore()};
 FL(540-g-212,q?'YOU?':'MADRID',q?BL:TO);FL(540+g+212,q?'THEM?':'BERLIN',q?BL:INK);
 // friends
 FR.forEach(([k,x,y,i])=>{const sd=x<0?-1:1,A=[540+x+sd*g,PY+y+110],rs=Math.hypot(1);let X=A[0],Y=A[1],s=1,m=0,lx=0,ly=-1;
  if(t<.8||t>RST+.4){lx=-sd*.9;ly=t<.8?-.5:-.5;m=0}else if(t<HIT){lx=-sd;ly=0;m=-1}
  const B=[P.x+[-130,-46,46,130][i],P.y+[6,38,38,6][i]];
  if(t>=HIT){const u=inout(prog(t,HIT+.18,.45)),hop=Math.abs(Math.sin((t-HIT)*TAU/1.7+i*.8))*14;X=lerp(A[0],B[0],u);Y=lerp(A[1],B[1],u)-hop*u;s=lerp(1,.78,u);m=1;lx=Math.sin(t*2+i)*.5;ly=-.3;
   const v=inout(prog(t,6.35+i*.14,.3));if(v>0){X=lerp(X,MX(i),v);Y=lerp(Y,MYY,v)-Math.sin(v*Math.PI)*150;s=lerp(s,.66,v)}
   const w=inout(prog(t,ASK-.05,.45));if(w>0){X=lerp(X,540+x,w);Y=lerp(Y,PY+y+110,w)-Math.sin(w*Math.PI)*120;s=lerp(s,1,w);lx=0;ly=.2;if(t>RST){lx=-sd*.9*prog(t,RST+.3,.3);ly=lerp(.2,-.5,prog(t,RST+.3,.3));m=t>RST+.45?0:1}}}
  c.save();c.translate(X,Y);c.scale(s*1.12,s*1.12);c.rotate(Math.sin(t*3+i)*.05);face(c,k,i,m,lx,ly,t+.2);c.restore()});
 cutter(c,t);
 // distance label in the gap
 {const a=back(prog(t,1.3,.25))*(1-prog(t,2.95,.15));if(a>0){c.save();c.translate(540,1420);c.scale(a,a);c.rotate(-.05);c.font='800 52px Outfit';rr(c,-142,-46,284,88,44,INK);txt(c,'1,870 km',0,16,'800 54px Outfit',YE,'center');c.restore()}}
 c.restore();
 // hook
 {const a=t<HIT?1-prog(t,HIT-.02,.1):back(prog(t,RST+.35,.38)),qb=t>1.4&&t<1.75?1+.07*Math.sin(prog(t,1.4,.35)*Math.PI):1;panel(c,t,436,a,(c,y)=>{txt(c,'Friends in',540,y-98,'800 58px Outfit',INK,'center');c.font=`400 84px ${BF}`;c.letterSpacing='0px';const w=['MADRID',' + ','BERLIN'].map(s=>c.measureText(s).width),z=Math.min(1,850/w.reduce((p,q)=>p+q));c.save();c.translate(540,y+2);c.scale(z,z);let x=-w.reduce((p,q)=>p+q)/2;txt(c,'MADRID',x,0,`400 84px ${BF}`,TO);txt(c,' + ',x+w[0],0,`400 84px ${BF}`,INK);txt(c,'BERLIN',x+w[0]+w[1],0,`400 84px ${BF}`,BL);c.restore()},(c,y)=>{c.save();c.translate(540,y+104);c.scale(qb,qb);txt(c,'Where do you meet?',0,20,'900 88px Outfit',INK,'center');c.restore()});series(c,935,232,a,'2')}
 // NAPLES
 {const a=back(prog(t,HIT+.03,.28))*(1-prog(t,ASK-.08,.14));if(a>0){c.save();c.translate(540,420);c.scale(a*(1+.25*(1-prog(t,HIT+.03,.3))),a*(1+.25*(1-prog(t,HIT+.03,.3))));c.rotate(-.03);c.font=`400 206px ${BF}`;const w=c.measureText('NAPLES').width,z=Math.min(1,960/w);c.scale(z,z);c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=46;c.strokeText('NAPLES',0,60);c.strokeText('NAPLES',0,76);txt(c,'NAPLES',0,60,`400 206px ${BF}`,CR,'center');c.restore()}}
 // direct flights
 [['Madrid',1180,TO],['Berlin',1330,BL]].forEach(([s,y,k],i)=>{const a=back(prog(t,4.3+i*.28,.34)),z=prog(t,MENU-.16,.16);if(a<=0||z>=1)return;c.save();c.globalAlpha=1-z;c.translate(540+(i?1:-1)*(1-a)*900,y);c.rotate(i?.014:-.014);rr(c,-392,10,800,126,24,'rgba(10,22,60,.35)');rr(c,-400,0,800,126,24,CR);rr(c,-400,0,120,126,[24,0,0,24],k);c.save();c.translate(-340,63);c.rotate(.2);c.fillStyle=CR;el(c,0,0,42,9,CR);poly(c,[[8,0],[-14,-40],[-26,-40],[-12,0]],CR);poly(c,[[8,0],[-14,40],[-26,40],[-12,0]],CR);poly(c,[[-32,0],[-46,-17],[-52,-17],[-44,0]],CR);poly(c,[[-32,0],[-46,17],[-52,17],[-44,0]],CR);c.restore();
  txt(c,'From '+s,-246,84,'800 58px Outfit',INK);txt(c,'direct',150,84,'800 58px Outfit',GR);const q=back(prog(t,4.55+i*.28,.2));if(q>0){c.save();c.translate(352,62);c.scale(q,q);circ(c,0,0,31,GR);ln(c,[[-14,1],[-4,12],[15,-11]],8,CR);c.restore()}c.restore()});
 // ask
 {const a=back(prog(t,ASK+.12,.3))*(1-prog(t,RST+.28,.12));panel(c,t,436,a,(c,y)=>{txt(c,'Comment your',540,y-62,`400 82px ${BF}`,TO,'center');txt(c,'two cities',540,y+28,`400 82px ${BF}`,TO,'center')},(c,y)=>txt(c,'for Part 3',540,y+118,'800 66px Outfit',INK,'center'));
  const b=back(prog(t,ASK+.3,.3))*(1-prog(t,RST+.28,.12));if(b>0){c.save();c.translate(540,1440);c.scale(b,b);c.translate(-540,-1440);follow(c,540,1368,92,INK,CR);rr(c,172,1472,736,70,35,CR);txt(c,'Launching early 2027 · luarapp.app',540,1520,'700 40px Outfit',INK,'center');c.restore()}}
 rr(c,50,128,352,88,26,'rgba(255,246,227,.94)');mark(c,64,142,60,INK,HANDLE);
 if(t>=HIT&&t<HIT+.16){c.fillStyle=`rgba(255,252,240,${.75*(1-(t-HIT)/.16)})`;c.fillRect(0,0,W,H)}
}
window.FILM={T,fonts:[`400 60px ${BF}`,'900 60px Outfit','800 60px Outfit','700 60px Outfit','600 60px Outfit','500 60px Outfit'],draw};
