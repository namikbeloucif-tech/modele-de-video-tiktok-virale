import sherpa_onnx as so,numpy as np,soundfile as sf,json,sys,os,glob
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","modeles","")
D=glob.glob(M+"d_*supertonic-3*/*/")[0]; A=glob.glob(M+"d_*parakeet*/*/")[0]
# langue de l'épisode : fichier episodes/<EP>/langue (« en »), sinon français
def langue():
    for a in sys.argv[1:2]:
        f=os.path.join(os.path.dirname(os.path.abspath(__file__)),"episodes",a,"langue")
        if os.path.exists(f):return open(f).read().strip()
    return "fr"
LG=langue()
def tts():
    c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
      duration_predictor=D+"duration_predictor.int8.onnx",text_encoder=D+"text_encoder.int8.onnx",vector_estimator=D+"vector_estimator.int8.onnx",
      vocoder=D+"vocoder.int8.onnx",tts_json=D+"tts.json",unicode_indexer=D+"unicode_indexer.bin",voice_style=D+"voice.bin"),num_threads=4))
    return so.OfflineTts(c)
def say(t,text,sid,speed):
    g=so.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=16; g.extra={"lang":LG}
    a=t.generate(text,g); return np.array(a.samples,dtype=np.float32),a.sample_rate
def asr():
    return so.OfflineRecognizer.from_transducer(encoder=A+"encoder.int8.onnx",decoder=A+"decoder.int8.onnx",joiner=A+"joiner.int8.onnx",tokens=A+"tokens.txt",num_threads=4,model_type="nemo_transducer")
def hear(r,x,sr):
    s=r.create_stream(); s.accept_waveform(sr,x); r.decode_stream(s); return s.result
def asr2():  # deuxième écoute, indépendante de la première
    W=glob.glob(M+"d_*whisper*/*/")[0];n=glob.glob(W+"*encoder.int8.onnx")[0].replace("encoder.int8.onnx","")
    return so.OfflineRecognizer.from_whisper(encoder=n+"encoder.int8.onnx",decoder=n+"decoder.int8.onnx",tokens=n+"tokens.txt",language=LG,task="transcribe",num_threads=4)
_ph=None
def phon(texte):  # suite de sons (phonèmes) : « voix » et « voie » sont égaux, « ennuyeuse » et « éneuse » non
    global _ph
    if _ph is None:
        import espeakng_loader;from phonemizer.backend.espeak.wrapper import EspeakWrapper;from phonemizer.backend import EspeakBackend
        EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path());_ph=EspeakBackend({"fr":"fr-fr","en":"en-us"}[LG],with_stress=False,language_switch="remove-flags")
    import re
    t=re.sub(r"[-.,!?:;«»\"]"," ",texte.lower());return re.sub(r"[\s\-‿]","",_ph.phonemize([t],strip=True)[0])
