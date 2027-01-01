# The voice, made with the free Kokoro model (kokoro-onnx, voice af_heart), because ElevenLabs is out of credits until 22 Jan 2027.
# Usage: python voice.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> ; writes vo-raw.mp3
import sys,subprocess,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro(sys.argv[1]+'/kokoro-v1.0.onnx',sys.argv[1]+'/voices-v1.0.bin');R=24000;o=np.zeros(int(10.2*R))
for at,s,sp in [(.05,"Friends in Madrid and Berlin. Where do you meet?",1.1),(3.44,"Naples!",.95),(4.35,"Direct from both.",1.08),(5.58,"Loo-are suggests the places, your group picks.",1.1),(8.1,"Comment your two cities, for part three!",1.1)]:
    x,_=k.create(s,voice='af_heart',speed=sp,lang='en-us',trim=True);x=np.asarray(x).flatten();i=np.where(abs(x)>.01)[0];x=x[max(0,i[0]-300):i[-1]+1500];x=x*(.5/np.sqrt(np.mean(x**2))*.2);a=int(at*R);o[a:a+len(x)]+=x[:len(o)-a];print(s,round(at+len(x)/R,2))
sf.write('/tmp/vo.wav',o,R);subprocess.run('ffmpeg -y -v error -i /tmp/vo.wav -af "acompressor=threshold=-22dB:ratio=2.5:attack=5:release=120,treble=g=2:f=6000" -b:a 192k vo-raw.mp3',shell=True,check=True)
