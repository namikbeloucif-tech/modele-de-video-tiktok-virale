import sys;sys.path.insert(0,".")
import sonlib
from sonlib import *
sonlib.B=60/118;B=sonlib.B
C1=[(60,64,67),(57,60,64),(53,57,60),(55,59,62)]   # do lam fa sol
MI=[(57,60,64),(53,57,60),(50,53,57),(52,56,59)]
AR=(0,1,2,1,0,2,1,2)
groove(0,s("douche"),1,1,C1,0,AR);groove(s("douche"),s("mardi"),.5,.6,C1,0,AR)
# la chanson de la douche, puis la même chantée par le mur, une octave plus bas
CH=[(0,67),(.25,67),(.5,72),(.95,71),(1.2,67)]
def chant(m,d=.42,k=1):t=T(d);h=f(m)*(1+.012*np.sin(2*np.pi*6*t));ph=2*np.pi*np.cumsum(h)/SR;return sum(np.sin(q*ph)/q**1.5 for q in range(1,6))*np.minimum(1,t*30)*np.minimum(1,(d-t)*14)
for t,m in CH:put(fx,chant(m),s("douche")+.15+t,.07);put(fx,chant(m-12,.5),s("mardi")+.1+t,.12);put(fx,chant(m-12,.4),s("mardi")+.26+t,.05,.6)
groove(s("mardi"),w("hier",6)-.05,1,1,C1,0,AR)
groove(s("cri"),v("cri"),1,1,MI,0,(0,0,1,0,0,2,0,1))
groove(s("demain"),s("heures"),.8,.9,MI,0,AR)
t=s("heures");i=0
while t<s("sonne"):
    put(fx,pop(1.9 if i%2 else 1.5),t,.35,(-1)**i*.3);put(mus,bass(33),t,.2);t+=.34;i+=1
put(mus,pad((45,48,52),s("mur1")-s("sonne"))*.1,s("sonne"));put(mus,pad((41,45,51),v("honte")-s("mur1"))*.12,s("mur1"))
for i,m in enumerate([64,60,57,56]):put(mus,piano(m),s("honte")+i*.36,.12)
put(mus,pad((53,57,60,64),s("voix")-s("finipas"))*.1,s("finipas"))
for i,m in enumerate([65,69,72,76,74,72,69,67,65,69,72,77,76,72,69,67]):
    put(mus,piano(m),s("finipas")+.2+i*.42,.11,(-1)**i*.2)
    if i%4==0:put(mus,piano([41,45,38,43][i//4]),s("finipas")+.2+i*.42,.12)
for i,m in enumerate([72,76,79,84,83,79,76,74,72,76,79,84]):put(mus,piano(m),s("voix")+.1+i*.45,.1,(-1)**i*.25)
groove(s("rire"),v("vingt"),1,1.1,C1,0,AR);groove(s("fin"),N/SR,.8,1,C1,0,AR)
# bruitages
P(pop(1.4),.4,.45);P(boom()[:18000],.4,.12);P(pop(),w("regle",11),.4)
t=T(1.5);P(filt(rg.normal(size=len(t)),2500,9000)*np.minimum(1,t*8)*np.minimum(1,(1.5-t)*6),s("douche"),.12)
for q in("lopez","facteur","paul","moi","hier","demain"):P(whoosh(.25),s(q)-.1,.2);P(pop(),s(q)+.08,.3)
P(pop(1.3),s("lopez")+.7,.35);P(pop(.8),s("soupe")+1.35,.45);P(ding(79),s("soupe")+1.4,.1);P(pop(1.5),s("facteur")+.5,.3);P(pop(.8),w("facteur",9),.45);P(pop(1.6),w("paul",9),.35);P(pop(1.8),w("paul",9)+.75,.3)
for i in range(4):P(pop(1.1+.2*i),s("moi")+.5+i*.42,.3,(-1)**i*.4)
P(rumble(.5),w("hier",6),.4);P(thud(),s("cri"),.3);P(fall(.6),s("porte")+.6,.08);P(boom(),w("demain",6)-.1,.22)
for i in range(5):P(step(),s("coussins")+.4+i*.28,.5,(-1)**i*.3)
c=w("coussins",10);P(whoosh(.5),c-.05,.6);P(thud(),c,.35);[P(step(),c+.45+i*.09,.35) for i in range(5)]
def clang(k):t=T(.5);return sum(np.sin(2*np.pi*k*q*t)*np.exp(-t*(9+q)) for q in(410,1087,1630,2411))/3
i=0;t=s("casserole")+.2
while t<w("casserole",6)-.05:P(clang(1+.13*(i%3)),t,.17,(-1)**i*.5);t+=.196;i+=1
P(fall(.5),w("casserole",7),.07);P(ding(72),w("heures",-1),.16)
P(ding(88),s("sonne")+.25,.18);P(ding(84),s("sonne")+.45,.15);P(whoosh(.4),s("sonne")+.75,.25);P(whoosh(.35),w("montre",4),.3);P(ding(72),s("montre")+2.05,.14)
P(rumble(v("mur1")-s("mur1")),s("mur1"),.28);P(boom(),s("mur1"),.25);P(fall(1.1),s("honte"),.07);P(shimmer(),s("finipas"),.07);P(shimmer(),w("finipas",9),.06)
P(shimmer(),w("mur2",8),.08);P(pop(.8),s("voix")+1.1,.35);P(shimmer(),v("mur3")-.4,.12);P(pop(1.3),s("rire")+.75,.35)
P(rise(1.6),v("vingt")-1.6,.07);P(boom(),s("silence"),.3);P(pop(1.4),s("silence")+.85,.35);P(pop(1.2),s("fin")+.2,.35);P(step(),e0 if (e0:=TL[-1]["end"]-.35) else 0,.6)
mixer(mur=("m","w"))
