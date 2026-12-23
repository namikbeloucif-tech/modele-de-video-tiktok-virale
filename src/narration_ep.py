# Voix + calage des mots pour un épisode : python narration_ep.py <dossier>.
# Ligne de story.json : [id, texte, silence après, temps dansés, voix (5 par défaut)]. Chaque danse (dernier champ = nombre de temps) démarre pile sur un temps de la musique.
import sys,os,math
from voix import *
import re,difflib,unicodedata,hashlib,pickle
from multiprocessing import Pool
EP=sys.argv[1];os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),EP));SR=44100;V=json.load(open("story.json")).get("vitesse",1.1);C="../../out/cache_voix";os.makedirs(C,exist_ok=True);t=r=None
S=json.load(open("story.json"));B=60/S["bpm"]
norm=lambda w:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",w.lower().replace("œ","oe")).encode("ascii","ignore").decode())
def trim(x):
    e=np.convolve(np.abs(x),np.ones(441)/441,"same");k=np.where(e>.006)[0];return x[max(0,k[0]-900):k[-1]+2600]
def dire(l):
    text=l[1];sid=l[4] if len(l)>4 else 5
    global t,r
    f=f"{C}/{hashlib.md5((text+str(V)+("" if sid==5 else f"v{sid}")).encode()).hexdigest()}.pkl"
    if os.path.exists(f):return pickle.load(open(f,"rb"))
    if t is None:t=tts();r=asr()
    best=None
    for k in range(6):
        x,sr=say(t,text,sid,V);x=trim(x);x*=.09/np.sqrt((x[np.abs(x)>.01]**2).mean())
        res=hear(r,np.concatenate([np.zeros(4410,np.float32),x,np.zeros(8820,np.float32)]).astype(np.float32),sr);W=[]
        for tok,ts in zip(res.tokens,res.timestamps):
            if tok.startswith((" ","▁")) or not W:W.append([tok.strip(" ▁"),ts-.1])
            else:W[-1][0]+=tok
        ref=[w for w in text.split() if norm(w)]
        sm=difflib.SequenceMatcher(None,[norm(w) for w in ref],[norm(w[0]) for w in W],autojunk=False)
        if best is None or sm.ratio()>best[0]:best=(sm.ratio(),x,W,ref,sm.get_matching_blocks(),res.text)
        if sm.ratio()>(.97 if k<2 else .88):break
    pickle.dump(best,open(f,"wb"));return best
with Pool(3) as p:VX=p.map(dire,S["lignes"],1)
out=[];n=0;shots=[]
for (id,text,gap,beats,*vx),best in zip(S["lignes"],VX):
    q,x,W,ref,mb,heard=best;d=len(x)/SR;print(id,round(q,2),round(d,2),heard)
    T=[None]*len(ref)
    for a,b,m in mb:
        for j in range(m):T[a+j]=max(0,W[b+j][1])
    if T[0] is None:T[0]=0
    TT=T+[d]
    for i in range(len(ref)):
        if T[i] is None:
            j=i
            while TT[j] is None:j+=1
            for z in range(i,j):T[z]=TT[z]=T[i-1]+(TT[j]-T[i-1])*(z-i+1)/(j-i+1)
    s=n/SR;ve=s+d;end=ve+gap;L=dict(id=id,start=round(s,3),voice_end=round(ve,3),words=[[w,round(s+a,3)] for w,a in zip(ref,T)])
    if vx:L["voix"]=vx[0]
    if beats:end=math.ceil(end/B)*B;L["danse"]=round(end,4);L["temps"]=beats;end+=beats*B
    L["end"]=round(end,4);shots.append(L);m=int(end*SR);out+=[x,np.zeros(m-n-len(x),np.float32)];n=m
os.makedirs("../../out",exist_ok=True);sf.write(f"../../out/voix_{EP}.wav",np.concatenate(out),SR);json.dump(dict(bpm=S["bpm"],plans=shots),open("timeline.json","w"),ensure_ascii=False,indent=0);print("durée",n/SR)
