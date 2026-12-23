import sherpa_onnx as so,numpy as np,soundfile as sf,json,sys,os,glob
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","modeles","")
D=glob.glob(M+"d_*supertonic-3*/*/")[0]; A=glob.glob(M+"d_*parakeet*/*/")[0]
def tts():
    c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
      duration_predictor=D+"duration_predictor.int8.onnx",text_encoder=D+"text_encoder.int8.onnx",vector_estimator=D+"vector_estimator.int8.onnx",
      vocoder=D+"vocoder.int8.onnx",tts_json=D+"tts.json",unicode_indexer=D+"unicode_indexer.bin",voice_style=D+"voice.bin"),num_threads=4))
    return so.OfflineTts(c)
def say(t,text,sid,speed):
    g=so.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=16; g.extra={"lang":"fr"}
    a=t.generate(text,g); return np.array(a.samples,dtype=np.float32),a.sample_rate
def asr():
    return so.OfflineRecognizer.from_transducer(encoder=A+"encoder.int8.onnx",decoder=A+"decoder.int8.onnx",joiner=A+"joiner.int8.onnx",tokens=A+"tokens.txt",num_threads=4,model_type="nemo_transducer")
def hear(r,x,sr):
    s=r.create_stream(); s.accept_waveform(sr,x); r.decode_stream(s); return s.result
