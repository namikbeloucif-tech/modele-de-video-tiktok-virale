import sys;sys.path.insert(0,".")
from sonlib import *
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
mixer()
