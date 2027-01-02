// Berlin, race day: hand-painted cardboard signs pop up over the barrier. One friend runs, three fly in to cheer. No people, just the signs.
const SK='#8EC9EE',CB='#D2A06A',CBd='#A8763F',INK='#2A211B',RED='#D8402A';
function sign(c,x,y,w,h,rot,lines,opt={}){c.save();c.translate(x+w/2,y+h/2);c.rotate(rot);
 // stick
 c.fillStyle='#9C7A52';c.fillRect(-14,h/2-10,28,900);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(6,h/2-10,8,900);
 // shadow + board
 c.fillStyle='rgba(40,60,80,.22)';c.beginPath();c.roundRect(-w/2+14,-h/2+18,w,h,10);c.fill();
 c.fillStyle=opt.bg||CB;c.beginPath();c.moveTo(-w/2+6,-h/2);c.lineTo(w/2-4,-h/2+5);c.lineTo(w/2,h/2-3);c.lineTo(-w/2,h/2);c.closePath();c.fill();
 c.save();c.clip();c.strokeStyle='rgba(120,80,40,.12)';c.lineWidth=6;for(let i=-w;i<w;i+=22){c.beginPath();c.moveTo(i,-h/2);c.lineTo(i,h/2);c.stroke()}c.restore();
 c.strokeStyle=CBd;c.lineWidth=5;c.beginPath();c.moveTo(-w/2+6,-h/2);c.lineTo(w/2-4,-h/2+5);c.lineTo(w/2,h/2-3);c.lineTo(-w/2,h/2);c.closePath();c.stroke();
 const n=lines.length,gap=opt.gap||h/(n+.6);lines.forEach((l,i)=>{const yy=-h/2+gap*(i+.5)+gap*.3+(opt.dy||0);c.save();c.rotate((rnd(i+w)*2-1)*.02);
  txt(c,l[0],0,yy,`${l[1]}px "Bowlby One"`,l[2]||INK,'center','1px');c.restore()});
 c.restore()}
function plane(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);poly(c,[[-30,0],[30,-4],[36,0],[30,4]],col);poly(c,[[0,-2],[-12,-26],[-4,-26],[14,-2]],col);poly(c,[[0,2],[-12,26],[-4,26],[14,2]],col);poly(c,[[-26,-1],[-34,-12],[-29,-12],[-20,-1]],col);poly(c,[[-26,1],[-34,12],[-29,12],[-20,1]],col);c.restore()}
// pop: 0 below barrier -> 1 up, with a bounce
const pop=(t,a)=>back(prog(t,a,.38)),drop=(t,a)=>inout(prog(t,a,.3));
window.FILM={T:10.2,fonts:['40px "Bowlby One"','500 60px Outfit','800 60px Outfit','700 40px Outfit'],draw(c,t){
 // sky + street
 const g=c.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#7FC0EC');g.addColorStop(1,'#CDE8F7');c.fillStyle=g;c.fillRect(0,0,W,H);
 circ(c,880,250,120,'rgba(255,236,170,.9)');circ(c,880,250,160,'rgba(255,236,170,.25)');
 // soft city blocks
 [[0,980,220,420,'#F2B89A'],[200,1040,200,360,'#F6D3A8'],[380,960,180,440,'#E9A88E'],[540,1020,260,380,'#F3C9A4'],[780,940,300,460,'#EDB296']].forEach(b=>{rr(c,b[0],b[1],b[2],b[3],6,b[4]);c.fillStyle='rgba(255,255,255,.35)';for(let yy=b[1]+40;yy<b[1]+b[3]-40;yy+=80)for(let xx=b[0]+30;xx<b[0]+b[2]-40;xx+=70)c.fillRect(xx,yy,34,44)});
 // bunting
 c.strokeStyle='rgba(60,50,40,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,880);c.quadraticCurveTo(540,960,1080,880);c.stroke();
 for(let i=0;i<14;i++){const x=40+i*76,y=880+80*Math.sin(Math.PI*x/1080)*.95-2+Math.sin(t*3+i)*3;poly(c,[[x-22,y],[x+22,y],[x,y+44]],['#D8402A','#FFD34D','#3E8ED0','#FFFFFF'][i%4])}
 // the signs that live behind the barrier (drawn before it)
 const BY=1400; // barrier top
 const s1=t<4.5?1:1-drop(t,4.5);const s2=t<4.6?0:t<6.6?pop(t,4.62):1-drop(t,6.55);const s3=t<6.7?0:pop(t,6.72);
 const wob=a=>Math.sin(t*5+a)*.025;
 if(s1>0)sign(c,70,300+(1-s1)*1300,940,470,-.025+wob(1),[['ONE OF YOU',118],['RUNS BERLIN.',118,RED]],{gap:190,dy:-10});
 if(s2>0)sign(c,70,300+(1-s2)*1300,940,470,.02+wob(2),[['THE OTHER',118],['THREE CHEER.',118,RED]],{gap:190,dy:-10});
 if(s3>0)sign(c,70,300+(1-s3)*1300,940,470,-.015+wob(3),[['ONE TRIP.',118],['EVERYONE IN.',118,RED]],{gap:190,dy:-10});
 // city signs
 const C=[['NEW YORK',70,960,.55,-.06],['DUBLIN',500,905,.85,.05],['MADRID',250,1160,1.15,-.03]];
 C.forEach((k,i)=>{let p=t<k[3]?0:pop(t,k[3]);if(t>8.0)p*=1-drop(t,8.0+i*.05);if(p<=0)return;const y=k[2]+(1-p)*900;
  sign(c,k[1],y,370,210,k[4]+wob(i+5),[[k[0],k[0].length>6?58:66]],{gap:118,dy:-8,bg:['#F4E3C3','#E6C28E','#F2D7A8'][i]});
  c.save();c.translate(k[1]+185,y+150);c.rotate(k[4]);txt(c,'flying in',-30,10,'700 38px Outfit',INK,'center');plane(c,92,-2,.9,RED);c.restore()});
 if(t>6.75&&t<8.4){const a=clamp((t-6.9)/.3)*(1-clamp((t-8.1)/.25));c.globalAlpha=a;rr(c,160,790,760,110,55,'#FFFEFA');txt(c,'Plan it with Luar.',540,865,'800 64px Outfit',INK,'center');c.globalAlpha=1}
 // barrier: red/white
 c.fillStyle='rgba(40,40,60,.25)';c.fillRect(0,BY+150,W,30);
 c.save();c.beginPath();c.rect(0,BY,W,150);c.clip();c.fillStyle='#FFFFFF';c.fillRect(0,BY,W,150);c.fillStyle=RED;for(let x=-200;x<W+200;x+=160){c.beginPath();c.moveTo(x,BY);c.lineTo(x+80,BY);c.lineTo(x+30,BY+150);c.lineTo(x-50,BY+150);c.fill()}c.restore();
 rr(c,0,BY-14,W,22,6,'#3F3931');rr(c,0,BY+150,W,14,4,'#3F3931');
 // road
 c.fillStyle='#8E8A86';c.fillRect(0,BY+164,W,H);c.fillStyle='#FFFEFA';for(let x=-((t*900)%260);x<W;x+=260)c.fillRect(x,BY+300,140,18);
 // confetti on the cheer
 if(t>4.7&&t<8.2)for(let i=0;i<70;i++){const s=4.7+rnd(i)*.5,e=t-s;if(e<0)continue;const x=rnd(i+9)*W+Math.sin(e*4+i)*40,y=-40+e*(380+rnd(i+3)*260);if(y>H)continue;c.save();c.translate(x,y);c.rotate(e*6+i);c.fillStyle=['#D8402A','#FFD34D','#3E8ED0','#FFFFFF','#7BD389'][i%5];c.fillRect(-9,-5,18,10);c.restore()}
 mark(c,70,140,64,'#0F2E4A',HANDLE);
 // logo beat (static brand tile)
 if(t>8.25){const p=out(prog(t,8.25,.35));c.fillStyle='#FAF6EE';c.fillRect(0,H*(1-p),W,H);if(p>.98){
  tile(c,540-130,560,260);txt(c,'luar',540,980,'500 150px Outfit','#3F3931','center');
  txt(c,'One trip, everyone in.',540,1110,'800 66px Outfit','#3F3931','center');
  txt(c,'Launching early 2027 · luarapp.app',540,1200,'700 46px Outfit','#8A5A44','center');
  follow(c,540,1290,116,RED,'#FFFEFA')}}
}};
