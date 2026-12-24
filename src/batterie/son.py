# Musique (originale) + bruitages + mixage -> out/mix_batterie.wav
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from sons import *
import soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
J=json.load(open("timeline.json"));TL=J["plans"];B=60/J["bpm"];L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR);mus=np.zeros((N,2));fx=np.zeros((N,2))
s=lambda i:L[i]["start"];v=lambda i:L[i]["voice_end"];e=lambda i:L[i]["end"];w=lambda i,k:L[i]["words"][k][1]
P=lambda x,t,g,p=0:put(fx,x,t,g,p);M=lambda x,t,g,p=0:put(mus,x,t,g,p)
CH=[(57,60,64),(53,57,60),(60,64,67),(55,59,62)]   # la m, fa, do, sol
AIR=[76,0,76,74,0,72,0,69, 72,0,0,72,74,0,69,0, 79,0,79,76,0,74,0,72, 74,0,71,0,67,0,71,0]
def groove(a,b,g=1,air=1):
    k=0
    while a+k*B/2<b-.05:
        t=a+k*B/2;c=CH[(k//8)%4]
        if k%4==0:M(kick(),t,.38*g);M(bass(c[0]-24,.2),t,.3*g)
        if k%4==3:M(bass(c[0]-12,.14),t,.22*g)
        if k%4==2:M(clap(),t,.14*g)
        if k%2:M(stab(c,.13),t,.17*g,-.25)
        M(hat(80),t,.06*g,.25);m=AIR[k%32]
        if m and air:M(marim(m),t,.24*g,.15)
        k+=1
def boite(a,b,g=1):   # musique de soirée
    k=0;ri=[69,0,69,72,0,69,74,72]
    while a+k*B/2<b-.05:
        t=a+k*B/2;c=CH[(k//8)%4]
        if k%2==0:M(kick(),t,.5*g)
        else:M(bass(c[0]-24,.18),t,.36*g);M(hat(45),t,.12*g,.2)
        if k%4==2:M(clap(),t,.2*g)
        M(stab(c,.14),t,.13*g,-.3 if k%2 else .3)
        if ri[k%8]:M(lead(ri[k%8],.12),t,.1*g)
        k+=1
def doux(a,b,g=1,ry=.5):   # piano de la cuisine
    k=0;ar=[0,1,2,1]
    while a+k*ry<b-.05:
        t=a+k*ry;c=CH[(k//8+1)%4];M(piano(c[ar[k%4]]+12),t,.12*g,(-1)**k*.2)
        if k%8==0:M(piano(c[0]-12),t,.14*g)
        k+=1
def perd(t,n=6,g=1):   # batterie qui se vide
    for i in range(n):P(bop(1.7-.17*i),t+i*.075,.3*g)
def gagne(t,n=6,g=1):
    for i in range(n):P(bop(.8+.17*i),t+i*.075,.3*g)
def off(t,g=1):   # extinction : sifflement qui descend puis le corps au sol
    P(sifflet(1100,90,.5),t,.16*g);P(thud(),t+.42,.8*g);P(tissu(),t+.44,.4*g)
def bip(t,n=1,g=.12):
    for i in range(n):P(ding(93),t+i*.35,g)
c=w("zero",-1)+.12
groove(0,c,1);bip(s("zero")+.1,3,.07);off(c+.12,1.1);P(ohh(.7),c+.65,.1)
u=v("vocal")-.35;groove(s("vocal"),u+.3,.8);P(vibreur(),s("vocal")+.02,.1);P(bop(1.4),s("vocal")+.35,.3);perd(u);P(triste(),u+.35,.08)
u=v("visio")-.3;P(vibreur(),s("visio"),.2);P(vibreur(),s("visio")+.55,.16);groove(s("visio"),u,.55,0);perd(u);off(u+.5)
u=v("tonton")-.1;groove(s("tonton"),u,.8);perd(u);P(sifflet(1100,90,.3),u+.3,.13);P(thud(),u+.7,.8);P(tissu(),u+.72,.5)
u=v("tour")-.05;groove(s("tour"),w("tour",-3),.7);P(triste(),s("tour")+1.1,.06)
for i in range(6):off(u+i*.13,.6)
P(boom(),u+1.2,.25);P(buzz(.4),u+.75,.07)
doux(s("annule"),v("desolee")-.25,1,.5);P(vibreur(),s("desolee"),.14);u=v("desolee")-.25;gagne(u,9);P(shimmer(),u+.1,.2);groove(u,e("desolee"),1.1);P(vivat(1.6),u+.2,.12)
a=w("moi",3)-.05;groove(s("moi"),a,.7,0);boite(a,v("viens")-.4,.6);P(whoosh(.5),a-.2,.35);P(vivat(2.5),a,.05);P(buzz(.3),w("moi",-6),.08);bip(w("moi",-6),2)
groove(s("canard"),e("canard"),1);P(coin(60,.28),s("canard")+.5,.35);P(coin(58,.25),v("canard")+.15,.42);P(coin(64,.18),v("canard")+.5,.35);gagne(w("canard",3),9,.6)
perd(v("karaoke")-.3,3);P(whoosh(.5),v("karaoke")+.05,.4);P(buzz(.35),v("karaoke")-.3,.08)
boite(v("viens")-.4,s("cuisine")-.03,.6);perd(v("viens")-.4,3);perd(v("vie")-.35,4);bip(v("vie")+.05,2);P(triste(),v("vie")+.1,.07)
P(whoosh(.35),s("cuisine")-.1,.3);P(thud(),s("cuisine")+1.25,.4)
for t in np.arange(s("cuisine")+.05,s("surprise"),B):M(lp(kick(),160),t,.13)   # la fête, derrière le mur
doux(s("cuisine")+1.3,s("rien"),.9);P(shimmer(),w("fille",4)-.1,.13);bip(w("fille",7),2,.08)
for i in range(3):P(tissu(),s("rien")+1.9+i*.55,.3,(-1)**i*.4)
doux(s("rien"),s("monte"),.7,1.0);gagne(v("rien")+.05,7,.6)
for i,k in enumerate((0,3,4)):gagne(w("monte",k)-.05,4+i,.8);M(stab([m+12+[0,2,5][i] for m in(60,64,67)],.4),w("monte",k),.22)
doux(s("monte"),v("demain"),1.1,.25);P(ding(88),w("demain",-2),.1)
t=w("cent",0)-.02;P(shimmer(),t,.25);gagne(t,9,.8);P(ding(84),t+.3,.16);doux(t,e("cent"),1.3,.25);P(vivat(1.2),t+.1,.06)
P(boom(),s("surprise"),.45);a=s("surprise")+.75;P(whoosh(.4),a-.25,.5);boite(a,s("eteints")+.35,.75);P(vivat(3),a,.16);P(coin(57,.25),a+.15,.4);P(coin(62,.2),a+.75,.35);perd(a+.5,8,.9);bip(v("surprise")+.2,3,.1)
P(sifflet(1000,80,.45),s("eteints")+.35,.15);P(sifflet(800,70,.45),s("eteints")+.45,.12);P(tissu(),s("eteints")+.8,.4);doux(s("eteints")+.6,e("eteints"),.8);gagne(v("eteints")+.45,2,.8);gagne(v("eteints")+.85,2,.8)
groove(s("fin"),e("fin")-.35,.8);P(coin(60,.3),v("fin")+.12,.42);P(ding(88),v("fin")+.4,.1)
vo,_=sf.read("../../out/voix_batterie.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
en=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.45*np.clip(en/.08,0,1)
ir=rg.normal(size=int(.6*SR))*np.exp(-T(.6)*10);ir/=np.sqrt((ir**2).sum());m=mus*.6*duck[:,None];m=m+.13*np.stack([fftconvolve(m[:,k],ir)[:N] for k in(0,1)],1)
x=.8*fx*(.6+.4*duck)[:,None];pk=0
for nom,z in(("mix_batterie",vo[:,None]+m+x),("mix_batterie_sans_voix",m+x)):
    z=np.tanh(z*.95);z[-900:]*=np.linspace(1,0,900)[:,None];pk=pk or np.abs(z).max();sf.write(f"../../out/{nom}.wav",z/pk*.93,SR)
r=lambda q:round(float(20*np.log10(np.sqrt((q**2).mean())+1e-9)),1);print("voix",r(vo[en>.02]),"musique",r(m),"bruitages",r(x))
