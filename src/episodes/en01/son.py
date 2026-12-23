import sys;sys.path.insert(0,".")
import sonlib
from sonlib import *
sonlib.B=60/122
C1=[(60,64,67),(57,60,64),(53,57,60),(55,59,62)];FE=[(65,69,72),(67,71,74),(60,64,67),(57,60,64)];AR=(0,2,1,2,0,2,1,2)
# comique : la musique s'arrête net sur chaque silence de Gary
groove(0,w("regle",-2)-.03,1,1,C1,0,AR);groove(s("gary"),v("sit1"),.8,.8,C1,0,AR);groove(s("good1"),v("stay1")+.1,1,1,C1,0,AR)
groove(s("good2"),v("fetch")+.3,1,1,C1,0,AR);groove(s("work"),s("show"),.5,.6,C1,0,AR)
groove(s("show"),w("laugh",-1)+.5,1.1,1.1,FE,0,AR);groove(s("round1"),s("sat"),1.1,1,FE,0,AR)
def roul(a,b):
    t=a
    while t<b:P(filt(rg.normal(size=3000),900,6000)*np.exp(-np.arange(3000)/700),t,.02+.04*(t-a)/(b-a));t+=.055
put(mus,pad((45,52,57),s("round2")-s("sat"))*.12,s("sat"))
roul(s("round2"),v("round2"));put(mus,pad((45,52,57),2.1)*.12,s("stayed"));roul(s("round3"),v("round3"))
MI=[(57,60,64),(53,57,60)]
for i,n in enumerate((69,68,64,60)):put(mus,piano(n),s("doctor")+i*.3,.15)
groove(w("ten",4),s("how"),.9,.9,FE,0,AR);groove(s("listen"),s("morning"),.8,.9,C1,0,AR)
put(mus,pad((48,55,60),s("crowd")-s("morning"))*.1,s("morning"))
for i,n in enumerate((72,67,64,67)):put(mus,piano(n),s("morning")+.2+i*.6,.08)
groove(s("copy"),w("old",6)-.1,1,1,C1,0,AR);groove(v("old"),s("night"),1.2,1.1,FE,0,AR)
TH=[72,67,69,64,65,60,62,67]
for i in range(6):put(mus,piano(TH[i]+12),s("night")+i*.36,.07)
put(mus,pad((41,47,53),N/SR-v("gn")-.1)*.13,v("gn")+.1)
def rug(d=.9,f0=95):t=T(d);return np.tanh(3*filt(rg.normal(size=len(t)),70,900)+1.6*np.sin(2*np.pi*np.cumsum(f0*(1+.35*np.sin(np.pi*t/d))+18*np.sin(2*np.pi*27*t))/SR))*np.sin(np.pi*t/d)**.6
def scratch(d=.32):t=T(d);return filt(rg.normal(size=len(t))*np.abs(np.sin(2*np.pi*6*t)),600,5200)*np.sin(np.pi*t/d)**.5
def cri(d=.8):t=T(d);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*3.1*t)>0)
def croc(d=.2):t=T(d);return filt(rg.normal(size=len(t)),500,4500)*np.exp(-t*20)*(1+np.sign(np.sin(2*np.pi*45*t)))
def pierre(d=.7):t=T(d);return filt(rg.normal(size=len(t)),300,2400)*(.5+.5*np.sin(2*np.pi*17*t))
P(rug(),.03,.16);P(scratch(),w("regle",-2)-.08,.3)
P(pop(.8),s("rock")+.38,.5);P(shimmer(),s("gary"),.12);P(ding(84),w("gary",3),.2)
def cl_(q):  # réplique de dressage : silence, grillons
    P(cri(.62),v(q)+.12,.05)
cl_("sit1");P(shimmer(),s("good1"),.12);P(ding(88),s("good1"),.15);P(rug(1),s("tyler")+1.05,.2);P(fall(.4),s("teacher")+.3,.03);P(whoosh(.5),s("teacher")+.25,.3)
P(croc(),w("grandma",7)+.55,.45);P(pierre(.75),s("butme"),.15);cl_("stay1");P(shimmer(),s("good2"),.12);P(ding(91),s("good2"),.15)
P(filt(rg.normal(size=int(.9*SR)),900,7000),s("train"),.05);[P(ding(72+i*4),w("train",5)+i*.1,.09) for i in range(5)]
P(whoosh(.4),s("fetch")+.5,.45);P(thud()[:7000],s("fetch")+1.1,.35);P(cri(.7),s("fetch")+1.2,.05)
def rires(t0,d,g):
    for i in range(int(d*16)):
        t=T(.13);f0=rg.uniform(170,420);P(np.tanh(2*sum(np.sin(2*np.pi*f0*k*t*(1-.5*t))/k for k in(1,2,3,4)))*np.sin(np.pi*t/.13),t0+i/16+rg.uniform(0,.04),g*rg.uniform(.5,1),rg.uniform(-.7,.7))
def bravo(t0,d,g):
    for i in range(int(d*60)):P(filt(rg.normal(size=700),700,4500)*np.exp(-np.arange(700)/170),t0+rg.uniform(0,d),g*rg.uniform(.4,1),rg.uniform(-.8,.8))
bravo(w("show",-4),1,.12);rires(w("laugh",-1),.95,.05);P(scratch(),s("bro")-.12,.25)
for q in("round1","round2","round3"):P(ding(79),s(q)-.12,.12);P(boom()[:20000],w(q,2),.2)
P(rug(.5),s("chaos")+.25,.12);P(croc(),s("chaos")+.68,.5);P(croc(),s("chaos")+.95,.35)
for i in range(6):P(step(),w("chaos",5)+.05+i*.17,.14,i*.15)
P(croc(),w("chaos",9)+.35,.5);P(fall(.6),w("chaos",9)+.5,.06)
P(boom()[:30000],s("sat")+.42,.25);P(ding(96),s("sat")+.5,.12)
for i in range(7):P(pop(1.5),w("stayed",2)+i*.18,.16)
P(fall(.8),w("doctor",5)+.2,.06)
for i in range(4):t=T(.28);P(np.sign(np.sin(2*np.pi*(760 if i%2 else 570)*t))*.6*np.sin(np.pi*t/.28)**.2,w("doctor",5)+i*.28,.022)
for i in range(3):P(pop(1+.2*i),s("ten")+i*.18,.2)
P(boom(),w("ten",4),.16);P(shimmer(),v("ten"),.15);bravo(v("ten")-.15,1.1,.15);[P(ding(72+n),v("ten")-.1+i*.09,.16) for i,n in enumerate((0,4,7,12))]
P(ding(88),s("listen")+1.1,.18);P(pop(1.2),w("morning",11)+.35,.45)
# la foule : la même réplique, décalée et transposée, à chaque fenêtre
y,sr=sf.read("../out/en01/voix.wav",dtype="float32");a,b=int(s("crowd")*sr),int(v("crowd")*sr);z=y[a:b]
for i,h in enumerate((.82,1.12,.93,1.24,1.03)):P(np.interp(np.arange(0,len(z),h),np.arange(len(z)),z),s("crowd")+.045*(i+1),.42,(-1)**i*.6)
P(pierre(.6),s("copy")+.1,.1);P(pop(1.2),w("copy",4),.35);P(pop(1.4),w("copy",9),.35)
P(filt(rg.normal(size=int(2*SR)),900,7000)*.8,s("old"),.04);P(boom(),v("old")-.05,.25);P(rug(.8),v("old"),.15);P(croc(),v("old")+.4,.3)
c=w("night",6)+.35;P(step(),c,.8);P(ding(96),c,.05);P(cri(1.1),v("gn")+.1,.018)
P(fall(.5)[::-1],v("gn")+.62,.03);P(boom(),s("twist"),.22);P(boom(),v("twist")+.02,.5);P(whoosh(.25),v("twist")-.05,.3)
mixer(fx_g=.6)
