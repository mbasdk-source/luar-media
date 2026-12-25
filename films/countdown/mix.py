"""python3 countdown/mix.py lara|drew out.wav  (run from films/)
Voice-over phrases on the scene cuts, over the same track with bars repeated to fit 15 s, plus fireworks at midnight."""
import subprocess,sys,wave,numpy as np
S=48000;T=15  # the film is cut at 14.8 s, under the Reel limit
who,dst=sys.argv[1:3]
def load(f,ch):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(S),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,'f4').reshape(-1,ch).astype('f8')
db=lambda x:10**(x/20)
# (rough start of the phrase in the take, place in the film); the cut is made at the quietest spot near the start
P={'lara':[(0,.05),(3.24,3.12),(4.22,4.53),(5.64,6.03),(6.52,7.45),(8.75,9.85),(10.96,12.05)],
   'drew':[(0,.05),(3.16,3.10),(4.12,4.53),(5.72,6.12),(6.70,7.45),(9.08,9.85),(11.28,12.05)]}[who]
v=load(f'countdown/vo-{who}.mp3',1)[:,0];w=int(.02*S);e=np.sqrt(np.convolve(v*v,np.ones(w)/w,'same'))
cut=[0]+[int(a*S-.14*S)+int(np.argmin(e[int(a*S-.14*S):int(a*S+.14*S)])) for a,_ in P[1:]]+[len(v)]
vo=np.zeros(T*S);f=int(.008*S);prev=0
for i,(a,at) in enumerate(P):
    x=v[cut[i]:cut[i+1]].copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f)
    on=np.nonzero(abs(x)>.02)[0];x=x[max(0,on[0]-f):on[-1]+int(.12*S)]
    j=int(at*S);x=x[:T*S-j];print(who,f'phrase {i}: {at:.2f}-{at+len(x)/S:.2f}',f'gap {at-prev:.2f}');prev=at+len(x)/S;vo[j:j+len(x)]+=x
vo*=db(-17)/np.sqrt(np.mean(vo[abs(vo)>.01]**2))
# music: bars are 1.5 s; joins sit 20 ms before the bar line
m=load('countdown/music.mp3',2);c=int(.012*S);mu=np.zeros((T*S+S*2,2));pos=0
for a,b in [(0,3),(1.5,6),(6,9),(6,12)]:
    i,j=max(0,int((a-.02)*S)),int((b-.02)*S);x=m[i:j+c].copy()
    if a: x[:c]*=np.linspace(0,1,c)[:,None]
    x[-c:]*=np.linspace(1,0,c)[:,None];mu[pos:pos+len(x)]+=x;pos+=j-i
mu=mu[:T*S];t=np.arange(T*S)/S;g=np.where(t<7.48,db(4),db(-3))
active=(np.convolve(abs(vo),np.ones(int(.25*S))/int(.25*S),'same')>.004).astype(float)
k=int(.16*S);g=g*db(-9*np.convolve(active,np.ones(k)/k,'same'))
g*=np.clip((14.8-t)/.6,0,1);mu*=g[:,None]
fw=load('countdown/fireworks.mp3',2);out=mu+vo[:,None]
for at,d in ((10.45,-9),(12.0,-15)):
    i=int(at*S);x=fw[:T*S-i];out[i:i+len(x)]+=x*db(d)
print('voice over music dB',[round(20*np.log10(np.sqrt(np.mean(vo[int(a*S):int(b*S)]**2))/np.sqrt(np.mean(mu[int(a*S):int(b*S)]**2))),1) for a,b in ((0,3),(4.5,6),(7.5,9.4),(9.9,11.5),(12,14))])
w=wave.open(dst,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((np.clip(out*.7,-1,1)*32767).astype('<i2').tobytes())
