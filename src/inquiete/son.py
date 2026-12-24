# Musique (originale) + bruitages + mixage -> out/mix_inquiete.wav
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from sons import *
import soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
J=json.load(open("timeline.json"));TL=J["plans"];B=60/J["bpm"];L={l["id"]:l for l in TL};N=int((TL[-1]["end"]+.02)*SR);mus=np.zeros((N,2));fx=np.zeros((N,2));ch=np.zeros((N,2))
s=lambda i:L[i]["start"];v=lambda i:L[i]["voice_end"];e=lambda i:L[i]["end"];w=lambda i,k:L[i]["words"][k][1]
P=lambda x,t,g,p=0:put(fx,x,t,g,p);M=lambda x,t,g,p=0:put(mus,x,t,g,p)
vo,_=sf.read("../../out/voix_inquiete.wav");vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
CH=[(57,60,64),(55,59,62),(53,57,60),(52,56,59)]   # la m, sol, fa, mi : descente qui tourne en rond
AIR=[69,69,72,69,0,0,76,0, 74,74,71,67,0,0,71,0, 69,69,72,69,0,0,77,76, 74,0,71,0,68,0,0,0]
def groove(a,b,g=1,air=1,gros=0):
    k=0
    while a+k*B/2<b-.05:
        t=a+k*B/2;c=CH[(k//8)%4]
        if k%8 in(0,3,6):M(bass(c[0]-24,.24 if gros else .2),t,(.42 if gros else .3)*g)
        if (k%2==0) if gros else (k%8 in(0,5)):M(kick(),t,(.5 if gros else .36)*g)
        if k%4==2:M(clap(),t,(.24 if gros else .15)*g)
        M(hat(80 if k%2==0 else 50),t,(.1 if gros else .06)*g,.25)
        if k%2:M(stab(c,.14),t,(.2 if gros else .14)*g,-.25)
        m=AIR[k%32]
        if m and air:M(marim(m),t,.24*g,.15);gros and M(lead(m,.13),t,.12*g,-.1)
        k+=1
# morceau de voix « t'inquiète » -> choeur (hauteurs décalées)
def bout(id,i):
    a=w(id,i)-.03;b=(w(id,i+1)-.02 if i<2 else v(id));x=vo[int(a*SR):int(b*SR)].copy();n=min(400,len(x)//4);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);return x
def haut(x,r):return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
def choeur(x,t,g=1):
    for r,d,p in((.84,.0,-.6),(.94,.02,.5),(1.12,.012,-.3),(1.26,.028,.7),(1.02,.035,.0)):put(ch,haut(x,r),t+d,.42*g,p)
X=[bout("t1",i) for i in range(3)];X4=[bout("t2",i) for i in range(3)]
def coups(id,g=1):
    for i in range(3):P(thud(),w(id,i),.4*g);P(clap(),w(id,i),.22*g);P(bop([1,1.2,1.5][i]),w(id,i),.2*g)
groove(0,w("t1",0)-.1,.8,0);coups("t1",1.2)
for i in range(3):choeur(X[i],w("t1",i)-.03,1)
P(whoosh(.35),s("origine")-.12,.3);groove(s("origine"),s("moi"),.7,0)
for i,m in enumerate([57,64,69,72,71,67,64,62]):
    t=s("moi")+i*.27
    if t<w("t2",0):M(piano(m),t,.12,(-1)**i*.2)
P(bop(1.2),s("moi")+.02,.25);coups("t2");P(whoosh(.3),v("t2")-.08,.35);P(coin(55,.12),v("t2")+.08,.2)
for i in range(24):P(bop(.8+.05*i),s("vues")+i*.056,.12)
P(ding(84),s("vues")+1.38,.2);P(shimmer(),s("vues")+1.35,.15)
for i in range(6):P(bop(1.5+.1*i),s("vues")+.25+i*.22,.28,(-1)**i*.5)
groove(s("facteur"),w("t3",0)-.05,.8);coups("t3",.7);P(sifflet(400,1300,.35),s("t3")+.18,.1);P(sifflet(1300,250,.38),s("t3")+.52,.1);P(boom(),s("t3")+.93,.5);P(bp(rg.normal(size=int(.35*SR)),2500,9000)*np.exp(-T(.35)*12),s("t3")+.93,.5)
groove(s("coiffeur"),w("coiffeur",-2)-.05,.8)
for i in range(4):P(hat(60),s("coiffeur")+.1+i*.2,.2);P(boucle(),s("coiffeur")+.1+i*.2,.15)
P(triste(),w("coiffeur",-1)-.1,.07);coups("t4")
P(horloge(),s("pote"),.5);[P(horloge(),s("pote")+i*.12,.5,(-1)**i*.3) for i in range(15)];P(buzz(.3),s("pote")+1.6,.08);coups("t6",.8);groove(s("pote"),w("t6",0),.45,0);P(ohh(.4),v("t6")+.1,.05)
P(buzz(.45),s("banque")+.5,.09);[P(horloge(),v("banque")+.1+i*.28,.5,(-1)**i*.3) for i in range(3)];P(grillon(),v("banque")+.15,.1)
D0=L["remix"]["danse"];D1=e("remix");groove(s("remix"),D0-.1,.6,0);P(montee(D0-s("remix")),s("remix"),.16);P(boom(),D0,.35);groove(D0,D1,1.15,1,1);P(vivat(3),D0,.1);P(vivat(2.5),D0+12*B,.14)
for k in range(16):   # refrain : t'inquiète haché sur les temps
    t=D0+k*B;sec=k//4
    if sec in(0,2):
        if k%4<3:x=X[k%4];choeur(x,t,.8);put(ch,x,t,.5)
    elif sec==1 and k%4==3:choeur(X[2],t,.9)
    elif sec==3:
        for q in(0,.5):x=haut(X[k%2][:int(.2*SR)],[1,1.12,1.26,1.5][k%4]);put(ch,x,t+q*B,.7,(-1)**k*.3)
for q in range(4):P(coin(57+[0,3,5,3][q],.16),D0+(4+q)*B,.3)
groove(s("copie"),s("kevin"),.7,0);[P(whoosh(.22),s("copie")+i*.27,.22,(-1)**i*.5) for i in range(5)]
for i in range(5):choeur(haut(X[i%3],1+.1*i),s("copie")+.1+i*.25,.12)
groove(s("kevin"),v("kevin"),.55);[P(ding(96+i%2*3),s("kevin")+.2+i*.45,.03) for i in range(6)];P(bp(rg.normal(size=int(.5*SR)),3000,11000)*np.exp(-T(.5)*9),v("kevin")+.38,.6);P(ding(98),v("kevin")+.38,.14)
groove(s("maire"),e("maire")-.1,.55);[P(coin(56+i%2*3,.18),s("maire")+.35+i*.4,.16) for i in range(5)]
P(sifflet(1300,160,.75),s("jamais")+.75,.15);P(boom(),s("jamais")+1.32,.45);P(coin(54,.25),s("jamais")+1.65,.35)
for i,m in enumerate([72,76,79,76,77,74,71,67]):M(pluck(m,.5),s("mamie")+i*.3,.13,(-1)**i*.2)
P(ding(91),v("mamie")+.03,.12);P(ohh(.35),v("mamie")+.4,.04)
P(ding(84),s("plus")+.15,.16);P(triste(),s("plus")+.5,.14)
groove(s("semaine"),v("semaine")-.45,.6);P(buzz(.35),v("semaine")-.35,.09);P(grillon(),v("semaine")+.05,.1)
P(montee(e("refait")-s("refait")),s("refait"),.2);[M(kick(),s("refait")+i*B/2,.35) for i in range(6)]
W=[w("ca",i) for i in(0,2,4)];[(P(thud(),t,.5),P(clap(),t,.3),M(stab([m,m+3,m+7],.3),t,.35)) for t,m in zip(W,(57,60,64))];groove(W[2]+.2,e("ca"),1,1,1);P(vivat(1.2),W[2],.16);P(boom(),W[2],.3)
groove(s("lendemain"),e("lendemain")-.15,.6);P(buzz(.4),s("lendemain")+1.2,.1);P(triste(),s("lendemain")+1.3,.08)
for i,m in enumerate([72,76,79,76,77,74,71,67,72,76]):
    t=s("crepes")+i*.3
    if t<w("crepes",-3):M(pluck(m,.5),t,.13,(-1)**i*.2)
[P(bop(.7+.04*i),s("crepes")+.1+i*.14,.2) for i in range(12)];P(boom(),w("crepes",-3)-.02,.3);P(triste(),v("crepes")+.05,.12)
coups("t5",1.1);groove(v("t5")-.1,e("t5"),.8,0,1);P(ding(88),v("t5")-.05,.15)
vo=sosfilt(butter(2,85,"high",fs=SR,output="sos"),vo);vo=np.tanh(vo*2.2)/1.5
en=np.convolve(np.abs(vo),np.ones(4410)/4410,"same");duck=1-.45*np.clip(en/.08,0,1)
ir=rg.normal(size=int(.6*SR))*np.exp(-T(.6)*10);ir/=np.sqrt((ir**2).sum());m=mus*.6*duck[:,None];m=m+.13*np.stack([fftconvolve(m[:,k],ir)[:N] for k in(0,1)],1)
ch=np.tanh(ch*2)/1.7;ch=ch+.2*np.stack([fftconvolve(ch[:,k],ir)[:N] for k in(0,1)],1);x=.8*fx*(.6+.4*duck)[:,None];pk=0
# sans_voix : le choeur du refrain reste, il fait partie de la chanson
for nom,z in(("mix_inquiete",vo[:,None]+m+x+ch*.8),("mix_inquiete_sans_voix",m+x+ch*.8)):
    z=np.tanh(z*.95);z[-900:]*=np.linspace(1,0,900)[:,None];pk=pk or np.abs(z).max();sf.write(f"../../out/{nom}.wav",z/pk*.93,SR)
r=lambda q:round(float(20*np.log10(np.sqrt((q**2).mean())+1e-9)),1);print("voix",r(vo[en>.02]),"musique",r(m),"bruitages",r(x),"choeur",r(ch[int(D0*SR):int(D1*SR)]))
