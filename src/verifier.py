import sys
from voix import *
import difflib
EP=sys.argv[1];x,sr=sf.read(sys.argv[2],dtype="float32");A=[asr(),asr2()]
for l,st in zip(json.load(open(f"episodes/{EP}/timeline.json")),json.load(open(f"episodes/{EP}/story.json"))):
    seg=np.concatenate([np.zeros(3200,np.float32),x[max(0,int((l["start"]-.08)*sr)):int((l["voice_end"]+.1)*sr)],np.zeros(9000,np.float32)]);h=[hear(r,seg,sr).text for r in A];c=phon(st[2]);q=[difflib.SequenceMatcher(None,c,phon(z),autojunk=False).ratio() for z in h]
    print(l["id"],*["%.2f"%z for z in q],"" if min(q)>.985 else h)
