# Synthesised sound effects per film -> <film>/sfx.wav (48 kHz mono). Usage: python3 lib/sfx.py <film>
import sys,wave,numpy as np
S=48000;r=np.random.default_rng(7);film=sys.argv[1];T={'departures':12,'countdown':11.5,'pause':10.24,'receipt':11.2,'boss':12,'belt':10,'stickers':10.9,'fridge':9,'snowglobe':9.6,'plates':10.8,'foosball':10.7,'pizza':10.2}[film]
o=np.zeros(int((T+1)*S))
def put(t,x,v=1):
    i=int(t*S);x=x[:max(0,len(o)-i)];o[i:i+len(x)]+=x*v
tt=lambda d:np.arange(int(d*S))/S
def tone(f,d,k=8,h=(1,)): t=tt(d);return sum(a*np.sin(2*np.pi*f*(n+1)*t) for n,a in enumerate(h))*np.exp(-k*t)*np.minimum(1,t*400)
def noise(d,k,lo=1): x=r.standard_normal(int(d*S));x=np.convolve(x,np.ones(lo)/lo,'same')*lo**.5;return x*np.exp(-k*tt(d))
def sweep(a,b,d,sq=False): t=tt(d);p=2*np.pi*np.cumsum(a+(b-a)*t/d)/S;return (np.sign(np.sin(p)) if sq else np.sin(p))*np.exp(-3*t/d)
clack=lambda:noise(.03,160,2)*.5+tone(2100+r.random()*700,.03,200)*.4
if film=='departures':
    for i,f in enumerate((784,659,523)): put(.02+i*.16,tone(f,.9,4,(1,.3)),.13)
    for R in range(4):
        for i in range(9):
            for j in range(5+(R*3+i*2)%4): put(3.35+R*.42+i*.045+j*.075,clack(),.10)
    for R in range(4):
        for i in range(9):
            for j in range(5+(R*3+i*2)%4): put(8.15+R*.12+i*.03+j*.075,clack(),.07)
    put(8.15,tone(1047,.9,4,(1,.3)),.14);put(8.3,tone(1568,1.1,3,(1,.2)),.12)
if film=='pause':
    for k in range(32): put(k*.32,noise(.05,90,3),.16);put(k*.32+.13,tone(1500 if k%4 else 2000,.06,60),.14)
if film=='receipt':
    A=[.75,1.5,2.25,3.0,3.7,4.3,5.35,5.8,6.2,6.55,6.9,7.15,7.4,7.6,7.85,8.1]
    for i,a in enumerate(A):
        d=.42 if i<5 else .3
        for j in range(int(d/.022)): put(a+j*.022,noise(.018,120,3)+tone(420,.018,90),.10)
    put(4.75,tone(196,.6,6,(1,.5,.3)),.3);put(4.95,tone(147,.9,4,(1,.5,.3)),.3)
    for i,f in enumerate((1568,2093)): put(8.5+i*.12,tone(f,.8,5,(1,.3)),.14)
if film=='boss':
    for s in (1.15,1.85,2.55,3.25,3.95): put(s,sweep(500,140,.18,1),.10);put(s+.6,sweep(260,720,.16,1),.08)
    put(4.55,sweep(260,760,.18,1),.10);put(4.75,tone(180,.1,30),.3)
    for i,f in enumerate((523,659,784,1047,1319)): put(4.85+i*.07,np.sign(tone(f,.09,1))*.6,.10)
    for s in np.arange(5.35,6.65,.11): put(s,sweep(1700,500,.1,1),.05)
    put(6.7,noise(1.0,4.5,18),.35);put(6.7,sweep(160,40,.7),.5)
    for i,f in enumerate((523,659,784,1047)): put(7.6+i*.09,np.sign(tone(f,.12,1))*.6,.09)
    put(9.3,np.sign(tone(988,.08,1)),.07);put(9.38,np.sign(tone(1319,.35,6)),.07)
whoosh=lambda d:noise(d,0,30)*np.sin(np.pi*tt(d)/d)**2
if film=='belt':
    put(0,tone(98,.25,14),.4);put(0,noise(.06,60,3),.3)
    for i,f in enumerate((784,988)): put(.02+i*.14,tone(f,.6,6,(1,.3)),.10)
    for a in (1.36,1.6,1.84,2.08,2.3): put(a+.42,tone(120,.12,28),.35);put(a+.42,noise(.05,70,4),.18)
    put(4.1,whoosh(.55),.30);put(4.12,tone(1175,.7,5,(1,.3)),.10);put(4.24,tone(1568,.9,4,(1,.2)),.10)
    put(4.45,noise(.35,9,3),.25);put(4.87,tone(90,.25,14),.35);put(6.5,whoosh(.35),.16);put(7.5,sweep(500,1100,.12),.14);put(9.45,whoosh(.5),.26);put(9.93,tone(98,.07,14),.3)
if film=='stickers':
    put(0,noise(.12,30,2),.35);put(0,tone(110,.2,16),.4)
    for j in range(12): put(1.38+j*.028,noise(.03,90,2),.08)
    put(1.72,noise(.4,7,1),.35)
    for a in (2.5,3.55,4.7,6.3): put(a-.02,whoosh(.2),.18);put(a+.17,noise(.07,50,5),.4);put(a+.17,tone(130,.16,20),.45)
    for a in (3.33,4.48,6.08,7.15): put(a,whoosh(.3),.13)
    for i,f in enumerate((1047,1319,1568,2093)): put(7.6+i*.07,tone(f,.8,4,(1,.3)),.10)
    put(10.45,whoosh(.35),.24);put(10.82,tone(110,.08,16),.3)
if film=='fridge':
    click=lambda:noise(.05,130,2)*.6+tone(1500+r.random()*500,.05,70)*.5
    put(0,tone(1319,.5,7,(1,.3)),.14);put(0,click(),.4)
    for b in range(3):
        for i in range(6): put(.05+i*.045+(b+1)*.49,click(),.07)
    for a in (1.72,2.12,2.52): put(a,whoosh(.36),.28);put(a+.34,noise(.04,90,3),.25)
    for j in range(20): put(3.5+j*.025,noise(.03,60,2),.05)
    for j in range(16): put(4.0+j*.028,noise(.02,90,1),.06)
    put(4.55,whoosh(.4),.2)
    for i in range(8): put(5.0+i*.06,click(),.24)
    for i in range(4): put(5.1+i*.13,tone(170,.1,30),.3)
    put(5.4,whoosh(.35),.2);put(5.76,tone(120,.15,20),.35);put(5.76,click(),.4);put(6.6,sweep(500,1100,.12),.14)
    put(8.33,whoosh(.45),.26)
    for i in range(6): put(8.72+i*.04,click(),.2)
if film=='snowglobe':
    glass=lambda f,v=1:tone(f,1.1,5,(1,0,.45,0,.2))*v
    put(0,glass(1568),.14);put(0,noise(.05,80,3),.2)
    for a in (.62,1.8): put(a,whoosh(.2),.12);put(a+.4,tone(120,.16,22),.4);put(a+.4,glass(1318+a*200),.07)
    put(2.62,whoosh(.35),.2);put(2.95,whoosh(.36),.3)
    put(3.27,glass(2093),.26);put(3.27,glass(2637),.2);put(3.27,tone(75,.5,8),.5);put(3.27,noise(1.1,4,3),.2)
    for i in range(9): put(3.4+i*.07,tone(1568*2**((0,4,7,12,16,19,24,28,31)[i]/12)/1.5,.6,7,(1,.2)),.05)
    put(4.25,whoosh(1.1),.16);put(4.55,whoosh(1.1),.16);put(5.3,glass(1760),.08);put(5.6,glass(2093),.08)
    put(4.95,tone(150,.12,24),.3)
    for a in (6.45,6.65): put(a,tone(190,.12,26),.35);put(a,glass(1175+a*20),.07)
    put(7.3,sweep(500,1100,.12),.12);put(8.85,whoosh(.55),.24);put(9.35,glass(1318),.07)
if film=='plates':
    clink=lambda f,v=1:tone(f,.5,9,(1,0,.5,0,.25))*v
    put(0,clink(1760),.16);put(0,tone(110,.2,16),.35);put(0,noise(.05,80,3),.2)
    for a in (2.0,3.1,4.4,4.85): put(a,sweep(420,760,.1),.14);put(a+.03,clink(1400+a*120),.08)
    k=1.4
    while k<5.4: put(k,clink(2100+r.random()*500),.03+.05*(k-1.4)/4);k+=max(.09,.42-.09*(k-1.4))
    put(5.42,sweep(1500,350,.7),.13);put(5.5,noise(.35,9,3),.22);put(5.8,tone(98,.25,14),.4)
    for i,a in enumerate((6.45,6.75,7.05,7.32)): put(a,clink((1047,1319,1568,2093)[i]),.26);put(a,noise(.04,110,2),.3);put(a+.02,tone(160,.1,28),.25)
    for i,f in enumerate((1047,1319,1568,2093)): put(7.8+i*.06,tone(f,.8,4,(1,.3)),.11)
    put(7.8,noise(.5,8,2),.2);put(8.66,whoosh(.25),.16);put(9.0,sweep(500,1100,.12),.12);put(10.1,whoosh(.6),.26);put(10.72,clink(1568),.08)
if film=='foosball':
    knock=lambda v=1:(tone(330+r.random()*60,.09,45,(1,.6,.3))+noise(.09,110,2)*.8+tone(120,.09,40))*v
    for a in (0,.48,.95,1.5,2.14,2.68,3.21,3.75): put(a,knock(),.34)
    put(4.6,knock(.5),.3)
    for a in (2.14,2.68,3.21,3.75): put(a+.02,sweep(420,900,.1),.10)
    for d in (0,.2): put(4.36+d,(np.sin(2*np.pi*2350*tt(.16)+4*np.sin(2*np.pi*38*tt(.16)))*np.minimum(1,tt(.16)*200)*np.minimum(1,(.16-tt(.16))*60)),.11)
    put(4.45,whoosh(.45),.2)
    for i,a in enumerate((4.95,5.12,5.29,5.46,5.63,5.8)): put(a,tone(784*2**(i*2/12),.3,11,(1,.3)),.12);put(a,noise(.03,120,3),.12)
    put(5.98,knock(1.3),.42);put(5.98,whoosh(.45),.3)
    put(6.42,tone(75,.45,9),.55);put(6.42,noise(.5,8,4),.3)
    c=noise(2.2,0,6)*np.minimum(1,tt(2.2)*5)*np.exp(-1.5*tt(2.2))*(1+.35*np.sin(2*np.pi*7*tt(2.2)));put(6.45,c,.10)
    for i,a in enumerate((6.97,7.04,7.11,7.18,7.25)): put(a,sweep(700+i*90,1300+i*90,.07),.07)
    put(8.48,whoosh(.25),.15);put(9.95,whoosh(.55),.24)
    for a in (10.2,10.36,10.5): put(a,knock(.4),.2)
if film=='pizza':
    sq=lambda d:noise(d,0,8)*np.minimum(1,tt(d)*12)*np.minimum(1,(d-tt(d))*12)
    put(0,tone(120,.16,20),.4);put(0,noise(.05,80,3),.3);put(0,sq(.85),.10)
    for j in range(14): put(.04+j*.06,noise(.02,140,2),.10)
    put(.84,whoosh(.4),.26);put(1.0,sweep(300,170,.5),.08);put(1.3,tone(880,.12,26,(1,.3)),.12)
    put(2.75,sweep(170,330,.4),.08);put(3.12,whoosh(.32),.3)
    put(3.4,tone(72,.5,8),.6);put(3.4,noise(.5,8,4),.35)
    for i,f in enumerate((880,1109,1319,1760)): put(3.44+i*.05,tone(f,.8,5,(1,.3)),.08)
    for j in range(14): put(3.46+j*.035,noise(.03,110,2)+tone(1500+r.random()*600,.03,120)*.4,.09)
    for a in (4.3,4.58): put(a,whoosh(.28),.2);put(a+.26,tone(1319 if a<4.5 else 1760,.4,9,(1,.3)),.12)
    put(5.45,whoosh(.35),.24);put(5.8,tone(110,.14,22),.35)
    for i,a in enumerate((6.35,6.49,6.63,6.77)): put(a,sweep(500+i*90,900+i*90,.12),.07);put(a+.29,tone(880*2**((0,4,7,12)[i]/12),.3,11,(1,.3)),.13);put(a+.29,tone(160,.08,35),.25)
    put(7.9,whoosh(.45),.26);put(8.25,sweep(500,1100,.12),.12)
    for j in range(18): put(9.5+j*.026,noise(.05,80,3)+tone(190+r.random()*80,.05,50),.11)
    put(9.75,whoosh(.4),.2);o*=.7
o=np.clip(o[:int(T*S)],-1,1);w=wave.open(f'{film}/sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((o*32000).astype('<i2').tobytes())
