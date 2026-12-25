// 1 January on the fridge door: letter magnets say 2027 IS STILL EMPTY, the calendar flips to April, the trip goes in first, and the letters change to 2027 IS ALL OURS.
const T=9,SW=4.55,RST=8.35;
const COL=['#E8452F','#FFB81F','#2E7DF6','#1FA36B','#FF7FA8','#8B4DE8'];
// letter magnets: [char, col, row(y), start x, end x, end y]; '' means it flies in or out
const M=[['2',150,290],['0',290,290],['2',430,290],['7',570,290],['I',735,290],['S',845,290]];
const A=[['S',150],['T',285],['I',395],['L',500],['L',625]],B=[['E',165],['M',330],['P',490],['T',630],['Y',770]],A2=[['A',165],['L',310],['L',435]],B2=[['O',165],['U',320],['R',475],['S',620],['!',735]];
function mag(c,s,x,y,k,r,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);const f='900 176px Outfit';c.lineJoin='round';c.font=f;c.textAlign='center';c.letterSpacing='0px';c.strokeStyle='rgba(10,60,60,.26)';c.lineWidth=20;c.strokeText(s,10,76);c.strokeStyle=mix(k,'#000000',.24);c.lineWidth=18;c.strokeText(s,4,68);c.strokeStyle=k;c.lineWidth=16;c.strokeText(s,0,60);txt(c,s,0,60,f,k,'center');c.globalAlpha*=.45;c.save();c.beginPath();c.rect(-90,-90,180,72);c.clip();txt(c,s,-4,57,f,'#ffffff','center');c.restore();c.restore()}
const hop=(i,t)=>{const u=(t-.05-i*.045)/.49;return u>0&&u<3?22*Math.abs(Math.sin(u*Math.PI)):0};
const DIM={JANUARY:[31,4],FEBRUARY:[28,0],MARCH:[31,0],APRIL:[30,3]};// 2027: 1 Jan Fri, 1 Feb Mon, 1 Mar Mon, 1 Apr Thu
const cell=(d,o)=>[(d+o-1)%7,Math.floor((d+o-1)/7)];const CX=128,CY=960,CW=824,GX=118,RY=92;
function page(c,m){const[n,o]=DIM[m];rr(c,CX,CY-120,CW,700,10,'#FFFDF6');c.fillStyle='#E8452F';c.fillRect(CX,CY-120,CW,118);txt(c,m,CX+36,CY-34,'800 80px Outfit','#FFFDF6','left','-1px');txt(c,'2027',CX+CW-36,CY-34,'700 60px Outfit','#FFD9CF','right');
 'MTWTFSS'.split('').forEach((d,i)=>txt(c,d,CX+58+i*GX,CY+52,'700 38px Outfit',i>4?'#E8452F':'#9A928A','center'));
 for(let d=1;d<=n;d++){const[x,y]=cell(d,o);txt(c,String(d),CX+58+x*GX,CY+128+y*RY,'700 50px Outfit',x>4?'#E8452F':'#3F3931','center')}}
function bus(c){rr(c,-92,-62,184,124,18,'#D92B2B');c.fillStyle='#fff';c.fillRect(-92,-4,184,8);c.fillStyle='#BFE6F5';for(let i=0;i<4;i++){rr(c,-80+i*42,-48,34,34,5);c.fill();if(i<3){rr(c,-80+i*42,12,34,28,5);c.fill()}}rr(c,46,12,34,50,5);c.fill();circ(c,-50,64,18,'#241C2B');circ(c,50,64,18,'#241C2B')}
function castle(c){poly(c,[[-100,64],[-70,10],[70,10],[100,64]],'#5C8A4A');c.fillStyle='#8A8FA3';c.fillRect(-66,-30,132,46);for(const x of[-66,-10,40]){c.fillRect(x,-66,30,84);for(let i=0;i<2;i++)c.fillRect(x+i*20,-78,10,14)}c.fillStyle='#4A4F63';for(const x of[-56,0,50])c.fillRect(x,-44,10,20);rr(c,-14,-8,28,26,[14,14,0,0],'#4A4F63');ln2(c,[[4,-78],[4,-112]],5,'#4A4F63');poly(c,[[4,-112],[42,-102],[4,-92]],'#2E7DF6')}
function cactus(c){el2(c,0,56,60,14,'#C98A4B');rr(c,-22,-86,44,144,22,'#2FA36B');rr(c,-70,-34,28,60,14,'#2FA36B');rr(c,-70,2,60,26,13,'#2FA36B');rr(c,44,-54,28,60,14,'#2FA36B');rr(c,10,-18,62,26,13,'#2FA36B');for(let i=0;i<5;i++)ln2(c,[[-6+i%2*12,-66+i*24],[0+i%2*12,-60+i*24]],5,'#D7F5E3');circ(c,0,-88,14,'#FF7FA8')}
function pizza(c){poly(c,[[-78,-56],[78,-56],[0,92]],'#FFD25E');rr(c,-90,-80,180,36,18,'#C9803B');for(const[x,y]of[[-32,-22],[24,-26],[0,24]])circ(c,x,y,17,'#D8402A');el2(c,-6,-6,14,7,'#1FA36B',.6)}
const el2=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};const ln2=(c,p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
function arc(c,p,x,y,a,b,k,w){if(p<=0)return;c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let i=0;i<=60*p;i++){const g=-2.4+i/60*(TAU+.5),r=1+.03*Math.sin(i*.5)+i*.0012;const X=x+Math.cos(g)*a*r,Y=y+Math.sin(g)*b*r;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}
window.FILM={T,fonts:['900 60px Outfit','800 60px Outfit','700 60px Outfit','500 60px Outfit'],draw(c,t){
 let g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#7FCFC0');g.addColorStop(.18,'#A6E3D6');g.addColorStop(.6,'#9ADCCD');g.addColorStop(1,'#6FC0B0');c.fillStyle=g;c.fillRect(0,0,W,H);
 poly(c,[[180,0],[330,0],[60,H],[-90,H]],'rgba(255,255,255,.16)');poly(c,[[380,0],[420,0],[150,H],[110,H]],'rgba(255,255,255,.16)');
 rr(c,1008,560,40,560,20,'rgba(10,60,60,.25)');rr(c,996,540,40,560,20,'#E9EEF2');rr(c,1003,556,10,528,5,'#fff');
 mark(c,84,120,64,'#134A44',HANDLE);
 // extra notes at the bottom: a shopping list (hidden joke)
 c.save();c.translate(270,1720);c.rotate(-.05);rr(c,-170,-90,350,330,6,'rgba(10,60,60,.2)');rr(c,-180,-104,350,330,6,'#FFF1A8');['milk','eggs','sun cream','milk (again)'].forEach((s,i)=>txt(c,s,-146,-40+i*56,'500 44px Outfit','#5B4A1A'));circ(c,-6,-104,20,'#2E7DF6');c.restore();
 // letters
 const back0=prog(t,RST,.5);M.forEach(([s,x,y],i)=>{const w=Math.sin(t/T*TAU*3+i)*.02;mag(c,s,x,y-hop(i,t),COL[i%6],[-.06,.05,-.03,.07,-.04,.05][i]+w)});
 const swap=(P,Q,y,o)=>{P.forEach(([s,x],i)=>{const p=inout(prog(t,SW+i*.05,.35)),q=inout(prog(t,RST+i*.04,.4)),k=p*(1-q);if(k<1)mag(c,s,x+k*(i%2?700:-900),y-hop(i+2,t)+k*(i%2?-260:200),COL[(i+o)%6],[.05,-.06,.04,-.05,.06][i]+k*3)});
  Q.forEach(([s,x],i)=>{const p=back(prog(t,SW+.25+i*.07,.4)),q=inout(prog(t,RST+i*.04,.35)),k=1-p*(1-q);if(k<.999)mag(c,s,x+k*(i%2?-900:900),y+k*(i%2?300:-300),COL[(i+o+2)%6],[-.05,.06,-.04,.06,.1][i]+k*2)})};
 swap(A,A2,480,1);swap(B,B2,670,3);
 // calendar
 rr(c,CX+14,CY-104,CW,700,10,'rgba(10,60,60,.25)');for(let i=2;i>0;i--)rr(c,CX+i*5,CY-120+i*6,CW,700,10,i%2?'#EFE8DA':'#E3DBCB');
 const seq=['JANUARY','FEBRUARY','MARCH','APRIL'],F=[1.72,2.12,2.52];let k=0;F.forEach((f,i)=>{if(t>=f+.36)k=i+1});if(t>=RST+.45)k=0;
 const fl=F.findIndex(f=>t>=f&&t<f+.36);
 const marks=()=>{const y=CY+128+3*RY-18;if(t<RST+.45){arc(c,prog(t,3.5,.5),CX+58+5*GX,y,196,58,'#2E7DF6',13);const w=prog(t,4.0,.45);if(w>0){c.save();c.beginPath();c.rect(CX,y+44,CW*w,150);c.clip();c.fillStyle='rgba(255,253,246,.9)';c.fillRect(CX+250,y+52,560,84);c.save();c.translate(CX+560,y+118);c.rotate(-.03);txt(c,'FRIENDS TRIP!',0,0,'900 74px Outfit','#2E7DF6','center','-2px');c.restore();c.restore()}}};
 if(fl>=0){const p=(t-F[fl])/.36;page(c,seq[fl+1]);c.save();c.translate(0,CY-120);const z=Math.cos(p*Math.PI*.98);if(z>0){c.scale(1,z);c.translate(0,-(CY-120));page(c,seq[fl]);c.fillStyle=`rgba(40,30,20,${p*.4})`;c.fillRect(CX,CY-120,CW,700)}c.restore()}
 else if(t>=RST&&t<RST+.45){const p=out((t-RST)/.45);page(c,'APRIL');marks();c.save();c.beginPath();c.rect(CX,CY-120,CW,700);c.clip();c.translate(0,-(1-p)*720);page(c,'JANUARY');c.restore()}
 else{page(c,seq[k]);if(k==3)marks()}
 for(let i=0;i<12;i++){const x=CX+44+i*67;rr(c,x-6,CY-146,12,46,6,'#5B6470')}
 // four souvenir magnets: the four friends gather round the weekend
 [[bus,-190,1530,186,1532],[castle,1290,1500,420,1536],[cactus,-190,1800,652,1536],[pizza,1290,1800,870,1536]].forEach(([f,x0,y0,x,y],i)=>{const a=prog(t,4.75+i*.13,.4),z=inout(prog(t,RST,.4)),p=back(a)*(1-z);if(p<=0)return;c.save();c.translate(lerp(x0,x,p),lerp(y0,y,p)+Math.sin(t*6+i)*4);c.rotate((1-p)*2+[-.08,.06,-.05,.1][i]);c.save();c.globalAlpha=.25;c.translate(9,12);el2(c,0,50,86,24,'#0A3C3C');c.restore();f(c);c.restore()});
 // luar note
 const N=prog(t,5.4,.4),Z=inout(prog(t,RST-.05,.4));if(N>0&&Z<1){c.save();c.translate(540,lerp(2300,1210,back(N))+Z*1300);c.rotate(-.025+(1-N)*.2+Z*.3);rr(c,-418,-276,860,590,12,'rgba(10,60,60,.3)');rr(c,-430,-296,860,590,12,'#FFF6E3');tile(c,-190,-246,130);txt(c,'luar',-28,-142,'500 136px Outfit','#3F3931');txt(c,'finds the weekend',0,-20,'900 92px Outfit','#3F3931','center','-3px');txt(c,'you’re all free',0,78,'900 92px Outfit','#E8452F','center','-3px');const r=back(prog(t,6.6,.35));if(r>0){c.save();c.translate(0,164);c.scale(r,r);follow(c,0,-54,108,'#E8452F','#FFFDF6');c.restore()}txt(c,'Launching early 2027',0,268,'700 42px Outfit','#6B6258','center');circ(c,8,-290,34,'rgba(10,60,60,.3)');circ(c,0,-300,34,'#1FA36B');circ(c,-10,-310,10,'rgba(255,255,255,.6)');c.restore()}
}};
