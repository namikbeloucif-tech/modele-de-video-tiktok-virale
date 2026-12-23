from voix import *
from scipy.signal import resample_poly
t=tts();r=asr();print("speakers",t.num_speakers)
txt="Moi, j'ai un gros problème. Je n'ai aucun secret. Mais lundi, catastrophe. L'escalier est fermé."
def f0(x,sr):
    o=[]
    for i in range(0,len(x)-2048,1024):
        w=x[i:i+2048]*np.hanning(2048)
        if np.sqrt((w**2).mean())<.02: continue
        c=np.correlate(w,w,'full')[2047:];a,b=int(sr/400),int(sr/70);k=a+c[a:b].argmax()
        if c[k]>.4*c[0]:o.append(sr/k)
    return np.array(o or [0])
for s in range(t.num_speakers):
    x,sr=say(t,txt,s,1.1); f=f0(x,sr); print(s,round(len(x)/sr,2),"F0",int(np.median(f)),"var",int(f.std()),hear(r,x,sr).text)
