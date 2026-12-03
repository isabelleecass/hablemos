# Gera audio/<chave>.mp3 para cada texto falado do Hablemos (voz es_AR-daniela-high, Piper)
import json, sys, wave, os, subprocess, unicodedata, tempfile
from concurrent.futures import ProcessPoolExecutor
def chave(t):
    t=unicodedata.normalize('NFC',t.strip())
    h=0x811c9dc5
    b=t.encode('utf-16-le')
    for i in range(0,len(b),2):
        h^=b[i]|(b[i+1]<<8); h=(h*0x01000193)&0xffffffff
    return format(h,'08x')
V=None
def um(args):
    global V
    texto,saida=args
    if os.path.exists(saida): return saida
    if V is None:
        from piper import PiperVoice
        V=PiperVoice.load(os.path.join(os.path.dirname(__file__),'es_AR-daniela-high.onnx'))
    with tempfile.NamedTemporaryFile(suffix='.wav',delete=False) as f: wav=f.name
    with wave.open(wav,'wb') as w: V.synthesize_wav(texto,w)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',wav,'-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.15','-ac','1','-ar','22050','-b:a','40k',saida],check=True)
    os.remove(wav); return saida
if __name__=='__main__':
    textos=json.load(open(sys.argv[1])); dest=sys.argv[2]; os.makedirs(dest,exist_ok=True)
    ks={}
    for x in textos:
        k=chave(x['texto'])
        if k in ks and ks[k]!=x['texto']: sys.exit('colisão de chave: '+k)
        ks[k]=x['texto']
    jobs=[(t,os.path.join(dest,k+'.mp3')) for k,t in ks.items()]
    with ProcessPoolExecutor(4) as ex:
        for i,_ in enumerate(ex.map(um,jobs,chunksize=4),1):
            if i%50==0: print(i,'/',len(jobs),flush=True)
    json.dump(sorted(ks),open(os.path.join(dest,'lista.json'),'w'),separators=(',',':'))
    print('pronto',len(ks))
