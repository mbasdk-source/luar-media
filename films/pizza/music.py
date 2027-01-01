# The pizza tarantella: our own tune, written note by note and played with the free FluidR3 GM instruments (apt: fluidsynth fluid-soundfont-gm). 12 bars of 6/8 = 10.2 s; the second pass is kept so the tail wraps into the start. Run from this folder.
import mido,subprocess,random
random.seed(6);T=10.2;TB=480;m=mido.MidiFile(ticks_per_beat=TB);ev=[];E=TB//2 # E = one eighth; 72 eighths a pass
BPM=36/T*60
M=lambda *a,**k:mido.Message(*a,**k)
def n(ch,p,e,d,v):
    for k in range(3):
        j=random.randint(-4,5)+10;ev.append(((e+72*k)*E+j,M('note_on',channel=ch,note=p,velocity=max(1,min(127,v+random.randint(-5,5))))));ev.append(((e+72*k+d)*E+j,M('note_off',channel=ch,note=p,velocity=0)))
for ch,pr,vo,pa,re in [(0,32,112,64,15),(1,25,112,78,35),(2,21,92,44,40),(3,24,92,30,30),(4,73,84,64,55)]: ev+=[(0,M('program_change',channel=ch,program=pr)),(0,M('control_change',channel=ch,control=7,value=vo)),(0,M('control_change',channel=ch,control=10,value=pa)),(0,M('control_change',channel=ch,control=91,value=re))]
ev+=[(0,M('control_change',channel=9,control=7,value=104)),(0,M('control_change',channel=9,control=91,value=25))]
C={'Am':(45,[57,60,64]),'Dm':(50,[57,62,65]),'E':(40,[56,59,64]),'A':(45,[57,61,64]),'D':(50,[57,62,66])}
B=['Am','E','Am','E','A','D','A','E','A','D','E','Am'] # minor question, then Naples lands in A major on bar 5 (3.4 s)
for b,nm in enumerate(B):
    r,t=C[nm];e=b*6
    n(0,r,e,1.6,110);n(0,r+7 if r<45 else r-5,e+3,1.4,98)
    for q in (1,2,4,5):
        if b==3 and q>3: continue
        for p in t: n(3,p+12,e+q,.5,74)
    n(9,36,e,.5,100);n(9,36,e+3,.5,70)
    for q in range(6): n(9,54,e+q,.3,92 if q%3==0 else 62)
    if b>=4:
        n(9,39,e+3,.3,76)
        for q in (1,2,4,5): n(9,70,e+q,.2,50)
# mandolin: fast double strokes on every melody note
ME=[(0,76,2),(2,74,1),(3,72,2),(5,74,1),(6,71,2),(8,72,1),(9,74,2),(11,71,1),(12,72,2),(14,74,1),(15,76,2),(17,77,1),(18,76,3),(21,74,1),(22,73,1),(23,71,1),
 (24,81,3),(27,76,2),(29,78,1),(30,78,2),(32,76,1),(33,74,3),(36,73,2),(38,74,1),(39,76,3),(42,71,2),(44,73,1),(45,74,2),(47,76,1),
 (48,81,2),(50,80,1),(51,81,2),(53,83,1),(54,85,2),(56,83,1),(57,81,2),(59,78,1),(60,80,2),(62,78,1),(63,76,2),(65,74,1),(66,72,2),(68,71,1),(69,69,2),(71,71,1)]
SC=[64,66,68,69,71,73,74,76,78,80,81,83,85]
for e,p,d in ME:
    k=0
    while k<d-.01: n(1,p,e+k,.45,104 if k==0 else 74);n(1,p-12,e+k,.4,58);k+=.5
    if e>=24 and e<66:
        q=SC[SC.index(p)-2] if p in SC else p-3;n(2,p,e,d*.9,90);n(2,q,e,d*.9,76)
    if 48<=e<60: n(4,p+12 if p<84 else p,e,d*.85,84)
for p in (57,61,64,69): n(2,p,24,2.4,96)
n(9,49,24,3,110);n(9,49,0,2,80)
for i in range(6): n(9,38,21+i*.5,.3,52+i*9)
tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=round(60e6/BPM)));last=0
for t,e in sorted(ev,key=lambda x:(x[0],x[1].type!='note_off')): t=int(t);tr.append(e.copy(time=t-last));last=t
m.save('/tmp/pizza.mid')
subprocess.run('fluidsynth -ni -g 0.22 -r 48000 -F /tmp/pizza.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 /tmp/pizza.mid && ffmpeg -y -v error -ss 10.2 -t 10.25 -i /tmp/pizza.wav -af "equalizer=f=90:t=q:w=1:g=2,equalizer=f=350:t=q:w=1:g=-2,treble=g=2:f=7000,acompressor=threshold=-20dB:ratio=2:attack=15:release=150,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -b:a 256k music.mp3',shell=True,check=True,stdout=subprocess.DEVNULL)
