from voix import *
import re,difflib,unicodedata
EP=sys.argv[1];os.makedirs(f"../out/{EP}",exist_ok=True);t=tts();r=asr();SR=44100
norm=lambda w:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",w.lower().replace("œ","oe")).encode("ascii","ignore").decode())
def trim(x):
    e=np.convolve(np.abs(x),np.ones(441)/441,"same");k=np.where(e>.006)[0];return x[max(0,k[0]-900):k[-1]+2600]
# voix : (locuteur, vitesse, hauteur)
VOIX={'n':(5,1.17,1),'o':(4,.98,1),'s':(4,1.0,1.13),'m':(5,1.08,.88),'w':(4,.98,.93),'p':(7,.95,.95)}
out=[];pos=0.0;shots=[];bad=[]
for id,who,text,gap in json.load(open(f"episodes/{EP}/story.json")):
    best=None
    for k in range(3):
        sid,vit,haut=VOIX[who];x,sr=say(t,text,sid,vit)
        if haut!=1:x=np.interp(np.arange(0,len(x),haut),np.arange(len(x)),x).astype(np.float32)
        x=trim(x);x*=.09/np.sqrt((x[np.abs(x)>.01]**2).mean());res=hear(r,np.concatenate([np.zeros(4410,np.float32),x,np.zeros(8820,np.float32)]).astype(np.float32),sr)
        W=[];
        for tok,ts in zip(res.tokens,res.timestamps):
            if tok.startswith((" ","▁")) or not W: W.append([tok.strip(" ▁"),ts-.1])
            else: W[-1][0]+=tok
        ref=text.split();ref=[w for w in ref if norm(w)]
        sm=difflib.SequenceMatcher(None,[norm(w) for w in ref],[norm(w[0]) for w in W],autojunk=False)
        if best is None or sm.ratio()>best[0]: best=(sm.ratio(),x,W,ref,sm.get_matching_blocks(),res.text)
        if sm.ratio()>.97: break
    q,x,W,ref,mb,heard=best; d=len(x)/SR
    if q<.97: bad.append((id,round(q,2),heard))
    T=[None]*len(ref)
    for a,b,n in mb:
        for j in range(n): T[a+j]=max(0,W[b+j][1])
    if T[0] is None:T[0]=0
    i=0;TT=T+[d]
    while i<len(ref):
        if T[i] is None:
            j=i
            while TT[j] is None:j+=1
            for z in range(i,j):T[z]=TT[z]=T[i-1]+(TT[j]-T[i-1])*(z-i+1)/(j-i+1)
        i+=1
    shots.append(dict(id=id,who=who,start=round(pos,3),voice_end=round(pos+d,3),end=round(pos+d+gap,3),words=[[w,round(pos+a,3)] for w,a in zip(ref,T)]))
    out+=[x,np.zeros(int(gap*SR),np.float32)];pos=sum(map(len,out))/SR
y=np.concatenate(out);sf.write(f"../out/{EP}/voix.wav",y,SR);json.dump(shots,open(f"episodes/{EP}/timeline.json","w"),ensure_ascii=False,indent=0)
print("durée",pos,"peak",np.abs(y).max());print(*bad,sep="\n")
for s in shots:print(s["id"],s["start"],s["end"],[a[1] for a in s["words"]][:12])
