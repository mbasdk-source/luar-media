// Pixel-art boss fight: four friends in four cities against the final boss, The Calendar. Drawn on a 270x480 grid, scaled 4x.
const P=document.createElement('canvas');P.width=270;P.height=480;const g=P.getContext('2d');
const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),w,h)};
const T8=(c,s,x,y,sz,f,al='center',sh='#000')=>{c.font=`400 ${sz*4}px "Press Start 2P"`;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=sh;c.fillText(s,x*4+sz*.5,y*4+sz*.5);c.fillStyle=f;c.fillText(s,x*4,y*4)};
const HERO=[['NYC','#FF4D6D','#F2C39B','#5A2E1A'],['TOR','#4DD0FF','#7A4B2B','#1A1A1A'],['CHI','#FFD23F','#E3A57A','#C8571B'],['HOU','#7CFF6B','#4F2E1C','#2B1B3D']];
function hero(i,x,y,t,jump){const[,s,k,h]=HERO[i];const st=Math.floor(t*8+i)%2;g.save();g.translate(x-9,y-jump);g.scale(2,2);x=0;y=0;R(x+3,y-32,12,4,h);R(x+2,y-29,14,5,h);R(x+3,y-26,12,9,k);R(x+10,y-23,2,3,'#000');R(x+2,y-17,14,10,s);R(x,y-16,3,7,k);R(x+15,y-16,3,7,k);if(jump>0||st){R(x+3,y-7,4,7,'#2A2F5B');R(x+11,y-7,4,5,'#2A2F5B')}else{R(x+3,y-7,4,5,'#2A2F5B');R(x+11,y-7,4,7,'#2A2F5B')}g.restore()}
function boss(x,y,t,hurt,mad){const b=hurt?'#fff':'#F4F1E8';R(x-52,y-50,104,104,'#000');R(x-50,y-48,100,100,b);R(x-50,y-48,100,22,hurt?'#fff':'#E4312B');[-32,24].forEach(q=>{R(x+q,y-58,8,18,'#000');R(x+q+2,y-56,4,14,'#C9CCD6')});
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){R(x-42+i*18,y+22+j*10,12,6,(i+j*5)%4==1?'#F4B6A8':'#D9D3C3')}
 poly(g,[[x-36,y-18],[x-10,y-6],[x-10,y-1],[x-36,y-12]],'#000');poly(g,[[x+36,y-18],[x+10,y-6],[x+10,y-1],[x+36,y-12]],'#000');R(x-30,y-10,14,12,'#000');R(x+16,y-10,14,12,'#000');const e=Math.round(Math.sin(t*3)*3);R(x-25+e,y-6,5,6,'#FF3B30');R(x+20+e,y-6,5,6,'#FF3B30');R(x-20,y+8,40,mad?12:8,'#000');for(let i=0;i<5;i++)R(x-18+i*8,y+8,4,4,'#fff');
 const a=Math.sin(t*6)*5;R(x-68,y-6+a,18,10,'#000');R(x-66,y-4+a,16,6,b);R(x+50,y-6-a,18,10,'#000');R(x+50,y-4-a,16,6,b)}
function moon(x,y,s){R(x-s/2-1,y-s/2-1,s+2,s+2,'#000');R(x-s/2,y-s/2,s,s/2,'#D6E8F2');R(x-s/2,y,s,s/2,'#F9DCCB');const u=s/16;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(i*i+j*j<=34&&(i-3)*(i-3)+(j+2)*(j+2)>22)R(x+i*u,y+j*u,Math.ceil(u),Math.ceil(u),'#3F3931')}
const SHOT=[['BUSY!',1.15],['WORK!',1.85],['MAYBE?',2.55],['NEXT ONE?',3.25],['NOT MAY!',3.95]];
window.FILM={T:12,fonts:['400 32px "Press Start 2P"'],draw(c,t){
 const KO=6.7,win_=t>=KO+.9;g.imageSmoothingEnabled=false;
 if(!win_){R(0,0,270,480,'#1A1036');for(let i=0;i<50;i++)R(rnd(i)*270,(rnd(i+60)*330+t*8)%330,rnd(i+9)>.7?2:1,1,'#7C6BD0');for(let i=0;i<10;i++){const h=40+rnd(i+20)*70;R(i*28-4,360-h,24,h,'#2B1C57');for(let j=0;j<h/12-1;j++)if(rnd(i*9+j)>.5)R(i*28+2+(j%2)*8,366-h+j*12,4,5,'#FFD66B')}R(0,360,270,120,'#3B2A7A');for(let y=0;y<8;y++)for(let x=0;x<18;x++){R(x*16+(y%2)*8-8,364+y*15,14,12,'#4C39A0')}}
 else{R(0,0,270,480,'#19B5A5');R(196,120,40,40,'#FFE066');for(let i=0;i<6;i++)R(38+i*17,330-i*20,194-i*34,20,i%2?'#D9622B':'#EE8130');R(120,226,30,124,'#B84A1E');R(0,350,270,130,'#F7C873');for(let i=0;i<30;i++)R(rnd(i)*270,356+rnd(i+30)*110,6,2,'#DDA44F');for(let i=0;i<9;i++)poly(g,[[i*32,96],[i*32+28,96],[i*32+28,116],[i*32+21,112],[i*32+14,118],[i*32+7,112],[i*32,116]],['#FF4F81','#FFD23F','#3D5AFE','#FF7A00'][i%4]);[[18,1],[246,1]].forEach(([x])=>{R(x,290,10,62,'#1E6B45');R(x-10,304,10,6,'#1E6B45');R(x-10,294,6,12,'#1E6B45');R(x+10,314,10,6,'#1E6B45');R(x+14,300,6,16,'#1E6B45')})}
 const pw=prog(t,4.6,.5),fire=t>5.35&&t<KO,hurt=fire&&Math.floor(t*6)%2;
 // boss
 const bx=135+(fire?Math.sin(t*60)*3:Math.sin(t*2)*10),by=178+Math.sin(t*3)*4;
 if(t<KO)boss(bx,by,t,hurt,t>.9&&t<4.6);
 else if(!win_){const p=prog(t,KO,.9);for(let i=0;i<110;i++){const a=rnd(i)*TAU,r=(30+rnd(i+5)*190)*out(p);R(135+Math.cos(a)*r,178+Math.sin(a)*r+p*p*70,5,5,['#E4312B','#F4F1E8','#FFD23F','#FF8A3D'][i%4])}}
 // projectiles
 SHOT.forEach(([w,s],i)=>{const p=prog(t,s,.85);if(p>0&&p<1){const x=lerp(135,40+((i*2+1)%4)*62,p),y=lerp(215,345,p);const wd=w.length*12+10;R(x-wd/2-1,y-16,wd+2,23,'#000');R(x-wd/2,y-15,wd,21,'#FF3B6B')}});
 const hx=i=>27+i*62;const J=i=>{if(win_)return Math.abs(Math.sin((t-KO)*6+i*.7))*26;if(t>4.55&&t<4.95&&i==1)return Math.sin(prog(t,4.55,.4)*Math.PI)*16;let j=0;SHOT.forEach(([,s],k)=>{if((k*2+1)%4==i){const p=prog(t,s+.55,.45);if(p>0&&p<1)j=Math.sin(p*Math.PI)*26}});return j};
 // power-up
 if(t>4.2&&t<5.6){const y=332-pw*0;R(87,300,26,26,'#000');R(88,301,24,24,t<4.75?'#FFB800':'#8A6A2A');if(t>=4.75)moon(100,lerp(296,268,out(prog(t,4.75,.3))),30)}
 for(let i=0;i<4;i++){if(fire){const n=Math.floor(t*8)%3;R(hx(i)+7,240,5,100,['#fff','#8CF5FF','#FFE27A'][n]);R(hx(i)+3,232,12,8,'#fff')}if(t>=5.1&&!win_)R(hx(i)-2,360-0,22,0,'#fff');hero(i,hx(i),408,t,J(i));if(t>5.05&&t<KO){g.strokeStyle='#8CF5FF';g.lineWidth=2;g.strokeRect(hx(i)-13,338,44,74)}}
 if(win_)for(let i=0;i<40;i++)R((rnd(i)*270+Math.sin(t*3+i)*8)|0,(rnd(i+70)*480+t*70)%480,4,4,['#FF4F81','#FFD23F','#fff','#3D5AFE'][i%4]);
 c.imageSmoothingEnabled=false;c.drawImage(P,0,0,W,H);
 for(let y=0;y<H;y+=8){c.fillStyle='rgba(0,0,0,.10)';c.fillRect(0,y,W,3)}
 // type
 if(t<KO){T8(c,'FINAL BOSS:',135,66,16,'#FFD23F');T8(c,'PICKING A DATE',135,88,16,'#FFFFFF');R;c.fillStyle='#000';c.fillRect(35*4,98*4,200*4,12*4);const hp=t<5.35?1-.0*t:1-prog(t,5.35,KO-5.35);c.fillStyle=hp>.4?'#FF3B30':'#FFD23F';c.fillRect(37*4,100*4,Math.floor(196*hp/4)*16,8*4)}
 if(t<9.3){tile(c,330,124,56);T8(c,HANDLE.toUpperCase(),101,43,11,'#fff','left')}
 HERO.forEach((h,i)=>T8(c,h[0],hx(i)+9,432,12,'#fff'));
 SHOT.forEach(([w,s],i)=>{const p=prog(t,s,.85);if(p>0&&p<1)T8(c,w,Math.round(lerp(135,40+((i*2+1)%4)*62,p)),Math.round(lerp(215,345,p)),12,'#fff')});
 if(t>4.95&&t<KO){c.fillStyle='#000';c.fillRect(0,284*4,W,28*4);T8(c,'LUAR POWER-UP!',135,306,16,'#8CF5FF')}
 if(t>=KO&&!win_)T8(c,'K.O.!',135,200,40,'#FFD23F');
 if(win_&&t<9.3){T8(c,'DATE FOUND!',135,66,16,'#FFFFFF');T8(c,'JUN 11-13',135,88,16,'#FFE066');if(t>KO+1.5){T8(c,'NEXT LEVEL:',135,200,16,'#fff');T8(c,'MEXICO CITY',135,222,16,'#FFE066')}}
 if(t>=9.3){c.fillStyle='rgba(26,16,54,.93)';c.fillRect(60,240,960,1060);tile(c,430,284,220);T8(c,'LUAR',135,160,24,'#fff');T8(c,'FINDS THE DATE',135,184,16,'#FFE066');T8(c,'YOU’RE ALL FREE',135,204,14,'#FFE066');
  c.fillStyle='#000';c.fillRect(100,872,880,248);c.fillStyle='#FF4D6D';c.fillRect(108,880,864,232);T8(c,'FOLLOW',135,244,18,'#fff');T8(c,HANDLE.toUpperCase(),135,270,16,'#fff');T8(c,'START: EARLY 2027',135,304,12,'#8CF5FF')}
}};
