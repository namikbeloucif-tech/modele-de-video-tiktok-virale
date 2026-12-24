import sys;sys.path.insert(0,".")
import sonlib
from sonlib import *
sonlib.B=60/124
C1=[(60,64,67),(53,57,60),(57,60,64),(55,59,62)];HE=[(65,69,72),(67,71,74),(60,64,67),(57,60,64)];MI=[(57,60,64),(53,57,60),(52,56,59),(57,60,64)];AR=(0,2,1,2,0,2,1,2)
hop=lambda q:w(q,1)
# la musique se coupe pendant que la crêpe est en l'air
groove(0,w("regle",-2)-.03,1.1,1.1,HE,0,AR);groove(s("moi"),hop("hop1"),.8,.9,C1,0,AR);groove(s("tom"),v("tom"),.35,.35,HE,0,AR)
groove(s("prof"),v("sors"),.8,.8,C1,0,AR);groove(s("mamie"),hop("hop2"),1,1,C1,0,AR)
groove(s("jour"),w("rire",-1)+.5,1.1,1.1,HE,0,AR)
put(mus,pad((33,40,45),s("tomvol")-s("monstre"))*.17,s("monstre"));groove(s("tomvol"),s("pensee"),.35,.35,MI,0,AR);groove(s("pensee"),s("reste"),.8,.75,MI,0,AR);put(mus,pad((33,40,45),hop("hop3")-s("reste"))*.17,s("reste"))
for i,n in enumerate((72,76,79,84)):put(mus,marimba(n),s("encore")+.05+i*.09,.18)
groove(s("pile"),s("pleure"),1.1,1.1,C1,0,AR)
TH=[72,71,67,64,65,67]
for i in range(int(((v("pleure")+.3)-s("pleure"))/.3)):put(mus,piano(TH[i%6]),s("pleure")+i*.3,.13)
put(mus,pad((48,55,60),(v("pleure")+.3)-s("pleure"))*.1,s("pleure"));groove(w("gagne",4),s("secret"),1,1,HE,0,AR);groove(s("sel"),s("matin"),.8,.9,C1,0,AR)
put(mus,pad((48,55,60),s("foule")-s("matin"))*.1,s("matin"))
for i,n in enumerate((72,67,64,67,72)):put(mus,piano(n),s("matin")+.2+i*.55,.08)
groove(s("copie"),w("poste",8)-.1,1,1,C1,0,AR);groove(v("poste"),s("nuit"),1.3,1.2,HE,0,AR);groove(s("nuit"),w("nuit",4),.6,.6,C1,0,AR)
put(mus,pad((41,47,53),N/SR-w("nuit",4)-.8)*.13,w("nuit",4)+.8)
def rug(d=.9,f0=70):t=T(d);return np.tanh(3*filt(rg.normal(size=len(t)),50,700)+1.8*np.sin(2*np.pi*np.cumsum(f0*(1+.35*np.sin(np.pi*t/d))+14*np.sin(2*np.pi*23*t))/SR))*np.sin(np.pi*t/d)**.6
def croc(d=.2):t=T(d);return filt(rg.normal(size=len(t)),500,4500)*np.exp(-t*20)*(1+np.sign(np.sin(2*np.pi*45*t)))
def gresil(d):t=T(d);return filt(rg.normal(size=len(t))*(rg.random(len(t))>.6),2500,9500)*np.minimum(1,np.minimum(t/.1,(d-t)/.1))
def siffle(d,haut=1):t=T(d);k=t/d;fq=520+900*haut*np.sin(np.pi*k);return np.sin(2*np.pi*np.cumsum(fq)/SR)*np.sin(np.pi*k)**.5
def splat(d=.25):t=T(d);return (filt(rg.normal(size=len(t)),150,1800)*2+np.sin(2*np.pi*120*np.exp(-t*9)*t))*np.exp(-t*18)
def scratch(d=.32):t=T(d);return filt(rg.normal(size=len(t))*np.abs(np.sin(2*np.pi*6*t)),600,5200)*np.sin(np.pi*t/d)**.5
def rires(t0,d,g):
    for i in range(int(d*16)):
        t=T(.13);f0=rg.uniform(170,420);P(np.tanh(2*sum(np.sin(2*np.pi*f0*k*t*(1-.5*t))/k for k in(1,2,3,4)))*np.sin(np.pi*t/.13),t0+i/16+rg.uniform(0,.04),g*rg.uniform(.5,1),rg.uniform(-.7,.7))
def bravo(t0,d,g):
    for i in range(int(d*60)):P(filt(rg.normal(size=700),700,4500)*np.exp(-np.arange(700)/170),t0+rg.uniform(0,d),g*rg.uniform(.4,1),rg.uniform(-.8,.8))
P(whoosh(.6),.02,.45);P(whoosh(.5),.8,.25,.6);P(scratch(),w("regle",-2)-.08,.28)
P(gresil(1.5),s("moi"),.05);P(ding(84),s("moi")+.35,.12)
P(siffle(.8),v("hop1")-.02,.06);P(splat(),hop("hop1")+1.05,.4);P(ding(88),hop("hop1")+1.1,.18)
P(whoosh(.35),s("tom")-.35,.15);P(splat(),v("tom")+.02,.6);P(boom(),v("tom")+.02,.3)
P(shimmer(),s("prof"),.12);P(pop(1.3),s("sors")-.03,.25)
P(rumble(1),s("mamie"),.25);P(fall(.35),w("mamie",5)+1.05,.06);P(boom(),w("mamie",5)+1.42,.4);P(croc(),w("mamie",5)+1.42,.35)
P(siffle(.75),v("hop2")-.02,.06);P(splat(),hop("hop2")+1,.45)
bravo(s("jour"),1.2,.1);bravo(w("jour",5),1,.08);rires(w("rire",-1),.95,.05);P(scratch(),s("mec")-.12,.25)
for i in range(3):P(boom(),s("monstre")+.1+i*.5,.24-.05*i)
P(rug(.5),v("monstre")+.02,.12);P(boom(),s("faim")-.05,.35);P(rug(.6,55),v("faim")-.1,.16)
P(whoosh(.35),s("tomvol")-.35,.15);P(croc(),w("tomvol",3)+.12,.25);P(boom(),v("tomvol"),.2)
P(shimmer(),s("pensee"),.1);P(pop(1.2),w("pensee",9)-.1,.3)
for i in range(7):P(step(),w("voiture",5)+.05+i*.2,.2,i*.12)
P(rumble(1.4),s("reste"),.2);P(siffle(.95,1.4),hop("hop3"),.07);P(croc(),hop("hop3")+.95,.4)
for i in range(4):P(croc(.14),hop("hop3")+1.15+i*.2,.28)
P(shimmer(),v("encore")-.05,.16);P(ding(91),v("encore"),.12)
for i in range(12):P(splat(.12),s("pile")+.05+i*.14,.1,(-1)**i*.5)
P(boom(),w("gagne",4),.14);P(shimmer(),v("gagne"),.15);bravo(v("gagne")-.1,.8,.15);[P(ding(72+n),v("gagne")-.05+i*.09,.15) for i,n in enumerate((0,4,7,12))]
P(ding(93),s("sel")+.8,.14);P(pop(1.2),w("matin",-2)+.15,.35)
y,sr=sf.read("../out/ville02/voix.wav",dtype="float32");z=y[int(s("foule")*sr):int(v("foule")*sr)]
for i,h in enumerate((.82,1.12,.93,1.24,1.03)):P(np.interp(np.arange(0,len(z),h),np.arange(len(z)),z),s("foule")+.02*(i+1),.16,(-1)**i*.6)
P(siffle(.5),v("foule"),.05);[P(splat(.14),hop("foule")+.8+i*.05,.16,(-1)**i*.6) for i in range(6)]
P(splat(),s("copie")+.45,.35);P(pop(1.3),w("copie",4),.25);P(whoosh(.5),w("copie",9)+.2,.2);P(boom(),w("copie",-1)+.45,.4)
P(boom(),v("poste")-.02,.2);P(whoosh(.6),v("poste")-.05,.45);bravo(v("poste"),1,.12)
for i in range(3):P(thud()[:6000],w("nuit",4)+i*.17,.4)
P(rumble(1),w("nuit",4)+.75,.2);u=v("famille");P(rumble(.6),u,.25);P(boom(),u+.55,.5);P(rug(1.1,52),u+.55,.22);P(rug(.9,90),u+.6,.12);P(rug(.8,150),u+.65,.07)
mixer(fx_g=.6)
