# The foosball cumbia: written note by note, played with the free FluidR3 GM instruments (apt: fluidsynth fluid-soundfont-gm). 5 bars = 10.7 s; the second pass is kept so the tail wraps into the start. Run from this folder.
import mido,subprocess,random
random.seed(4);TB=480;BPM=20/10.7*60;m=mido.MidiFile(ticks_per_beat=TB);ev=[]
def n(ch,p,b,d,v):
    for k in range(3):
        j=random.randint(-5,6);ev.append(((b+20*k)*TB+j+10,mido.Message('note_on',channel=ch,note=p,velocity=max(1,min(127,v+random.randint(-5,5))))));ev.append(((b+20*k+d)*TB+j+10,mido.Message('note_off',channel=ch,note=p,velocity=0)))
G=[(0,33,112,64,20),(1,21,118,46,45),(2,56,90,78,60),(3,57,84,70,60),(4,24,104,30,35),(5,0,104,90,40)] # ch, program, volume, pan, reverb
for ch,pr,vo,pa,re in G: ev+= [(0,mido.Message('program_change',channel=ch,program=pr)),(0,mido.Message('control_change',channel=ch,control=7,value=vo)),(0,mido.Message('control_change',channel=ch,control=10,value=pa)),(0,mido.Message('control_change',channel=ch,control=91,value=re))]
ev+=[(0,mido.Message('control_change',channel=9,control=7,value=108)),(0,mido.Message('control_change',channel=9,control=91,value=25))]
C={'C':(36,[60,64,67]),'F':(41,[60,65,69]),'G':(43,[59,62,67]),'Am':(45,[60,64,69])}
ch=[('C',0),('C',2),('G',4),('G',6),('Am',8),('G',10),('C',12),('F',14),('G',16),('C',18)]
for nm,b in ch: # two beats each
    r,t=C[nm];brk=8<=b<12
    n(0,r,b,.85,108);n(0,r+7 if r<41 else r-5,b+1,.45,96);n(0,r+(4 if nm!='Am' else 3) if r<41 else r,b+1.5,.42,92)
    for q in (.5,1.5):
        for p in t: n(4,p+12,b+q,.18,74)
        if not brk:
            for p in t: n(5,p+12,b+q,.2,70)
for b in range(20):
    brk=8<=b<12
    n(9,74 if b%2==0 else 73,b,.4,92);n(9,73,b+.5,.1,82);n(9,73,b+.75,.1,90)
    if not brk: n(9,36,b,.2,96 if b%2==0 else 76);n(9,56,b,.1,54)
    n(9,64,b+.5 if b%2 else b,.2,84);n(9,63,b+.5,.2,92);n(9,62,b+.25 if b%2 else b+.75,.2,70)
    for q in (0,.25,.5,.75): n(9,70,b+q,.1,46+18*(q==.5))
    if b%2: n(9,39,b,.1,58)
# accordion hook, doubled a third above
A=[(0,72),(.5,76),(.75,79),(1.5,79),(2,81),(2.5,79),(3,76),(3.5,72),(4,74),(4.5,71),(4.75,74),(5.5,79),(6,77),(6.5,74),(7,71),(7.5,67)]
A+=[(12,84),(12.5,79),(12.75,84),(13.5,88),(14,86),(14.5,84),(15,81),(15.5,84),(16,83),(16.5,79),(16.75,83),(17.5,86),(18,84),(18.75,79),(19,76),(19.5,79)]
S=[60,62,64,65,67,69,71,72,74,76,77,79,81,83,84,86,88,89,91,93]
for i,(b,p) in enumerate(A):
    d=.22 if i%3 else .4;n(1,p,b,d,98);n(1,S[S.index(p)-2],b,d,80)
for b in (3.5,3.75,7.5,7.75):
    for c_,p in ((2,79 if b<4 else 77),(3,76 if b<4 else 74)): n(c_,p,b,.18,104)
# the vote: a climb, one step per vote
for i,p in enumerate((69,71,72,74,76,77)):
    n(2,p,9.25+i*.32,.22,84+i*5);n(3,p-(3 if i%2 else 4),9.25+i*.32,.22,74+i*5)
for i in range(8): n(9,65 if i%2 else 66,11+i*.125,.1,70+i*7)
# goal
n(9,49,12,1.5,112);n(9,57,0,1.2,80)
for b,d,p,q in ((12,.45,84,79),(12.5,.2,84,79),(12.75,.2,84,79),(13,.9,88,84),(14,.3,86,81),(14.5,.3,84,81),(15,.7,81,77),(17,.2,83,79),(17.5,.2,86,83),(18,.9,84,79)): n(2,p,b,d,112);n(3,q,b,d,98)
tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=round(60e6/BPM)));last=0
for t,e in sorted(ev,key=lambda x:(x[0],x[1].type!='note_off')):
    t=int(t);tr.append(e.copy(time=t-last));last=t
m.save('/tmp/foos.mid')
subprocess.run('fluidsynth -ni -g 0.22 -r 48000 -F /tmp/foos.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 /tmp/foos.mid && ffmpeg -y -v error -ss 10.7 -t 10.75 -i /tmp/foos.wav -af "equalizer=f=90:t=q:w=1:g=2,equalizer=f=350:t=q:w=1:g=-2,treble=g=2:f=7000,acompressor=threshold=-20dB:ratio=2:attack=15:release=150,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -b:a 256k music.mp3',shell=True,check=True,stdout=subprocess.DEVNULL)
