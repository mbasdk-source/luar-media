// "Pause this" game: a spinning reel of places, plus who buys the first round. Wherever you stop is your group's 2027 trip. Seamless loop.
const K=['rio','tokyo','marrakech','queenstown','newyork','bali','cairo','banff','mexicocity','capetown','istanbul','halong','buenosaires','zanzibar','lisbon','reykjavik'];
const WHO=['the one who’s late','the planner','whoever sent this','the “I’m flexible” one','the newest couple','the one who naps','the loudest one','you. sorry.'];
const D=.32;
window.FILM={T:32*D,fonts:['400 90px "Bowlby One"','700 40px "Instrument Sans"','500 60px Outfit','800 60px Outfit'],draw(c,t){
 c.fillStyle='#F4A300';c.fillRect(0,0,W,H);c.save();c.translate(540,900);c.rotate(t/(32*D)*TAU/12);for(let i=0;i<24;i+=2){poly(c,[[0,0],[Math.cos(i/24*TAU)*1700,Math.sin(i/24*TAU)*1700],[Math.cos((i+1)/24*TAU)*1700,Math.sin((i+1)/24*TAU)*1700]],'#E2571E')}c.restore();
 const k=Math.floor(t/D+1e-6),f=t/D-k,p=out(prog(f,.0,.42));
 rr(c,60,176,960,250,40,'#4A1530');txt(c,'PAUSE THIS.',540,280,'400 92px "Bowlby One"','#FFE9C4','center');txt(c,'That’s your group’s 2027 trip.',540,372,'700 58px "Instrument Sans"','#FFE9C4','center');
 // place reel
 const X=110,Y=470,w=860,h=660;rr(c,X-26,Y-26,w+52,h+52,60,'#4A1530');for(let i=0;i<22;i++){const a=i/22,on=(i+k)%2;const per=2*(w+h+48),d=a*per;let x,y;if(d<w+24){x=X-12+d;y=Y-12}else if(d<w+h+48){x=X+w+12;y=Y-12+(d-w-24)}else if(d<2*w+h+72){x=X+w+12-(d-w-h-48);y=Y+h+12}else{x=X-12;y=Y+h+12-(d-2*w-h-72)}circ(c,x,y,9,on?'#FFE27A':'#A8493B')}
 c.save();rr(c,X,Y,w,h,36);c.clip();const at=(n,y)=>{const q=K[((n%16)+16)%16];poster(c,q,X,y,w,h);const nm=SCN[q].n;rr(c,X+34,y+h-168,w-68,134,26,'#FFF8EC');txt(c,nm,540,y+h-68,`400 ${nm.length>10?74:92}px "Bowlby One"`,'#4A1530','center')};
 at(k-1,Y+p*h);at(k,Y-(1-p)*h);c.restore();
 // who reel, runs the other way; shifted on the second pass so combinations change
 const n=k+(k>=16?3:0),pn=k-1+(k-1>=16||k===0?3:0);
 txt(c,'First round is on',540,1232,'700 54px "Instrument Sans"','#4A1530','center');rr(c,84,1260,912,150,40,'#4A1530');c.save();rr(c,98,1274,884,122,30,'#FFF8EC');c.clip();const wh=(i,y)=>{const s=WHO[((i%8)+8)%8];txt(c,s,540,y,`400 ${s.length>18?52:60}px "Bowlby One"`,'#D8401F','center')};wh(pn,1356-p*130);wh(n,1356+(1-p)*130);c.restore();
 rr(c,60,1440,960,220,44,'#FFF8EC');mark(c,96,1462,76,'#4A1530');txt(c,'finds the weekend you’re all free',346,1514,'700 41px "Instrument Sans"','#4A1530');
 follow(c,540,1556,88,'#D8401F','#FFF8EC');
 }};
