from voix import *
import re,difflib,unicodedata
EP=sys.argv[1];os.makedirs(f"../out/{EP}",exist_ok=True);t=tts();r=asr();r2=asr2();SR=44100
norm=lambda w:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",w.lower().replace("œ","oe")).encode("ascii","ignore").decode())
def trim(x):
    e=np.convolve(np.abs(x),np.ones(441)/441,"same");k=np.where(e>.006)[0];return x[max(0,k[0]-900):k[-1]+2600]
# voix : (locuteur, vitesse, hauteur)
VOIX={'n':(5,1.17,1),'o':(4,.98,1),'s':(4,1.0,1.13),'m':(5,1.08,.88),'w':(4,.98,.93),'p':(7,.95,.95),'d':(9,1.0,1),'c':(8,1.08,1.12),'l':(1,1.1,1),'h':(5,1.05,1),'t':(8,1.08,1.05),'j':(7,1.1,1.04),'u':(1,1.05,1.06),'q':(1,1.08,1),'x':(9,1.0,.76)}
VOIX.update({'h':(5,1.05,1.0),'t':(8,1.08,1.05),'j':(7,1.12,1.04),'u':(1,1.05,1.06),'g':(9,.9,.8)} if LG=='en' else {})
GARDE=[z for z in os.environ.get("SEULEMENT","").split(",") if z];ANC={}
if GARDE:
    ANC={l["id"]:l for l in json.load(open(f"episodes/{EP}/timeline.json"))};VX=sf.read(f"../out/{EP}/voix.wav",dtype="float32")[0]
out=[];pos=0.0;shots=[];bad=[]
PRISES=int(os.environ.get('PRISES',10))
for id,who,text,gap,*alt in json.load(open(f"episodes/{EP}/story.json")):
    if GARDE and id not in GARDE and id in ANC:  # SEULEMENT=a,b : ne refait que ces lignes
        o=ANC[id];x=VX[int(round(o["start"]*SR)):int(round(o["voice_end"]*SR))];d=len(x)/SR
        shots.append(dict(id=id,who=who,start=round(pos,3),voice_end=round(pos+d,3),end=round(pos+d+gap,3),words=[[w,round(pos+a-o["start"],3)] for w,a in o["words"]]))
        out+=[x,np.zeros(int(gap*SR),np.float32)];pos=sum(map(len,out))/SR;continue
    best=None
    dire=alt[0] if alt else text;cible=phon(text)
    for k in range(PRISES):
        sid,vit,haut=VOIX[who];x,sr=say(t,dire,sid,vit)
        if haut!=1:x=np.interp(np.arange(0,len(x),haut),np.arange(len(x)),x).astype(np.float32)
        x=trim(x);x*=.09/np.sqrt((x[np.abs(x)>.01]**2).mean());res=hear(r,np.concatenate([np.zeros(4410,np.float32),x,np.zeros(8820,np.float32)]).astype(np.float32),sr)
        W=[];
        for tok,ts in zip(res.tokens,res.timestamps):
            if tok.startswith((" ","▁")) or not W: W.append([tok.strip(" ▁"),ts-.1])
            else: W[-1][0]+=tok
        ref=text.split();ref=[w for w in ref if norm(w)]
        sm=difflib.SequenceMatcher(None,[norm(w) for w in ref],[norm(w[0]) for w in W],autojunk=False)
        # note = accord des sons entre le texte voulu et ce que chaque système entend
        note=lambda h:difflib.SequenceMatcher(None,cible,phon(h),autojunk=False).ratio()
        q1=note(res.text);h2=hear(r2,np.concatenate([np.zeros(8820,np.float32),x,np.zeros(22050,np.float32)]).astype(np.float32),sr).text if q1>.9 or k==PRISES-1 else "";q2=note(h2) if h2 else 0
        q=min(q1,q2)+.1*(q1+q2)/2
        if best is None or q>best[0]: best=(q,x,W,ref,sm.get_matching_blocks(),f"{q1:.2f} {res.text} | {q2:.2f} {h2} | prise {k+1}")
        if q1>.985 and q2>.985: break
    q,x,W,ref,mb,heard=best; d=len(x)/SR
    if q<1.083: bad.append((id,round(q,2),heard))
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
