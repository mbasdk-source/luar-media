// The 2026 group trip as a till receipt: it prints line by line, the total is zero, and it can be exchanged for one real trip.
const L=[['c','GROUP TRIP 2026',88],['c','your receipt',56],['-'],
['i','23x','“we should do a trip!!”'],['i','14x','dates suggested'],['i','9x','“I’m flexible” (was not)'],['i','3x','polls nobody opened'],['i','1x','“after summer for sure”'],['-'],
['t','TRIPS TAKEN','0'],['-'],['c','NO REFUNDS.',66],['c','Exchange for 1 real trip',60],['c','in 2027.',60],['b'],['l'],['c','finds the weekend',54],['c','you’re all free',54],['f'],['c','Launching early 2027',50]];
const HT={c:86,i:100,'-':52,t:210,b:190,l:130,f:150};
const AT=[-1,-1,-1,-1,.75,1.5,2.25,3.0,3.7,4.3,5.35,5.8,6.2,6.55,6.9,7.15,7.4,7.6,7.85,8.1];
const Yp=[];let acc=60;L.forEach(l=>{Yp.push(acc);acc+=HT[l[0]]});const END=acc+50;
window.FILM={T:11.2,fonts:['700 40px "Space Mono"','400 40px "Space Mono"','500 60px Outfit','800 60px Outfit'],draw(c,t){
 c.fillStyle='#86C9F2';c.fillRect(0,0,W,H);c.fillStyle='#5FB0E4';for(let y=0;y<12;y++)for(let x=0;x<7;x++)if((x+y)%2)c.fillRect(x*160,y*160,160,160);
 txt(c,'The receipt for',84,330,'800 112px Outfit','#0F2E4A','left','-3px');txt(c,'the trip you',84,456,'800 112px Outfit','#0F2E4A','left','-3px');txt(c,'never took.',84,582,'800 112px Outfit','#D8402A','left','-3px');
 mark(c,84,146,64,'#0F2E4A',HANDLE);
 // printed length
 let len=Yp[4],mv=false;for(let i=4;i<L.length;i++){const p=prog(t,AT[i],i<9?.42:.3);if(p>0&&p<1)mv=true;len=lerp(len,i+1<L.length?Yp[i+1]:END,Math.floor(p*6)/6)}
 const slot=1500,jit=mv?Math.sin(t*170)*3:0,X=90,PW=900;
 c.save();c.beginPath();c.rect(0,0,W,slot);c.clip();const top=slot-len;
 c.fillStyle='rgba(20,50,80,.22)';c.fillRect(X+20,top+18,PW,len);c.fillStyle='#FFFEFA';c.beginPath();c.moveTo(X,slot);for(let i=0;i<=30;i++)c.lineTo(X+i*30,top+(i%2?0:18));c.lineTo(X+PW,slot);c.fill();
 L.forEach((l,i)=>{const y=top+Yp[i];if(y>slot+40||y<-250)return;const k='#23262B';
  if(l[0]=='c')txt(c,l[1],540,y+62,`700 ${l[2]}px "Space Mono"`,k,'center','-2px');
  if(l[0]=='-'){c.strokeStyle=k;c.lineWidth=5;c.setLineDash([18,12]);c.beginPath();c.moveTo(X+44,y+20);c.lineTo(X+PW-44,y+20);c.stroke();c.setLineDash([])}
  if(l[0]=='i'){txt(c,l[1],X+44,y+62,'700 52px "Space Mono"','#D8402A','left','-2px');txt(c,l[2],X+178,y+62,`700 ${l[2].length>22?44:50}px "Space Mono"`,k,'left','-3px')}
  if(l[0]=='t'){const z=t>4.75?1+.25*Math.exp(-(t-4.75)*6)*Math.cos((t-4.75)*16):1;txt(c,'TRIPS',X+44,y+92,'700 92px "Space Mono"',k,'left','-4px');txt(c,'TAKEN:',X+44,y+182,'700 92px "Space Mono"',k,'left','-4px');if(t>4.6){c.save();c.translate(X+PW-200,y+110);c.scale(z,z);txt(c,'0',0,74,'700 260px "Space Mono"','#D8402A','center');c.restore()}}
  if(l[0]=='b'){c.fillStyle=k;let x=X+90;for(let j=0;x<X+PW-90;j++){const w=5+Math.floor(rnd(j)*4)*5;c.fillRect(x,y+10,w,150);x+=w+6+Math.floor(rnd(j+40)*3)*5}}
  if(l[0]=='f')follow(c,540,y+20,116,'#D8402A','#FFFEFA');
  if(l[0]=='l'){tile(c,395,y+6,104);txt(c,'luar',528,y+86,'500 104px Outfit',k)}});c.restore();
 // printer
 c.fillStyle='rgba(20,50,80,.25)';rr(c,44,1506+24,1012,520,60);c.fill();rr(c,34,1470+jit,1012,560,60,'#FF6B4A');rr(c,34,1470+jit,1012,110,[60,60,0,0],'#E4502F');rr(c,70,1490+jit,940,26,13,'#5A1A10');circ(c,940,1650+jit,30,mv?'#8CFF9E':'#FFD34D');rr(c,110,1620+jit,330,60,30,'#FFB29E');
 if(t>.0){c.fillStyle='rgba(255,254,250,1)';c.fillRect(X,1490,PW,8)}
}};
