// Christmas Eve: an airport split-flap board. Everyone flies home tonight; next year the same board sends them all to one place.
const G=['LONDON','PARIS','MADRID','AMSTERDAM'],NM=['EMMA','HUGO','LUCÍA','DAAN'],TO='MARRAKECH',AB=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const flipAt=(r,i)=>3.35+r*.42+i*.045,FL=.075;
function cell(c,x,y,w,h,ch,nx,p,accent){const f='#23262E',f2='#2C303A',ink=accent?'#FFD98A':'#FBF4E6';const ft=`700 ${h*.8}px Oswald`;
 const half=(s,top,sy)=>{c.save();c.translate(x,y+h/2);c.scale(1,sy);c.beginPath();c.rect(0,top?-h/2:0,w,h/2);c.clip();rr(c,0,-h/2,w,h,10,top?f2:f);txt(c,s,w/2,h*.29,ft,ink,'center');if(sy<1){c.fillStyle=`rgba(0,0,0,${.5*(1-sy)})`;c.fillRect(0,-h/2,w,h)}c.restore()};
 half(p>0?nx:ch,true,1);half(ch,false,1);if(p>0&&p<.5)half(ch,true,1-p*2);if(p>=.5)half(nx,false,p*2-1);
 c.fillStyle='#0D0F14';c.fillRect(x,y+h/2-2,w,4)}
function word(c,t,r,a,b,x,y,w,h,g,at){for(let i=0;i<a.length;i++){const s=at(r,i),n=5+((r*3+i*2)%4),A=a[i],B=b[i],bl=t>=s+n*FL?(B!==' '):false;
  if(t<s||A===B&&A===' ')cell(c,x+i*(w+g),y,w,h,A,A,0,false);
  else if(t>=s+n*FL)cell(c,x+i*(w+g),y,w,h,B,B,0,bl);
  else{const k=Math.floor((t-s)/FL),p=(t-s)/FL-k,q=j=>j<=0?A:j>=n?B:AB[(r*11+i*7+j*5)%26+1];cell(c,x+i*(w+g),y,w,h,q(k),q(k+1),p,false)}}}
// End: the board itself flips to the follow line
const END0=8.15,ENDW=['FOLLOW',HANDLE.toUpperCase(),'LAUNCHING','EARLY 2027'],endAt=(r,i)=>END0+r*.12+i*.03;
window.FILM={T:12,fonts:['700 90px Oswald','600 90px Oswald','800 90px Outfit','500 90px Outfit','600 40px "Instrument Sans"'],draw(c,t){
 const d=inout(prog(t,3.4,2.4));
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mix('#0B1533','#E8553F',d));g.addColorStop(.55,mix('#1B2F63','#FF9A5C',d));g.addColorStop(1,mix('#33508F','#FFD58A',d));c.fillStyle=g;c.fillRect(0,0,W,H);
 circ(c,820,lerp(2150,1500,d),170,'#FFF0C4');
 // Marrakech skyline rises
 c.save();c.translate(0,(1-d)*520);hill(c,[[-60,1760],[180,1600],[420,1690],[700,1570],[1140,1720],[1140,1920],[-60,1920]],'#C4504F');koutoubia(c,250,1900,.92,'#7E2A33','#FFD27A');c.fillStyle='#7E2A33';c.fillRect(400,1770,700,160);for(let i=0;i<12;i++)c.fillRect(404+i*58,1746,34,28);palm(c,930,1930,300,'#24452F');palm(c,95,1940,240,'#24452F');c.restore();
 // winter ground
 c.save();c.translate(0,d*520);c.fillStyle='#DDE8F6';c.beginPath();c.moveTo(0,1700);c.quadraticCurveTo(500,1640,1080,1710);c.lineTo(1080,1920);c.lineTo(0,1920);c.fill();for(let i=0;i<9;i++)circ(c,60+i*120,1790+(i%2)*40,9,i%2?'#FF6B5E':'#FFD36B');[[90,150],[220,110],[960,170],[840,110]].forEach(([x,s])=>pine(c,x,1730,s,'#1E3B4F'));c.restore();
 // plane
 const pl=(x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle=mix('#EAF1FF','#7E2A33',d);rr(c,-120,-15,230,30,15);c.fill();poly(c,[[-116,-6],[-150,-62],[-116,-62],[-76,-12]],c.fillStyle);poly(c,[[-20,2],[-80,70],[-46,70],[42,4]],c.fillStyle);c.restore()};pl(-200+t*150,1640-t*40,-.14);
 // snow
 if(d<1)for(let i=0;i<90;i++){const s=3+rnd(i)*6;c.globalAlpha=(1-d)*.9;circ(c,(rnd(i+100)*1180+Math.sin(t*1.3+i)*26)%1080,(rnd(i+200)*1920+t*(90+rnd(i)*120))%1920,s,'#fff')}c.globalAlpha=1;
 // lights
 c.strokeStyle='#0008';c.lineWidth=5;c.beginPath();c.moveTo(-20,96);c.quadraticCurveTo(270,190,540,110);c.quadraticCurveTo(810,190,1100,96);c.stroke();for(let i=0;i<13;i++){const x=i*90,p=(x%540)/540,y=(x<540?lerp(96,110,p):lerp(110,96,p))+Math.sin(p*Math.PI)*42+16;const on=.65+.35*Math.sin(t*3+i*2.1);c.globalAlpha=.28*on;circ(c,x,y,34,['#FFC94D','#FF6B5E','#8FE3C0'][i%3]);c.globalAlpha=1;circ(c,x,y,13,['#FFD98A','#FF8A7E','#B5F2D8'][i%3])}
 // headline / logo
 const L=t>=8.15,k=L?back(prog(t,8.15,.4)):1;
 if(L){c.save();c.translate(540,320);c.scale(lerp(.85,1,k),lerp(.85,1,k));tile(c,-245,-100,180);txt(c,'luar',-32,44,'500 180px Outfit','#FFF8EC');txt(c,'Finds the weekend you’re all free.',0,186,'700 60px "Instrument Sans"','#2B1420','center');c.restore()}
 else{const A=t<3.5,p=A?1:back(prog(t,3.5,.35));c.save();c.translate(70,0);c.translate(0,(1-p)*50);
  if(A){txt(c,'Tonight, everyone',0,345,'800 116px Outfit','#FFF8EC','left','-3px');txt(c,'flies home.',0,475,'800 116px Outfit','#FFD98A','left','-3px')}
  else{txt(c,'Next year, fly',0,345,'800 126px Outfit','#FFF8EC','left','-3px');if(t>4.6){txt(c,'to each other.',0,480,'800 126px Outfit','#2B1420','left','-3px')}}c.restore()}
 // board
 const by=560,bh=960;c.fillStyle='rgba(0,0,0,.25)';rr(c,36,by+14,1008,bh,34);c.fill();rr(c,36,by,1008,bh,34,'#12141A');c.strokeStyle='#3A3F4B';c.lineWidth=5;c.stroke();
 txt(c,'DEPARTURES',72,by+76,'600 50px Oswald','#FFD98A','left','4px');word(c,t,4,'24 DEC','14 MAY',700,by+22,46,68,6,(r,i)=>3.35+i*.05);
 for(let r=0;r<4;r++){const y=by+122+r*206;if(t>=END0){const s=ENDW[r],n=Math.max(9,s.length),w=n>10?71:n>9?85:97,g=n>10?6:8;if(n>9){if(t<END0+r*.1)word(c,t,r,TO,TO,72,y+48,97,136,8,()=>99);else word(c,t,r,TO.padEnd(n),s.padEnd(n),72,y+48,w,136,g,endAt)}else word(c,t,r,TO,s.padEnd(9),72,y+48,97,136,8,endAt);continue}txt(c,NM[r],74,y+34,'600 38px Oswald','#9AA3B5','left','3px');
  const dn=t>flipAt(r,8)+.65;txt(c,dn?'TOGETHER':'ON TIME',1006,y+34,'600 38px Oswald',dn?'#8FE3C0':'#9AA3B5','right','3px');word(c,t,r,G[r].padEnd(9),TO,72,y+48,97,136,8,flipAt)}
 if(t<3.4)mark(c,74,1560,56,'#FFF8EC');
}};
