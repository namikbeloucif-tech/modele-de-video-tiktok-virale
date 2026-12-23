# Instruments, bruitages et mixage communs (à lancer via episodes/<ep>/son.py)
import numpy as np,json,sys,os,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
EP=os.path.basename(os.path.dirname(os.path.abspath(sys.argv[0])));SR=44100;TL=json.load(open(f"episodes/{EP}/timeline.json"));L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR)
rg=np.random.default_rng(4);mus=np.zeros((N,2));fx=np.zeros((N,2))
s=lambda i:L[i]["start"];w=lambda i,k:L[i]["words"][k][1];v=lambda i:L[i]["voice_end"]
T=lambda d:np.arange(int(d*SR))/SR
def put(b,x,t,g=1,pan=0):
    i=int(t*SR);
    if i<0 or i>=N:return
    n=min(len(x),N-i);b[i:i+n,0]+=x[:n]*g*(1-max(0,pan));b[i:i+n,1]+=x[:n]*g*(1+min(0,pan))
f=lambda m:440*2**((m-69)/12)
def filt(x,lo,hi):return sosfilt(butter(2,[lo,hi],"band",fs=SR,output="sos"),x)
def marimba(m,d=.5):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*4*f(m)*t)*np.exp(-t*25))*np.exp(-t*9)*np.minimum(1,t*600)
def piano(m,d=2.2):t=T(d);return sum(np.sin(2*np.pi*f(m)*k*t*(1+.0003*k*k))*np.exp(-t*(1.6+k*.9))/k**1.3 for k in range(1,7))*np.minimum(1,t*300)
def bass(m,d=.35):t=T(d);return np.tanh(1.6*np.sin(2*np.pi*f(m)*t))*np.exp(-t*5)*np.minimum(1,t*300)
def pad(ms,d):
    t=T(d);x=sum(np.sin(2*np.pi*f(m)*(1+q)*t+q*999)+.3*np.sin(4*np.pi*f(m)*(1+q)*t) for m in ms for q in(-.002,.002));return x*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)/len(ms)
def hat():t=T(.05);return filt(rg.normal(size=len(t)),6000,14000)*np.exp(-t*90)
def kick():t=T(.22);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*30))))*np.exp(-t*14)
def clap():t=T(.16);return filt(rg.normal(size=len(t)),900,4500)*np.exp(-t*28)
B=60/112
A=[(57,60,64),(53,57,60),(60,64,67),(55,59,62)]   # Am F C G
def groove(a,b,dr=1,g=1,pr=A,up=0,arp=(0,2,1,2,0,1,2,1)):
    t=a;k=0
    while t<b-.05:
        c=pr[(k//8)%4]
        put(mus,marimba(c[arp[k%8]]+12+up),t,.16*g,(-1)**k*.25)
        if k%8 in(0,3,6):put(mus,bass(c[0]-24+up),t,.22*g)
        if dr:
            if k%4==0:put(mus,kick(),t,.4*dr)
            if k%8==4:put(mus,clap(),t,.16*dr)
            if k%2:put(mus,hat(),t,.1*dr,.2)
        t+=B/2;k+=1
# bruitages
def ding(m=84):t=T(1.3);return (np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*3.6)
def whoosh(d=.5,up=1):
    t=T(d);n=rg.normal(size=len(t));p=t/d;e=np.sin(np.pi*p)**1.5;lo=filt(n,250,900);hi=filt(n,1500,5000);p=p if up else 1-p;return(lo*(1-p)+hi*p*1.4)*e
def boom():t=T(1.5);return np.tanh(2.5*(np.sin(2*np.pi*(38*t+7*(1-np.exp(-t*14))))*np.exp(-t*3.5)+.5*filt(rg.normal(size=len(t)),80,1800)*np.exp(-t*5)))
def thud():t=T(.5);return np.tanh(2*(np.sin(2*np.pi*(55*t+4*(1-np.exp(-t*25))))*np.exp(-t*9)+.3*filt(rg.normal(size=len(t)),200,2500)*np.exp(-t*22)))
def buzz(d=.5):t=T(d);return np.tanh(3*np.sin(2*np.pi*110*t)+2*np.sin(2*np.pi*116*t))*np.minimum(1,(d-t)*20)
def fall(d=1):t=T(d);return np.sin(2*np.pi*np.cumsum(900*np.exp(-t*1.9))/SR)*np.minimum(1,(d-t)*8)*.8
def rise(d=1):t=T(d);return np.sin(2*np.pi*np.cumsum(260*np.exp(t/d*1.4))/SR)*np.minimum(1,t*8)*np.minimum(1,(d-t)*20)*.6
def rumble(d):t=T(d);return filt(rg.normal(size=len(t)),35,160)*np.minimum(1,t*3)*np.minimum(1,(d-t)*6)*3
def pop(p=1):t=T(.09);return np.sin(2*np.pi*(380*p*t+900*p*t*t*5))*np.exp(-t*30)
def shimmer():
    x=np.zeros(int(1.4*SR))
    for i,m in enumerate([84,88,91,96,100,103]):a=ding(m)[:int(.8*SR)];o=int(i*.06*SR);x[o:o+len(a)]+=a*.4
    return x
def step():t=T(.08);return filt(rg.normal(size=len(t)),150,900)*np.exp(-t*60)*2
P=lambda x,t,g,p=0:put(fx,x,t,g,p)
def mixer(mus_g=.52,fx_g=.72,mur=()):
    vo,_=sf.read(f"../out/{EP}/voix.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
    vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
    for l in TL:  # écho et grain grave pour les voix qui sortent des murs
        if l["who"] in mur:
            a,b=int(l["start"]*SR),min(N,int(l["end"]*SR));x=vo[a:b].copy();y=x.copy()
            for d,q in((.021,.5),(.043,.35),(.16,.24),(.31,.12)):k=int(d*SR);y[k:]+=x[:-k]*q
            vo[a:b]=y*.8
    env=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.5*np.clip(env/.08,0,1)
    ir=rg.normal(size=int(.9*SR))*np.exp(-T(.9)*7);ir/=np.sqrt((ir**2).sum());m2=mus+.22*np.stack([fftconvolve(mus[:,k],ir)[:N] for k in(0,1)],1)
    y=vo[:,None]+m2*mus_g*duck[:,None]+fx_g*fx*(.6+.4*duck)[:,None]
    y=np.tanh(y*.95);sf.write(f"../out/{EP}/mix.wav",y/np.abs(y).max()*.93,SR)
    r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print("voix",r(vo),"musique",r(m2*mus_g*duck[:,None]),"fx",r(fx))
