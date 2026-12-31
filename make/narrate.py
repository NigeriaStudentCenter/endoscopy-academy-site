# Records the 24 guide films. Same free-tier Azure Speech key as the other courses; voice en-GB-SoniaNeural.
import json,os,re,sys,subprocess,html
from concurrent.futures import ThreadPoolExecutor
import azure.cognitiveservices.speech as sp
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=root+'/audio';os.makedirs(out,exist_ok=True)
env=dict(l.strip().split('=',1) for l in open(os.path.expanduser('~/code/Claude Project/deck2video/.env')) if '=' in l and not l.startswith('#'))
N=json.loads(subprocess.check_output(['node','-e',f"globalThis.EA={{}};require('vm').runInThisContext(require('fs').readFileSync('{root}/data/assess.js','utf8'));console.log(JSON.stringify(EA.narration))"]))
jobs=[(f"m{i+1}{'ab'[j]}",t) for i,p in enumerate(N) for j,t in enumerate(p)]
def run(job):
    id,t=job;parts=[x for x in re.split(r'(?<=[.?!])\s+',t) if x]
    s="<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-GB'><voice name='en-GB-SoniaNeural'><prosody rate='-5%'>"
    for i,x in enumerate(parts): s+=f"<bookmark mark='{i}'/>{html.escape(x,quote=False)} "
    s+="</prosody></voice></speak>"
    cfg=sp.SpeechConfig(env['SPEECH_KEY'].strip('"\''),env['SPEECH_REGION'].strip('"\''));cfg.set_speech_synthesis_output_format(sp.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3)
    sy=sp.SpeechSynthesizer(cfg,sp.audio.AudioOutputConfig(filename=f"{out}/{id}.mp3"));m=[]
    sy.bookmark_reached.connect(lambda e:m.append([int(e.text),round(e.audio_offset/1e7,2)]))
    r=sy.speak_ssml_async(s).get()
    if r.reason!=sp.ResultReason.SynthesizingAudioCompleted: return id,None,r.cancellation_details.error_details
    return id,[[parts[i],a] for i,a in m],round(r.audio_duration.total_seconds(),1)
T={}
with ThreadPoolExecutor(3) as x:
    for id,m,d in x.map(run,jobs):
        print(id,d);
        if m: T[id]={'d':d,'s':m}
open(root+'/data/narration-times.js','w').write('// made by make/narrate.py\nEA.films='+json.dumps(T,ensure_ascii=False)+';\n')
