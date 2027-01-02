# Marching drumline + crowd for the cheer film, all synthesised (no AI audio). python3 cheer/mix.py out.wav
import sys,wave,numpy as np
S=48000;T=10.2;r=np.random.default_rng(11);o=np.zeros((int((T+1)*S),2))
tt=lambda d:np.arange(int(d*S))/S
def put(t,x,v=1,pan=0):
    i=int(t*S);x=x[:max(0,len(o)-i)]*v;o[i:i+len(x),0]+=x*(1-pan)**.5;o[i:i+len(x),1]+=x*(1+pan)**.5
def noise(d,k): return r.standard_normal(int(d*S))*np.exp(-k*tt(d))
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/S);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
def kick(): t=tt(.35);return np.sin(2*np.pi*np.cumsum(55+90*np.exp(-t*30))/S)*np.exp(-t*9)
def snare(a=1): t=tt(.22);return (bp(noise(.22,22),1500,9000)*.8+np.sin(2*np.pi*190*t)*np.exp(-t*40)*.6)*a
def tenor(f): t=tt(.3);return np.sin(2*np.pi*f*t)*np.exp(-t*14)+bp(noise(.3,40),300,2500)*.2
def cym(d=1.4): return bp(noise(d,3),4000,16000)
B=60/116 # beat
# pattern until the logo beat (8.25 s)
n=int(8.25/B*4)
for k in range(n):
    t=k*B/4;bar=(k//16)
    if k%4==0: put(t,kick(),.55)
    if k%8==4: put(t,snare(),.5)
    if k%2==1: put(t,snare(.35),.35,.3)
    if k%16 in (10,11,14): put(t,tenor([330,262,220][k%3]),.28,-.4)
# rolls into each new sign
for s in (4.2,6.35,7.9):
    for j in range(14): put(s+j*.022,snare(.5),.18+.02*j,.2)
for s in (0.0,4.55,6.7,8.25): put(s,cym(),.22)
for s in (.55,.85,1.15): put(s,tenor(392),.3,.5)
# crowd cheer: band-passed noise swells
def crowd(d): x=bp(r.standard_normal(int(d*S)),350,3200);t=tt(d);return x*np.minimum(1,t/.25)*np.exp(-t*1.2)
put(4.55,crowd(2.2),.35,-.2);put(4.6,crowd(2.2),.3,.3);put(6.7,crowd(1.8),.3)
# whistle at the cheer
t=tt(.5);put(4.7,np.sin(2*np.pi*(2900+120*np.sin(2*np.pi*28*t))*t)*np.minimum(1,t*30)*np.exp(-t*3),.08,.4)
# logo beat: final hit + soft tail
put(8.25,kick(),.7);put(8.25,snare(1),.5)
o=o[:int(T*S)];o/=np.max(np.abs(o))*1.05
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((o*32000).astype('<i2').tobytes())
