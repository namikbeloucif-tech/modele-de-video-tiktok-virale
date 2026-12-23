import sys;sys.path.insert(0,".")
import sonlib
from sonlib import *
sonlib.B=60/116
C1=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)];MI=[(57,60,64),(53,57,60),(60,64,67),(52,56,59)]
AR=(0,1,2,1,2,1,0,1)
groove(0,w("moi",-1)-.05,1,1,C1,0,AR)
# thème de Sami au piano, repris en grand à la fin
TH=[72,71,67,64,65,67,69,67]
def theme(t0,t1,pas=.46,g=.12,up=0,acc=((45,60,64),(41,57,60),(48,60,64),(43,59,62))):
    t=t0;i=0
    while t<t1:
        put(mus,piano(TH[i%8]+up),t,g,(-1)**i*.2)
        if i%4==0:
            c=acc[(i//4)%4];put(mus,piano(c[0]-12+12*(c[0]<42)),t,g*.9)
            for m in c[1:]:put(mus,piano(m),t,g*.4)
        t+=pas;i+=1
theme(s("sami"),w("depart",5)-.1);groove(w("depart",5),v("depart"),.7,.8,MI,0,AR);theme(s("espoir"),s("saisons"))
for k,i in enumerate((0,1,2,4)):
    t=w("saisons",i)
    for m in((57,64,69),(52,59,64),(60,67,72),(53,57,60))[k]:put(mus,piano(m),t,.11)
theme(s("oublie"),v("cache"),.5,.11)
groove(s("enfin"),s("mienne")-.12,1,1,C1,0,AR)
put(mus,pad((45,48,52),s("claque")-s("mienne"))*.1,s("mienne"));put(mus,piano(57),s("mienne")+.1,.16);put(mus,piano(52),s("mienne")+.6,.16)
put(mus,pad((33,40,45),s("avalanche")-s("grise"))*.17,s("grise"))
t=s("grise")
while t<s("avalanche")-.1:put(mus,kick(),t,.35);put(mus,kick(),t+.18,.2);t+=.62-.25*(t-s("grise"))/(s("avalanche")-s("grise"))
groove(s("avalanche"),w("avalanche",6),.7,.75,C1,0,AR);theme(w("avalanche",6),s("debut"),.42,.12)
put(mus,pad((48,55,60,64),s("lettre")-s("debut")-.4)*.13,s("debut")+.4)
theme(s("lettre"),s("course"),.4,.13)
groove(s("course"),s("reste"),1,1.05,C1,0,AR);theme(v("course")-.1,s("reste")-.2,.23,.13,12)
put(mus,pad((53,57,60,64),N/SR-s("reste"))*.11,s("reste"));theme(s("reste")+.1,N/SR-.3,.48,.12)
# bruitages
def papier(d=.16):t=T(d);return filt(rg.normal(size=len(t)),1800,8000)*np.sin(np.pi*t/d)**.7*(.6+.4*np.sin(2*np.pi*31*t))
def miam():t=T(.12);return filt(rg.normal(size=len(t)),200,1400)*np.exp(-t*28)*2.2
for i in range(9):P(papier(.14),.03+i*.19,.16,(-1)**i*.6);P(miam(),.14+i*.21,.3)
P(boom()[:16000],.02,.2);P(ding(84),.02,.12);P(whoosh(.45),w("regle",6)-.05,.3);P(pop(.8),w("regle",6)+.45,.4)
def crayon(t,n):
    for i in range(n):P(papier(.09),t+i*.12,.1)
crayon(s("tiroir")+.1,8);P(whoosh(.25),w("tiroir",4),.3);P(step(),w("tiroir",4)+.8,.6)
P(pop(.7),s("paf")+.55,.55);P(whoosh(.45),s("paf")+.55,.45)
for q,i in(("lopez",4),("facteur",4),("paul",-3)):P(papier(.25),w(q,i),.3);P(pop(),w(q,i)+.05,.35)
P(fall(.5),w("lopez",4)+.35,.06);P(shimmer(),w("facteur",4),.09);P(pop(1.6),w("facteur",-3),.4);P(boom(),w("paul",-3),.2)
for i in range(8):P(step(),s("travail")+.1+i*.3,.35,(-1)**i*.3)
P(whoosh(.35),w("moi",7)-.1,.3);P(fall(.6),w("moi",-1),.09);P(papier(.2),s("sami")+.2,.3);P(pop(1.3),s("sami")+.25,.3)
P(rumble(w("depart",5)-s("depart")),s("depart"),.4);P(pop(1.3),w("depart",5)+.35,.4);P(pop(.9),w("depart",5)+.75,.4);P(pop(1.1),s("espoir")+.35,.3)
for i in(0,1,2):P(whoosh(.5),w("saisons",i)-.12,.3)
P(fall(.6),w("saisons",4),.05);crayon(w("ecris",7),20);P(whoosh(.25),w("cache",5),.3);P(step(),w("cache",5)+1,.6)
P(shimmer(),w("enfin",7),.15);P(ding(88),w("enfin",7),.18);P(fall(.9),s("mienne")+.15,.08)
c=w("claque",3)+.35;P(whoosh(.35),c-.35,.4);P(boom(),c,.55);P(thud(),c,.5);P(buzz(.12),c+.02,.05)
def grince(d=.9):t=T(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(320+90*np.sin(2*np.pi*3*t)+150*t)/SR))*(.5+.5*np.sin(2*np.pi*23*t))*np.sin(np.pi*t/d)
P(grince(),w("grise",-1)-.1,.06);P(rumble(s("avalanche")-s("grise")),s("grise"),.4);P(pop(1.5),w("normale",3)+.3,.35)
a=s("avalanche");P(boom(),a-.12,.26);P(whoosh(1.4,0),a,.22);[P(papier(.12+.1*rg.random()),a+.05+i*.035,.05,(-1)**i*.7) for i in range(46)];P(papier(.25),w("avalanche",6),.3)
P(pop(.9),s("logique")+.4,.3);P(ding(88),v("logique")-.15,.2);P(shimmer(),v("logique")-.1,.1)
def rembobine(d=.42):t=T(d);return np.sin(2*np.pi*np.cumsum(500+1900*(t/d)+260*np.sign(np.sin(2*np.pi*38*t)))/SR)*np.sin(np.pi*t/d)**.4
P(rembobine(),s("debut"),.1);P(whoosh(.42,0),s("debut"),.5)
for i,q in enumerate((.42,1.17,1.92)):P(boom()[:30000],s("debut")+q,.3);P(ding(76+i*4),s("debut")+q+.03,.2);P(papier(.2),s("debut")+q+.05,.25)
P(pop(1.4),s("lettre")+.05,.3);P(whoosh(.3),w("lettre",5)-.05,.3);P(shimmer(),w("lettre",11),.08)
for i in range(6):P(step(),s("course")+.05+i*.19,.5,(-1)**i*.3)
for i in range(3):P(thud()[:6000],w("course",3)+.3+i*.16,.4)
P(shimmer(),v("course"),.16);P(ding(84),v("course")-.05,.15)
P(grince(.7),w("reste",5)-.2,.035);P(shimmer(),w("reste",5),.14);P(whoosh(.55),s("fin"),.4);P(ding(91),s("fin")+.45,.2);P(pop(1.2),w("fin",4)+.5,.4)
mixer(fx_g=.55)
