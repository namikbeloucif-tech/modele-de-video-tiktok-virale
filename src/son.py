import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;TL=json.load(open("timeline.json"));L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR)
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
c0=w("ferme",3)
groove(0,s("toit")+.5);groove(s("toit")+1.1,c0-.05,.8)
D=[(50,53,57),(50,53,57),(46,50,53),(45,49,52)]
groove(s("attend"),v("agent"),.35,.75,D)
put(mus,pad((38,45,50),v("aveu")-s("cave")+.2)*.12,s("cave"))
for i,m in enumerate([62,65,69,67,65,62,60,62]):put(mus,piano(m),s("comprends")+.2+i*.62,.09,(-1)**i*.2)
for i,m in enumerate([57,64,69,72,71,67,65,64]):
    t=w("aveu",0)+i*.43;put(mus,piano(m),t,.13,(-1)**i*.2)
    if i%4==0:put(mus,piano(m-24),t,.13)
r0=w("tremble",1);put(mus,pad((45,57,60,64),s("portes")-r0)*.12,r0)
for i,(k,p) in enumerate(zip(range(4),[(57,60,64),(60,64,67),(62,65,69),(64,68,71)])):
    for q in range(3):put(mus,piano(p[q]+12),w("monte",k),.13)
    put(mus,kick(),w("monte",k),.6)
U=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)]
groove(s("portes"),s("penche"),.8,1,U);put(mus,pad((60,64,67),v("secret")-s("penche"))*.07,s("penche"))
for i,m in enumerate([72,76,79,76,74,72,71,67,69,72,76,79]):put(mus,piano(m),w("secret",0)+i*.31,.1,(-1)**i*.25)
groove(w("fusee",3),s("fin")+.05,1,1.1,U,0);groove(s("fin"),N/SR,.7,1)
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
P(pop(1.4),.33,.4);P(ding(81),.38,.14);P(pop(),w("regle",-1),.35)
P(ding(),s("petit")+1.1,.13);P(rise(1),s("enorme")+.5,.09);P(whoosh(1),s("enorme")+.5,.45);P(buzz(.35),s("mens")+.25,.09);P(fall(.9),w("mens",5),.1);P(whoosh(.7,0),w("mens",5),.4)
for i,m in(("ruiz",84),("facteur",88)):P(ding(m),w(i,-2),.2);P(pop(),s(i)+.12,.3);P(whoosh(.25),s(i)-.1,.2)
P(rumble(.9),v("paul")-.45,.5);P(whoosh(.6),s("toit")+.05,.5);P(boom(),s("toit")+.55,.42);P(fall(.7)[::-1],s("toit")+.6,.05)
P(pop(),s("moi")+.1,.35);P(fall(.45),w("moi",5),.06);P(pop(1.3),s("raconte")+.12,.35);P(pop(1.6),s("raconte")+.8,.35)
for i in range(10):P(step(),s("pied")+.1+i*.28,.3,(-1)**i*.3)
P(pop(1.2),s("odette")+.35,.3);P(shimmer(),s("pain")+.9,.08);P(boom(),c0,.3);P(buzz(.4),c0+.03,.06)
for i in range(3):P(step(),s("attend")+.2+i*.5,.35)
P(ding(79),s("entre")+.05,.15);P(rumble(.6),s("entre"),.2);P(fall(.5),w("noir",7)+.35,.06);P(buzz(.3),w("noir",11)+.1,.08);P(pop(.8),w("agent",3),.4)
P(buzz(.45),v("agent")-.08,.12);P(fall(.6),v("agent"),.1);P(whoosh(.6,0),v("agent")-.05,.45);P(thud(),s("cave")+.15,.55)
for i in range(4):
    t=T(.07);P(np.sin(2*np.pi*(2600*t+9000*t*t))*np.exp(-t*30),s("cave")+1+i*.17,.05,.5)
for i in range(4):P(ding(98)[:9000],s("comprends")+.5+i*.8,.025,-.4)
P(rumble(s("portes")-r0),r0,.55);P(rise(s("monte")-r0),r0,.06);P(shimmer(),r0+.45,.1)
for i in range(4):P(ding(79+i*3),w("monte",i),.16);P(whoosh(.35),w("monte",i)-.15,.35)
P(ding(91),s("portes")+.02,.2);P(shimmer(),s("portes")+.1,.08);P(pop(1.3),w("portes",-2),.45);P(shimmer(),w("secret",5)+.9,.1)
P(whoosh(.7),v("secret"),.4);P(boom(),w("fusee",3),.45);P(shimmer(),w("fusee",3)+.2,.1);P(whoosh(.6),s("surprise"),.3);P(ding(88),w("surprise",-2)+.1,.15);P(pop(1.2),w("surprise",-2)+.2,.35);P(ding(81),s("fin")+.3,.14)
# mixage
vo,_=sf.read("../out/voix.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
env=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.5*np.clip(env/.08,0,1)
ir=rg.normal(size=int(.9*SR))*np.exp(-T(.9)*7);ir/=np.sqrt((ir**2).sum());mus=mus+.22*np.stack([fftconvolve(mus[:,k],ir)[:N] for k in(0,1)],1)
y=vo[:,None]+mus*.52*duck[:,None]+.72*fx*(.6+.4*duck)[:,None]
y=np.tanh(y*.95);sf.write("../out/mix.wav",y/np.abs(y).max()*.93,SR)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print("voix",r(vo),"musique",r(mus*duck[:,None]),"fx",r(fx))
