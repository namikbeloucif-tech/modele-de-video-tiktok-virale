# Musique (originale, synthétisée) + bruitages + mixage -> out/mix_duel.wav
import numpy as np,json,os,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR=44100;J=json.load(open("timeline.json"));TL=J["plans"];B=60/J["bpm"];L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR);rg=np.random.default_rng(4)
mus=np.zeros((N,2));dan=np.zeros((N,2));fx=np.zeros((N,2))
s=lambda i:L[i]["start"];w=lambda i,k:L[i]["words"][k][1];v=lambda i:L[i]["voice_end"];dz=lambda i:L[i]["danse"];T=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0):
    i=int(t*SR);n=min(len(x),N-i)
    if i<0 or n<=0:return
    b[i:i+n,0]+=x[:n]*g*(1-max(0,pan));b[i:i+n,1]+=x[:n]*g*(1+min(0,pan))
def som(*a):
    y=np.zeros(max(map(len,a)))
    for x in a:y[:len(x)]+=x
    return y
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],"band",fs=SR,output="sos"),x)
def lp(x,h,o=2):return sosfilt(butter(o,h,"low",fs=SR,output="sos"),x)
def saw(fr,n):
    p=np.cumsum(np.broadcast_to(fr,n))/SR;return 2*(p%1)-1
env=lambda t,a,d:np.minimum(1,t/a)*np.exp(-t*d)
def kick():t=T(.3);return np.tanh(2.2*np.sin(2*np.pi*(47*t+6.5*(1-np.exp(-t*38))))*np.exp(-t*10))
def clap():
    t=T(.22);n=bp(rg.normal(size=len(t)),900,5200);return n*(np.exp(-t*26)+.7*(np.exp(-np.abs(t-.012)*400)+np.exp(-np.abs(t-.024)*400)))
def hat(d=70):t=T(.12);return bp(rg.normal(size=len(t)),7000,15000)*np.exp(-t*d)
def bass(m,d=.22):t=T(d);x=saw(f(m),len(t))*.6+np.sin(2*np.pi*f(m)*t);return lp(x,700)*env(t,.004,7)*np.minimum(1,(d-t)*60)
def stab(ms,d=.2):t=T(d);x=sum(saw(f(m)*(1+q),len(t)) for m in ms for q in(-.004,.004));return bp(x,250,3800)*env(t,.004,13)/len(ms)
def lead(m,d=.24):t=T(d+.15);fr=f(m)*(1+.006*np.sin(2*np.pi*6*t));x=saw(fr,len(t))+.8*saw(fr*1.006,len(t))+.6*np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR/2));return lp(x,3200)*np.minimum(1,t/.006)*np.exp(-np.maximum(0,t-d)*30)*.45
def pluck(m,d=.35):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(4*np.pi*f(m)*t)*np.exp(-t*20)+.2*np.sin(8*np.pi*f(m)*t)*np.exp(-t*35))*env(t,.002,11)
def marim(m):return pluck(m,.45)
def kazoo(m,d=.26,faux=0):t=T(d);fr=f(m+faux+.5*np.sin(2*np.pi*7*t)-.8*np.exp(-t*18));return bp(np.tanh(3*saw(fr,len(t))),500,2600)*np.minimum(1,t/.02)*np.minimum(1,(d-t)*25)*.6
def reson(x,fc,bw):r=np.exp(-np.pi*bw/SR);th=2*np.pi*fc/SR;return lfilter([1-r],[1,-2*r*np.cos(th),r*r],x)
def coin(m,d=.2):
    # voix de canard : corde nasale rugueuse + deux formants, petite chute de hauteur
    t=T(d);p=t/d;fr=f(m)*(1.10-.16*p+.05*np.exp(-t*50));x=saw(fr,len(t))+.35*rg.normal(size=len(t))*(1+saw(fr,len(t)));x=x*(1+.55*np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR/2)))
    y=reson(x,1050,130)*1.0+reson(x,1900,200)*.9+reson(x,2900,300)*.5;y=np.tanh(y/np.abs(y).max()*2.4);return y*np.minimum(1,t/.008)*np.minimum(1,(d-t)*28)
# --- air principal : 16 demi-temps, simple à retenir
A=[69,0,72,69,0,67,69,0, 76,0,74,72,0,69,67,0, 69,0,72,69,0,67,69,0, 74,72,69,67,69,0,69,69]
CH=[(57,60,64),(53,57,60),(55,59,62),(57,60,64)]
def danse(t0,n,mel,drums=1,g=1,up=0,sale=0,deb=0):
    for k in range(n*2):
        t=t0+k*B/2;q=k+deb;c=CH[(q//8)%4]
        if drums:
            if k%2==0:put(dan,kick(),t,.62*drums)
            if k%4==2:put(dan,clap(),t,.3*drums)
            put(dan,hat(70 if k%2==0 else 28),t,(.07 if k%2==0 else .16)*drums,.25);put(dan,hat(90),t+B/4,.06*drums,-.3)
        if k%2 or k%8==0:put(dan,bass(c[0]-24+(12 if q%8==7 else 0)) if not sale else np.tanh(3*bass(c[0]-24,.24)),t,.42*g)
        if k%8 in(3,6) and drums:put(dan,stab([m+12 for m in c]),t,.2*g,-.2)
        m=A[q%32]
        if m:put(dan,mel(m+up),t,g,.05)
def nappe(a,b,g=1,ch=CH,dr=1):
    k=int(np.ceil(a/(B/2)-1e-6))
    while k*B/2<b-.04:
        t=k*B/2;c=ch[(k//8)%4]
        if k%8 in(0,3,6):put(mus,bass(c[0]-12),t,.2*g)
        if k%2:put(mus,marim(c[(k//2)%3]+12),t,.15*g,(-1)**(k//2)*.3)
        if dr and k%4==2:put(mus,pluck(96,.08),t,.06*g)
        if dr and k%4==0:put(mus,kick(),t,.24*g)
        if dr:put(mus,hat(90),t,.05*g,.2)
        k+=1
nappe(0,dz("parking"),1.15);danse(dz("parking"),8,lambda m:som(pluck(m+12)*.55,lead(m)*.16),1,1)
SO=[(57,60,64),(57,60,63),(53,57,60),(52,56,59)]
nappe(s("voleur"),dz("voleur"),.8,SO);danse(dz("voleur"),8,lambda m:som(marim(m)*.5,lead(m,.12)*.22),.95,1,0,0,16)
nappe(s("moi"),dz("moi"),.9);danse(dz("moi"),4,lambda m:kazoo(m,.26,rg.uniform(-1.3,1.3))*.38,0,.8)
nappe(s("perdu"),w("perdu",-1)+.05,.9)
G=[(50,53,57),(50,53,57),(46,50,53),(45,49,52)]
nappe(s("brutus"),dz("jamaisperdu")-.2,.95,G);danse(dz("jamaisperdu"),8,lambda m:np.tanh(3*lead(m-12))*.26,1.15,1.05,0,1)
nappe(s("dehors"),w("dehors",-3),.5,G,0);danse(dz("dehors"),5,lambda m:kazoo(m,.26,rg.uniform(-1.6,1.6))*.4,0,.7)
nappe(s("canard"),w("canard",-1),.7,G,0)
g0=dz("jamais")
def quack(m):return coin(m-12+0,.2)*.5
danse(g0,20,lambda m:som(quack(m),lead(m)*.2,pluck(m+12)*.16),1.2,1.1)
for k in range(24,40):   # deuxième moitié : contre-chant plus aigu
    m=A[k%32]
    if m:put(dan,pluck(m+24,.3),g0+k*B/2,.16,(-1)**k*.5)
for i in range(4):put(dan,clap(),g0+(7+i/4)*B,.12+.05*i);put(dan,clap(),g0+(15+i/4)*B,.12+.05*i)
nappe(s("pleure"),s("maison"),.9);U=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)]
nappe(s("maison"),w("sourcils",-1),1.1,U);nappe(s("mieux"),v("fin"),.95,U)
# --- bruitages
def ding(m=84):t=T(1.2);return (np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*4)
def whoosh(d=.5,up=1):t=T(d);n=rg.normal(size=len(t));p=t/d;e=np.sin(np.pi*p)**1.5;p2=p if up else 1-p;return(bp(n,250,900)*(1-p2)+bp(n,1500,5500)*p2*1.4)*e
def boom():t=T(1.3);return np.tanh(2.5*(np.sin(2*np.pi*(38*t+7*(1-np.exp(-t*14))))*np.exp(-t*4)+.4*bp(rg.normal(size=len(t)),80,1800)*np.exp(-t*7)))
def thud():t=T(.5);return np.tanh(2*(np.sin(2*np.pi*(55*t+4*(1-np.exp(-t*25))))*np.exp(-t*9)+.3*bp(rg.normal(size=len(t)),200,2500)*np.exp(-t*22)))
def bop(p=1):t=T(.1);return np.sin(2*np.pi*(380*p*t+4500*p*t*t))*np.exp(-t*28)
def buzz(d=.55):t=T(d);return np.tanh(3*np.sin(2*np.pi*104*t)+2*np.sin(2*np.pi*110*t))*np.minimum(1,(d-t)*20)
def triste():
    x=np.zeros(int(1.5*SR))
    for i,m in enumerate((62,61,60)):
        t=T(.24 if i<2 else .6);y=bp(np.tanh(2*saw(f(m)*(1+.02*np.sin(2*np.pi*5.5*t)*(i==2)),len(t))),250,1700)*np.minimum(1,t/.03)*np.minimum(1,(t[-1]-t)*12);o=int(i*.27*SR);x[o:o+len(y)]+=y
    return x
def vivat(d=1.8,g=1):
    t=T(d);n=rg.normal(size=len(t));e=np.minimum(1,t/.15)*np.minimum(1,(d-t)/.7);x=(bp(n,500,1500)*.8+bp(n,1500,3200)*.5)*(1+.3*np.sin(2*np.pi*7*t))
    for i in range(14):
        fr=rg.uniform(330,720)*(1+.18*np.sin(np.pi*np.minimum(1,t/d*rg.uniform(1,2))));x+=.09*reson(saw(fr,len(t)),rg.uniform(800,1200),160)*8*np.clip((t-rg.uniform(0,.4))*8,0,1)
    x=x*e;return x/np.sqrt((x**2).mean())*.32*g
def rires(d=1.1):
    x=np.zeros(int((d+.3)*SR))
    for i in range(9):
        p=rg.uniform(170,390);t0=rg.uniform(0,.12)
        for k in range(int(d/.145)):
            t=T(.1);y=reson(saw(p*(1.12-.03*k)*(1-.8*t),len(t)),rg.uniform(780,950),120)+.5*reson(saw(p*1.1,len(t)),1300,150);o=int((t0+k*rg.uniform(.138,.15))*SR)
            if o+len(y)<len(x):x[o:o+len(y)]+=y*np.sin(np.pi*t/.1)*4
    return x/np.abs(x).max()
def ohh(d=.8):t=T(d);return sum(reson(saw(rg.uniform(150,330)*(1+.15*t/d),len(t)),620,110)+.6*reson(saw(rg.uniform(150,330),len(t)),900,120) for _ in range(8))*np.sin(np.pi*np.minimum(1,t/d))*.6
def grillon():
    t=T(.35);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*np.minimum(1,(.35-t)*10)
def shimmer():
    x=np.zeros(int(1.5*SR))
    for i,m in enumerate([84,88,91,96,100,103]):a=ding(m)[:int(.8*SR)];o=int(i*.06*SR);x[o:o+len(a)]+=a*.4
    return x
def montee(d):t=T(d);return (bp(rg.normal(size=len(t)),800,6000)*.5+np.sin(2*np.pi*np.cumsum(180*np.exp(t/d*1.9))/SR)*.4)*(t/d)**2
P=lambda x,t,g,p=0:put(fx,x,t,g,p)
P(vivat(2.6),0,.12);P(whoosh(1.5,0),.15,.4);P(thud(),w("duel",-3),.35)
P(bop(1.3),s("parking")+.05,.3);P(boom(),dz("parking"),.16);P(ding(88),dz("parking")+7*B,.2);P(vivat(1.1),dz("parking")+7*B,.16)
P(whoosh(.4),s("voleur")+.1,.3);P(bop(1.6),w("voleur",3)-.2,.35);P(boom(),dz("voleur"),.16);P(bop(1),dz("voleur")+6.7*B,.4);P(ding(84),dz("voleur")+6.7*B,.16)
P(buzz(),w("moi",2),.13);P(whoosh(.3,0),dz("moi")+2.7*B,.3);P(thud(),dz("moi")+2.7*B+.26,.7);P(buzz(.4),dz("moi")+3.2*B,.1)
for i in range(5):P(ding(100)[:7000],s("perdu")+.15+i*.12,.07,.3)
t=T(.9);P(bp(rg.normal(size=len(t)),120,700)*np.sin(np.pi*t/.9)**2,w("perdu",4),.3)
u=w("perdu",-1);P(bop(.7),u,.5);P(bop(1.5),u+.05,.5);P(coin(50,.12),u+.45,.1)
P(boom(),s("brutus")+.25,.3);P(whoosh(.5),w("brutus",7)-.2,.3);P(thud(),w("jamaisperdu",-1)-.02,.55)
P(montee(.38),dz("jamaisperdu")-.4,.2);P(boom(),dz("jamaisperdu"),.3);P(vivat(3.4),dz("jamaisperdu")+.4,.14);P(ding(88),dz("jamaisperdu")+7*B,.2)
P(buzz(),dz("dehors")+3.4*B,.14)
for i in range(4):P(grillon(),dz("dehors")+4*B+i*.5,.05,-.4)
P(triste(),v("genant")-.75,.0);P(triste(),dz("dehors")+3.75*B,.16)
P(coin(56,.16),s("canard")+.12,.22);P(coin(59,.16),s("canard")+.34,.22);k=w("canard",-1)+.05;P(whoosh(.45),k-.12,.45);P(bop(.6),k,.5);P(boom(),k+.05,.25);P(ohh(),k+.12,.12)
P(rires(1.05),s("rigole")-.02,.27)
P(thud(),s("jamais")+.02,.4);P(montee(g0-w("jamais",-1)),w("jamais",-1),.3);P(boom(),g0,.5);P(vivat(2.2),g0+4*B,.13);P(vivat(2.2),g0+10*B,.2);P(whoosh(.7),g0+10*B,.4);P(boom(),g0+12*B,.3);P(boom(),g0+16*B,.3);P(vivat(3.2),g0+16*B,.22)
P(coin(62,.3),g0+19.25*B,.3)
def pleurs():
    x=np.zeros(int(1.1*SR))
    for i in range(3):t=T(.32);y=reson(saw(f(57-i)*(1+.25*np.sin(np.pi*t/.32)),len(t)),760,110)*np.sin(np.pi*t/.32);o=int(i*.34*SR);x[o:o+len(y)]+=y
    return x/np.abs(x).max()
P(pleurs(),s("pleure")+.15,.09);P(shimmer(),w("pleure",-1),.09);P(vivat(1.2),s("maison"),.13);P(shimmer(),s("maison")+.1,.08)
k=w("sourcils",-1)+.12;P(whoosh(.3),k-.15,.35);P(thud(),k+.03,.5);P(ding(76),k+.08,.18);P(bop(1.6),k+.3,.25)
P(coin(58,.14),v("mieux")+.1,.2);e=v("fin")+.12;P(coin(60,.3),e,.42);P(bop(1.3),e+.36,.2);P(bop(1.7),e+.5,.2)
# --- mixage : la voix baisse la musique ; les danses gardent toute leur énergie
vo,_=sf.read("../../out/voix_duel.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
en=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.45*np.clip(en/.08,0,1)
ir=rg.normal(size=int(.7*SR))*np.exp(-T(.7)*9);ir/=np.sqrt((ir**2).sum());m=mus*.6*duck[:,None]+dan*.62*(1-.4*np.clip(en/.08,0,1))[:,None]
m=m+.13*np.stack([fftconvolve(m[:,k],ir)[:N] for k in(0,1)],1);y=vo[:,None]+m+.7*fx*(.6+.4*duck)[:,None];y=np.tanh(y*.95);y[-900:]*=np.linspace(1,0,900)[:,None];sf.write("../../out/mix_duel.wav",y/np.abs(y).max()*.93,SR)
# version à doubler : même mixage, sans la narration
z=np.tanh((m+.7*fx*(.6+.4*duck)[:,None])*.95);z[-900:]*=np.linspace(1,0,900)[:,None];sf.write("../../out/mix_duel_sans_voix.wav",z/np.abs(y).max()*.93,SR)
r=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1);seg=lambda x,a,b:r(x[int(a*SR):int(b*SR)])
print("voix",seg(vo,0,3),"musique sous voix",seg(m,0,3),"fx",seg(fx,0,3),"| danses:",{i:seg(y,dz(i),L[i]["end"]) for i in L if "danse" in L[i]})
