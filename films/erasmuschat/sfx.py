# Sound effects for the Erasmus chat film -> sfx.wav (48 kHz mono)
import wave,numpy as np
S=48000;T=13;r=np.random.default_rng(3);o=np.zeros(int((T+1)*S))
tt=lambda d:np.arange(int(d*S))/S
def put(t,x,v=1):
    i=int(t*S);x=x[:max(0,len(o)-i)];o[i:i+len(x)]+=x*v
def tone(f,d,k=8): t=tt(d);return np.sin(2*np.pi*f*t)*np.exp(-k*t)*np.minimum(1,t*400)
def noise(d,k,lo=1): x=r.standard_normal(int(d*S));x=np.convolve(x,np.ones(lo)/lo,'same')*lo**.5;return x*np.exp(-k*tt(d))
def buzz(d): t=tt(d);return np.sign(np.sin(2*np.pi*150*t))*0.5*np.sin(2*np.pi*150*t)**2*np.minimum(1,t*60)*np.minimum(1,(d-t)*60)
def whoosh(d,up=True): x=noise(d,0,30);env=np.sin(np.pi*tt(d)/d)**2;return x*env
def pop(): t=tt(.12);return np.sin(2*np.pi*(700+2600*t)*t)*np.exp(-t*38)
put(.3,buzz(.3),.35);put(.8,buzz(.25),.35)
for i,f in enumerate((1318,1760)): put(.05+i*.13,tone(f,.6,7),.12)
for a in (.55,1.05): put(a,tone(1568,.4,9),.08)
put(1.95,whoosh(.6),.18);put(9.9,whoosh(.7),.16)
for a in (2.4,3.45,4.3,4.95,5.55,6.2,6.9,7.95,9.25): put(a,pop(),.22)
for j in range(3): put(8.35+j*.12,tone(1046*(1.25**j),.25,12),.09)
for j in range(8): put(8.6+j*.07,tone(1568+j*90,.12,30),.06)
put(9.3,noise(.5,7,8),.25);put(9.3,tone(70,.35,9),.4)
for s in np.arange(9.4,11.5,.05): put(s+r.random()*.04,noise(.02,220),.04)
o=np.clip(o[:T*S],-1,1);w=wave.open('sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((o*32000).astype('<i2').tobytes())
