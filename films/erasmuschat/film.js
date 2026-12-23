// Erasmus Christmas chat v2: an illustrated cosy room at night, a phone in sweater-sleeved hands buzzes, the camera dives into the Erasmus group chat, luar finds the weekend, back to Lisbon.
const PX=220,PY=500,PW=640,PH=1320,SX=PX+20,SY=PY+20,SW=600,SH=1280;
const EMO='"Noto Color Emoji"';
function wrap(c,s,font,max){c.font=font;const w=s.split(' ');const L=[];let l='';for(const x of w){const q=l?l+' '+x:x;if(c.measureText(q).width>max&&l){L.push(l);l=x}else l=q}L.push(l);return L}
const P=[['Marta','🇪🇸','Valencia','#E8735F'],['Lukas','🇩🇪','Munich','#4F86C6'],['Chloé','🇫🇷','Lyon','#9A72C9'],['Mateo','🇲🇽','Monterrey','#3FA36B'],['Ji-woo','🇰🇷','Seoul','#E0A13A'],['Sofia','🇮🇹','Bologna','#E35D8F'],['Jan','🇵🇱','Kraków','#3A9FB5'],['Emma','🇳🇱','Utrecht','#F08A3C']];
// chat items: [t, kind, person, text, extra]
const M=[[2.4,'m',0,'guys… I miss you so much 🥲'],[3.45,'photo',1,'found this… Lisbon 2025 😭',{r:'❤️😭 7'}],[4.3,'m',2,'kitchen dinners at 1am > my mum\'s cooking (don\'t tell her)'],[4.95,'m',3,'it\'s 28° here and I\'m still sad'],[5.55,'m',4,'7am here. crying in a café'],[6.2,'m',5,'ok. REUNION. 2027. I\'m serious 🙏',{r:'🙏 8'}],[6.9,'m',6,'IN. but when?? we\'re on 3 continents 😅'],[7.45,'typing'],[7.95,'luar'],[9.25,'m',0,'BOOKING IT. back to Lisbon 🥳']];
const BF='500 33px "Instrument Sans"',NF='700 22px "Instrument Sans"';
let LAY=null;
function layout(c){LAY=M.map(m=>{if(m[1]==='m'){const L=wrap(c,m[3],BF,370);return{L,h:34+L.length*44+38+(m[4]?34:0)}}if(m[1]==='photo')return{h:34+300+44+52};if(m[1]==='typing')return{h:96};if(m[1]==='luar')return{h:520};return{h:0}})}
function avatar(c,x,y,p,r=27){circ(c,x,y,r,P[p][3]);txt(c,P[p][0][0],x,y+r*.37,`700 ${r}px Outfit`,'#fff','center')}
function bubble(c,x,y,w,h,f){c.save();c.shadowColor='rgba(40,30,20,.10)';c.shadowBlur=14;c.shadowOffsetY=4;rr(c,x,y,w,h,[30,30,30,8],f);c.restore()}
function item(c,m,i,x,y){const k=back(prog(TT,m[0],.38)),a=prog(TT,m[0],.15);if(TT<m[0])return;c.save();c.globalAlpha=a;c.translate(x,y+LAY[i].h);c.scale(lerp(.6,1,k),lerp(.6,1,k));c.translate(-x,-y-LAY[i].h);
 if(m[1]==='m'||m[1]==='photo'){const p=P[m[2]];avatar(c,x+28,y+LAY[i].h-48-(m[4]?34:0),m[2]);txt(c,`${p[0]} ${p[1]}  ${p[2]}`,x+76,y+24,NF,p[3]);
  if(m[1]==='m'){const L=LAY[i].L;c.font=BF;const w=Math.max(...L.map(l=>c.measureText(l).width))+52;bubble(c,x+68,y+34,w,L.length*44+30,'#fff');L.forEach((l,j)=>txt(c,l,x+94,y+34+44+j*44,BF,'#2E2A25'))}
  else{bubble(c,x+68,y+34,380,300+44+18,'#fff');c.save();rr(c,x+78,y+44,360,300,20);c.clip();poster(c,'lisbon',x+78,y+44,360,300,.55);c.restore();txt(c,m[3],x+90,y+34+300+46,BF,'#2E2A25')}
  if(m[4]){const s=m[4].r;c.font='600 26px "Instrument Sans"';const w=c.measureText(s).width+30;const by=y+LAY[i].h-40;rr(c,x+92,by,w,40,20,'#fff');c.strokeStyle='#EEE6DA';c.lineWidth=2;c.stroke();txt(c,s,x+107,by+29,'600 26px "Instrument Sans"','#3F3931')}}
 if(m[1]==='typing'){if(TT<M[i+1][0]){avatar(c,x+28,y+60,7);bubble(c,x+68,y+20,120,68,'#fff');for(let j=0;j<3;j++)circ(c,x+100+j*28,y+54+Math.sin(TT*12-j)*6,8,'#B9AFA2')}}
 if(m[1]==='luar'){const W2=SW-60;c.save();c.shadowColor='rgba(40,30,20,.25)';c.shadowBlur=30;c.shadowOffsetY=10;rr(c,x,y+10,W2,500,36,'#2F2A25');c.restore();
  tile(c,x+26,y+34,50);txt(c,'luar',x+90,y+72,'500 40px Outfit','#FAF8F4');txt(c,'found it ✓',x+W2-26,y+70,'600 26px "Instrument Sans"','#B5E3B0','right');
  txt(c,'The weekend all 8 of you are free:',x+26,y+128,'600 29px "Instrument Sans"','#FAF8F4');
  c.save();rr(c,x+26,y+150,W2-52,190,24);c.clip();poster(c,'lisbon',x+26,y+150,W2-52,190,.62);c.restore();
  rr(c,x+46,y+280,330,46,23,'#FAF8F4');txt(c,'LISBON 🇵🇹 · May 2027',x+66,y+313,'800 28px Outfit','#2F2A25');
  // calendar strip May 2027: Mon 10 .. Sun 16
  const D=['M','T','W','T','F','S','S'];for(let j=0;j<7;j++){const cx=x+40+j*((W2-80)/7)+((W2-80)/14),on=j>=4,pp=prog(TT,8.35+(j-4)*.12,.25);if(on){c.globalAlpha=pp;rr(c,cx-30,y+352,60,82,18,'#F9DCCB');c.globalAlpha=1}
   txt(c,D[j],cx,y+380,'600 20px "Instrument Sans"',on&&pp>0?'#2F2A25':'#9D958A','center');txt(c,String(10+j),cx,y+420,'700 30px Outfit',on&&pp>0?'#2F2A25':'#CFC7BB','center')}
  
  for(let j=0;j<8;j++){const q=back(prog(TT,8.6+j*.07,.3));if(q<=0)continue;c.save();c.translate(x+46+j*52,y+470);c.scale(q,q);avatar(c,0,0,j,22);circ(c,15,14,11,'#7BC67E');txt(c,'✓',15,21,'700 15px "Instrument Sans"','#fff','center');c.restore()}
  txt(c,'8/8',x+W2-26,y+482,'800 34px Outfit','#B5E3B0','right')}
 c.restore()}
let TT=0;
function room(c,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141833');g.addColorStop(.6,'#2C2346');g.addColorStop(1,'#4A2E3D');c.fillStyle=g;c.fillRect(0,0,W,H);
 // window with snow
 c.save();rr(c,90,250,900,760,40);c.clip();const w=c.createLinearGradient(0,250,0,1010);w.addColorStop(0,'#0E2550');w.addColorStop(1,'#2E5A8C');c.fillStyle=w;c.fillRect(90,250,900,760);circ(c,800,380,60,'#FFF3D0');
 c.fillStyle='#16335F';for(let i=0;i<9;i++){const bw=60+rnd(i)*70,bh=120+rnd(i+9)*200;c.fillRect(90+i*105,1010-bh,bw,bh)}c.fillStyle='#FFD98A';for(let i=0;i<40;i++){if(rnd(i+50)>.5)c.fillRect(100+rnd(i+70)*880,830+rnd(i+90)*160,10,14)}
 c.fillStyle='#E9F1FF';c.beginPath();c.moveTo(90,1010);c.quadraticCurveTo(540,950,990,1010);c.fill();
 for(let i=0;i<70;i++){const s=3+rnd(i)*5;circ(c,(rnd(i+100)*1000+Math.sin(t*1.2+i)*20)%900+90,250+(rnd(i+200)*760+t*(60+rnd(i)*70))%760,s,'rgba(255,255,255,.9)')}c.restore();
 c.strokeStyle='#5A4A6A';c.lineWidth=16;rr(c,90,250,900,760,40);c.stroke();c.beginPath();c.moveTo(540,250);c.lineTo(540,1010);c.moveTo(90,630);c.lineTo(990,630);c.lineWidth=12;c.stroke();
 // fairy lights
 c.strokeStyle='#0008';c.lineWidth=4;c.beginPath();c.moveTo(-20,200);c.quadraticCurveTo(270,300,540,215);c.quadraticCurveTo(810,300,1100,200);c.stroke();for(let i=0;i<13;i++){const x=i*90,p=(x%540)/540,y=(x<540?lerp(200,215,p):lerp(215,200,p))+Math.sin(p*Math.PI)*45+14;const on=.6+.4*Math.sin(t*3+i*2.1);c.globalAlpha=.3*on;circ(c,x,y,32,['#FFC94D','#FF6B5E','#8FE3C0'][i%3]);c.globalAlpha=1;circ(c,x,y,12,['#FFD98A','#FF8A7E','#B5F2D8'][i%3])}
 // tree + lamp glow
 const lg=c.createRadialGradient(960,1250,10,960,1250,520);lg.addColorStop(0,'rgba(255,190,110,.45)');lg.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=lg;c.fillRect(0,0,W,H);
 pine(c,110,1760,420,'#1F5A46');for(let i=0;i<10;i++)circ(c,40+rnd(i+300)*140,1400+rnd(i+310)*330,11,['#FF6B5E','#FFD36B','#8FE3C0'][i%3]);poly(c,[[110,1330],[124,1360],[156,1362],[130,1380],[140,1412],[110,1394],[80,1412],[90,1380],[64,1362],[96,1360]],'#FFD36B');
 // blanket
 c.fillStyle='#8E3B46';c.beginPath();c.moveTo(0,1780);c.quadraticCurveTo(540,1700,1080,1790);c.lineTo(1080,1920);c.lineTo(0,1920);c.fill();c.fillStyle='#A24C57';for(let i=0;i<8;i++)rr(c,i*150-20,1840+(i%2)*20,90,18,9,'#B65F69')}
function hands(c,front){// sweater sleeves + hands holding the phone
 const sk='#E9B48F',sk2='#D99C76';
 if(!front){c.fillStyle='#C8323F';c.beginPath();c.moveTo(-40,1920);c.quadraticCurveTo(80,1640,230,1560);c.lineTo(300,1660);c.quadraticCurveTo(170,1760,140,1920);c.fill();c.beginPath();c.moveTo(1120,1920);c.quadraticCurveTo(1000,1640,850,1560);c.lineTo(780,1660);c.quadraticCurveTo(910,1760,940,1920);c.fill();
  c.fillStyle='#fff';for(let i=0;i<5;i++){circ(c,120+i*30,1800-i*45,7,'#fff');circ(c,960-i*30,1800-i*45,7,'#fff')}
  c.fillStyle=sk;c.beginPath();c.ellipse(235,1560,70,110,-.5,0,TAU);c.fill();c.beginPath();c.ellipse(845,1560,70,110,.5,0,TAU);c.fill();return}
 // thumbs and fingers over the frame
 c.fillStyle=sk;c.beginPath();c.ellipse(222,1380,26,70,.15,0,TAU);c.fill();c.beginPath();c.ellipse(220,1240,24,58,.1,0,TAU);c.fill();c.beginPath();c.ellipse(858,1380,26,70,-.15,0,TAU);c.fill();c.beginPath();c.ellipse(860,1240,24,58,-.1,0,TAU);c.fill();
 c.fillStyle=sk2;c.beginPath();c.ellipse(300,1600,40,80,.9,0,TAU);c.fill();c.beginPath();c.ellipse(780,1600,40,80,-.9,0,TAU);c.fill()}
function lock(c,t){const g=c.createLinearGradient(0,SY,0,SY+SH);g.addColorStop(0,'#3B2A6B');g.addColorStop(.55,'#C45A6A');g.addColorStop(1,'#F3A46B');c.fillStyle=g;c.fillRect(SX,SY,SW,SH);
 c.save();c.beginPath();c.rect(SX,SY,SW,SH);c.clip();c.translate(SX,SY+SH-470);c.scale(SW/900,SW/900);poster(c,'lisbon',0,0,900,700,.4);c.restore();
 const fade=c.createLinearGradient(0,SY+SH-600,0,SY+SH-380);fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(1,'rgba(0,0,0,0)');
 txt(c,'Friday 25 December',SX+SW/2,SY+190,'600 30px "Instrument Sans"','rgba(255,255,255,.9)','center');txt(c,'23:47',SX+SW/2,SY+330,'600 150px Outfit','#fff','center');
 const n=(yy,a,title,msg,k)=>{if(k<=0)return;c.save();c.globalAlpha=Math.min(1,k);c.translate(0,(1-out(Math.min(1,k)))*-40);c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=24;rr(c,SX+20,yy,SW-40,150,32,'rgba(250,248,244,.92)');c.restore();rr(c,SX+38,yy+30,90,90,22,'#5BC77F');txt(c,'💬',SX+83,yy+90,'40px '+EMO,'#fff','center');txt(c,title,SX+146,yy+62,'700 31px "Instrument Sans"','#2E2A25');txt(c,msg,SX+146,yy+108,'500 29px "Instrument Sans"','#2E2A25');txt(c,'now',SX+SW-40,yy+58,'500 22px "Instrument Sans"','#8A8177','right');c.restore()};
 n(SY+440,1,'Erasmus Fam 🇪🇺','Marta: I miss you guys 🥲',1);n(SY+605,1,'Erasmus Fam 🇪🇺','Lukas sent a photo 📷',prog(t,.55,.25));n(SY+770,1,'Erasmus Fam 🇪🇺','+12 new messages',prog(t,1.05,.25))}
function chat(c,t){c.fillStyle='#FAF8F4';c.fillRect(SX,SY,SW,SH);
 const top=SY+170,bot=SY+1130;
 // feed
 let tot=0;LAY.forEach((l,i)=>{const m=M[i];let h=l.h;if(m[1]==='typing')h*=TT>=m[0]&&TT<M[i+1][0]?1:0;tot+=h*out(prog(TT,m[0]-.05,.35))});
 const off=Math.max(0,tot-(bot-top-30));c.save();c.beginPath();c.rect(SX,top,SW,bot-top);c.clip();let y=top+20-off;
 LAY.forEach((l,i)=>{const m=M[i];if(m[1]==='typing'){if(TT>=m[0]&&TT<M[i+1][0])item(c,m,i,SX+20,y);y+=l.h*(TT>=m[0]&&TT<M[i+1][0]?1:0)*out(prog(TT,m[0]-.05,.35));return}item(c,m,i,m[1]==='luar'?SX+30:SX+20,y);y+=l.h*out(prog(TT,m[0]-.05,.35))});c.restore();
 // header
 c.save();c.shadowColor='rgba(0,0,0,.06)';c.shadowBlur=10;c.fillStyle='#F3EEE6';c.fillRect(SX,SY,SW,170);c.restore();txt(c,'‹',SX+30,SY+128,'500 64px "Instrument Sans"','#3F3931');circ(c,SX+110,SY+112,38,'#D6E8F2');txt(c,'🇪🇺',SX+110,SY+126,'38px '+EMO,'#000','center');txt(c,'Erasmus Fam',SX+166,SY+106,'700 34px Outfit','#2E2A25');txt(c,'8 friends · 8 countries · 3 continents',SX+166,SY+140,'500 21px "Instrument Sans"','#8A8177');
 // composer
 c.fillStyle='#F3EEE6';c.fillRect(SX,bot,SW,SH-(bot-SY));rr(c,SX+24,bot+22,SW-48,66,33,'#fff');txt(c,'Message',SX+56,bot+65,'500 27px "Instrument Sans"','#B9AFA2')}
function phone(c,t){c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=60;c.shadowOffsetY=30;rr(c,PX,PY,PW,PH,96,'#15171D');c.restore();rr(c,PX+6,PY+6,PW-12,PH-12,90,'#262A33');
 c.save();rr(c,SX,SY,SW,SH,76);c.clip();const sw=prog(t,2.05,.35);if(sw<1)lock(c,t);if(sw>0){c.globalAlpha=out(sw);c.save();c.translate(0,(1-out(sw))*60);chat(c,t);c.restore();c.globalAlpha=1}c.restore();
 rr(c,SX+SW/2-80,SY+22,160,44,22,'#08090C')}
function confetti(c,t,t0){const u=t-t0;if(u<0)return;for(let i=0;i<90;i++){const x=rnd(i)*1080+(rnd(i+1)-.5)*400*u,y=-80-rnd(i+2)*600+(500+rnd(i+3)*500)*u+260*u*u;if(y>H+50)continue;c.save();c.translate(x,y);c.rotate(rnd(i+4)*6+u*(4+rnd(i+5)*6));c.fillStyle=['#FF6B5E','#FFD36B','#8FE3C0','#D6E8F2','#F9DCCB','#B98CFF'][i%6];c.fillRect(-9,-15,18,30);c.restore()}}
window.FILM={T:13,fonts:['800 90px Outfit','700 90px Outfit','600 90px Outfit','500 90px Outfit','500 40px "Instrument Sans"','600 40px "Instrument Sans"','700 40px "Instrument Sans"'],draw(c,t){TT=t;if(!LAY)layout(c);
 room(c,t);
 // camera: buzz, dive in, back out
 const zi=inout(prog(t,1.95,.7)),zo=inout(prog(t,9.9,.75));let s=lerp(1,1.7,zi);s=lerp(s,.8,zo);let cy=lerp(960,1140,zi);cy=lerp(cy,1330,zo);const cyT=lerp(960,960,zi);
 const bz=(t>.3&&t<.6)||(t>.8&&t<1.05)?Math.sin(t*120)*6:0;
 c.save();c.translate(540+bz,cyT+lerp(0,0,zi)+(zo>0?lerp(0,290,zo):0));c.scale(s,s);c.translate(-540,-cy);c.translate(0,Math.sin(t*1.6)*6*(1-zi+zo));hands(c,false);phone(c,t);c.globalAlpha=1-Math.min(1,zi*1.6)*(1-zo);hands(c,true);c.globalAlpha=1;c.restore();
 // POV caption at frame 0
 const pa=1-prog(t,1.85,.25);if(pa>0){c.save();c.globalAlpha=pa;const L=[['POV: you\'re home for','#FFF8EC'],['Christmas and the','#FFF8EC'],['Erasmus chat','#FFD98A'],['wakes up 🥲','#FFF8EC']];c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;L.forEach((l,i)=>txt(c,l[0],70,150+i*92,'800 84px Outfit',l[1],'left','-2px'));c.restore()}
 confetti(c,t,9.3);
 // end card
 const ea=back(prog(t,10.35,.45));if(t>=10.35){const sc=c.createLinearGradient(0,0,0,820);sc.addColorStop(0,'rgba(10,12,30,'+(.85*prog(t,10.2,.4))+')');sc.addColorStop(1,'rgba(10,12,30,0)');c.fillStyle=sc;c.fillRect(0,0,W,820);c.save();c.translate(540,250);c.scale(lerp(.8,1,ea),lerp(.8,1,ea));c.globalAlpha=Math.min(1,prog(t,10.35,.2));c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;txt(c,'Send this to your',0,0,'800 92px Outfit','#FFF8EC','center','-2px');txt(c,'Erasmus group 🫶',0,104,'800 92px Outfit','#FFD98A','center','-2px');c.shadowBlur=0;c.restore();
  const ma=prog(t,10.9,.3);c.globalAlpha=ma;rr(c,250,440,580,92,46,'rgba(250,248,244,.95)');mark(c,290,460,52,'#2E2A25');txt(c,'Launching early 2027',785,500,'600 26px "Instrument Sans"','#2E2A25','right');c.globalAlpha=1}
}};
