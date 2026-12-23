# Musique (originale) + bruitages + mixage -> out/mix_pantalon.wav
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from sons import *
import soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
J=json.load(open("timeline.json"));TL=J["plans"];B=60/J["bpm"];L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR);mus=np.zeros((N,2));fx=np.zeros((N,2))
s=lambda i:L[i]["start"];v=lambda i:L[i]["voice_end"];e=lambda i:L[i]["end"];w=lambda i,k:L[i]["words"][k][1]
P=lambda x,t,g,p=0:put(fx,x,t,g,p);M=lambda x,t,g,p=0:put(mus,x,t,g,p)
CH=[(60,64,67),(57,60,64),(62,65,69),(55,59,62)]   # do, la m, ré m, sol
AIR=[72,0,71,72,0,67,0,64, 69,0,68,69,0,64,0,60, 74,0,73,74,0,69,65,0, 71,0,74,71,67,0,55,0]
def groove(a,b,g=1,air=1,bat=1):
    # chaque phrase repart au début : la musique s'arrête net quand un pantalon tombe
    k=0
    while a+k*B/2<b-.05:
        t=a+k*B/2;c=CH[(k//8)%4]
        if k%4==0:M(bass(c[0]-24,.2),t,.34*g)
        if k%4==2:M(bass(c[2]-24,.18),t,.26*g)
        if k%2:M(stab([m for m in c],.12),t,.17*g,-.25)
        if bat:
            if k%4==0:M(kick(),t,.4*g)
            if k%4==2:M(clap(),t,.15*g)
            M(hat(80),t,.07*g,.25)
        m=AIR[k%32]
        if m and air:M(pizz(m+12),t,.3*g,.15)
        k+=1
def ascenseur(a,b,g=1):   # bossa d'entreprise, volontairement fade
    k=0;ch=[(60,64,67,71),(57,60,64,67),(62,65,69,72),(55,59,62,65)];mel=[76,0,0,74,0,72,0,0,71,0,72,0,67,0,0,0]
    while a+k*B/2<b-.05:
        t=a+k*B/2;c=ch[(k//8)%4]
        if k%8 in(0,3,4,7):M(bass(c[0]-24 if k%8 in(0,7) else c[2]-24,.2),t,.24*g)
        if k%8 in(1,3,6):[M(pluck(m,.3),t,.07*g,-.2) for m in c]
        M(hat(100),t,.045*g,.3)
        if mel[k%16]:M(marim(mel[k%16]),t,.16*g,.2)
        k+=1
def tombe(t,g=1,ton=1,ceint=0):
    P(sifflet(1500*ton,330*ton,.27),t-.02,.15*g);P(tissu(),t+.24,.75*g);P(thud(),t+.24,.22*g)
    if ceint:P(boucle(),t+.05,.3);P(boucle(),t+.55,.18)
def rimshot(t,g=.3):P(thud(),t,.4*g);P(thud(),t+.13,.4*g);x=T(.7);P(bp(rg.normal(size=len(x)),4500,14000)*np.exp(-x*7),t+.3,.55*g)
C0=w("regle",-1)-.02
groove(0,C0,1);tombe(C0,1.1)
for i in range(6):tombe(C0+.1+i*.075,.35,1+.08*i)
P(ohh(.7),C0+.35,.12)
for q in("bus","ex","cgu","remb","jeu"):
    groove(s(q),v(q)+.05,.8 if q!="jeu" else .7);tombe(s(q+"2")-.03)
P(bop(1.3),s("bus")+.35,.3);P(bop(1.3),s("ex")+1,.3);P(bop(1.3),s("remb")+.6,.3);P(ding(70),s("jeu")+.2,.12)
t=T(.9);P(bp(rg.normal(size=len(t)),1500,6000)*np.sin(np.pi*t/.9),s("cgu")+.25,.18);P(bop(1.2),s("cgu")+1,.3)
for i in range(6):P(horloge(),s("jeu")+.1+i*.19,.3,.3)
groove(s("maire"),w("maire",-3),.8);P(vivat(e("maire")-s("maire")),s("maire"),.05);P(whoosh(.5),w("maire",-3)-.05,.4);P(coin(58,.22),v("maire")+.05,.4);rimshot(v("maire")+.16,.32)
groove(s("moi"),v("moi"),.7);groove(s("trois"),w("trois",-1)-.05,.8)
n=w("trois",3)-s("trois")
for i in range(3):P(sifflet(400*(1+.25*i),1200*(1+.25*i),.2),s("trois")+n*i/3,.1);P(tissu(),s("trois")+n*i/3+.18,.4)
P(boucle(),w("trois",-1)-.05,.5);P(thud(),w("trois",-1)-.02,.25);P(ding(84),w("trois",-1)+.05,.14)
P(whoosh(.35),s("q1")-.15,.25)
ascenseur(s("q1"),v("r1"),1);tombe(v("r1"),1,1,1);ascenseur(s("q2"),v("r2"),1);tombe(v("r2"),1,.85);ascenseur(s("q3"),v("r3"),1);tombe(v("r3"),1.2,.7);P(boom(),v("r3")+.24,.35);P(ohh(.8),v("r3")+.4,.1)
for i in range(int((e("silence")-s("silence"))/.42)+1):P(horloge(),s("silence")+i*.42,.5,(-1)**i*.3)
for i,m in enumerate([64,67,72,71,67,64,65,69,72,71,69,67,64,67]):
    t=s("verite")+i*.42
    if t<e("verite"):M(piano(m),t,.13,(-1)**i*.2);(i%4==0) and M(piano(m-24),t,.12)
P(triste(),w("verite",7)+.1,.07);P(buzz(.3),w("verite",7),.08)
c=w("remonte",-1)-.35
for i in range(3):P(sifflet(380*(1+.2*i),1350*(1+.2*i),.27),c+i*.24,.14);P(tissu(),c+i*.24+.26,.5)
P(montee(c-s("remonte")),s("remonte"),.12);P(shimmer(),c+.65,.16)
for i,m in enumerate([60,64,67,72]):M(stab([m,m+4,m+7],.3),c+i*.24,.24);M(kick(),c+i*.24,.4)
P(vivat(.9),c+.75,.08)
ascenseur(s("famille"),v("famille"),1);tombe(v("famille")+.12,1.2,.8);P(boom(),v("famille")+.36,.35);P(ohh(.8),v("famille")+.45,.12)
ascenseur(s("salaire"),v("salaire")-.1,1)
for i in range(7):tombe(v("salaire")-.02+i*.09,.6,.8+.09*i)
rimshot(v("salaire")+.8,.3)
a=w("stage",3)-.05;b=w("stage",5)-.05;P(vivat(a-s("stage")+.2),s("stage"),.12);groove(s("stage"),a,.9);P(bop(.7),a,.4);P(buzz(.5),b,.13);P(triste(),b+.45,.12)
for i,m in enumerate([67,72,76,74,72,71,67,69,72,76,79,76,74,72,71,72,76,74]):
    t=s("appel")+i*.46
    if t<e("oui"):M(piano(m),t,.12,(-1)**i*.2);(i%4==0) and M(piano([48,45,53,55][i//4%4]),t,.13)
for t0 in(.45,1.0):P(vibreur(),s("appel")+t0,.14)
u=v("oui")+.3
for i in range(3):P(sifflet(1000-140*i,260,.25),u+i*.24,.075);P(tissu(),u+i*.24+.23,.4)
P(coin(50,.18),u+.98,.12)
groove(s("fin"),v("fin")+.1,.8);P(coin(60,.3),v("fin")+.12,.42);P(ding(88),v("fin")+.4,.1)
vo,_=sf.read("../../out/voix_pantalon.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
en=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.42*np.clip(en/.08,0,1)
ir=rg.normal(size=int(.6*SR))*np.exp(-T(.6)*10);ir/=np.sqrt((ir**2).sum());m=mus*.6*duck[:,None];m=m+.13*np.stack([fftconvolve(m[:,k],ir)[:N] for k in(0,1)],1)
x=.8*fx*(.65+.35*duck)[:,None];pk=0
for nom,z in(("mix_pantalon",vo[:,None]+m+x),("mix_pantalon_sans_voix",m+x)):
    z=np.tanh(z*.95);z[-900:]*=np.linspace(1,0,900)[:,None];pk=pk or np.abs(z).max();sf.write(f"../../out/{nom}.wav",z/pk*.93,SR)
r=lambda q:round(float(20*np.log10(np.sqrt((q**2).mean())+1e-9)),1);print("voix",r(vo[en>.02]),"musique",r(m),"bruitages",r(x))
