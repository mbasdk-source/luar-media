# Synthesised sound effects per film -> <film>/sfx.wav (48 kHz mono). Usage: python3 lib/sfx.py <film>
import sys,wave,numpy as np
S=48000;r=np.random.default_rng(7);film=sys.argv[1];T={'departures':12,'countdown':11.5,'pause':10.24,'receipt':11.2,'boss':12}[film]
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
if film=='countdown':
    for c in (1.42,2.45,4.15,5.5): put(c-.06,noise(.22,14,6),.10);put(c+.04,tone(90,.25,16),.45)
    for f in (2637,3136,3520): put(.36,tone(f,.7,7),.07)
    for s in (0,.35,.6,1,1.35,1.75,2.2,2.5,2.95): put(7.5+s,noise(.9,5,24),.22);put(7.5+s,tone(60,.4,9),.35)
    for s in np.arange(7.8,10.6,.05): put(s+r.random()*.04,noise(.02,220),.05)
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
o=np.clip(o[:int(T*S)],-1,1);w=wave.open(f'{film}/sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((o*32000).astype('<i2').tobytes())
