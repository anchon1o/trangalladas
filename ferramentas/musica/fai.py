# grava os temas da música: constrúeos co motor (motor.js) nun navegador, iguala o volume e gárdaos en musica/*.mp3. uso: fai.py [ids]
import asyncio,base64,sys,json,os,re,subprocess,numpy as np
from playwright.async_api import async_playwright
OUT=os.environ.get('SAIDA','/home/claude/trangalladas/musica');URL=os.environ.get('URL_MOTOR','http://localhost:8123/mz/i.html');SR=44100
async def m():
 os.makedirs(OUT,exist_ok=True);D=json.load(open('duras.json')) if os.path.exists('duras.json') else {}
 async with async_playwright() as p:
  b=await p.chromium.launch();P=[await b.new_page() for _ in range(3)]
  for t in P:t.on('pageerror',lambda e:print('ERR',e));await t.goto(URL)
  L=[q for q in await P[0].evaluate("()=>MUSI.lista().map(q=>[q.id,q.c,q.nome,MUSI.dura(q)])") if len(sys.argv)<2 or q[0] in sys.argv[1:]]
  async def fai(t):
   while L:
    i,c,n,du=L.pop(0)
    s=await t.evaluate("""async id=>{const b=await MUSI.faise(MUSI.lista().find(q=>q.id==id)),n=b.length,o=new Float32Array(n*2),l=b.getChannelData(0),r=b.getChannelData(1);for(let i=0;i<n;i++){o[2*i]=l[i];o[2*i+1]=r[i]}const u=new Uint8Array(o.buffer);const S=[];for(let i=0;i<u.length;i+=49152)S.push(btoa(String.fromCharCode(...u.subarray(i,i+49152))));return S.join('')}""",i)
    y=np.frombuffer(base64.b64decode(s),np.float32).reshape(-1,2);N=len(y);du=N/SR;y=y/np.sqrt((y**2).mean())*.1
    z=np.concatenate([y,y,y]).astype(np.float32).tobytes()
    ba=['ffmpeg','-v','info','-f','f32le','-ar',str(SR),'-ac','2','-i','-'];fl='highpass=f=40,lowshelf=g=-2:f=110,highshelf=g=4:f=2600,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=160:makeup=1'
    r=subprocess.run(ba+['-af',fl+',ebur128','-f','null','-'],input=z,capture_output=True).stderr.decode();I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
    r=subprocess.run(['ffmpeg','-v','error','-y']+ba[3:]+['-af',f'{fl},volume={-17-I:.2f}dB,alimiter=limit=.8:attack=3:release=60:level=0,atrim=start_sample={N-4410}:end_sample={2*N+11025},asetpts=N/SR/TB','-c:a','libmp3lame','-b:a','96k','-joint_stereo','1',f'{OUT}/{i}.mp3'],input=z,capture_output=True);
    if r.returncode:print(r.stderr.decode()[:300])
    M=y.mean(1);F=abs(np.fft.rfft(M))**2;f=np.fft.rfftfreq(len(M),1/SR);T=F.sum();bd=[round(10*np.log10(F[(f>=a)&(f<e)].sum()/T+1e-9)) for a,e in((30,120),(120,400),(400,1500),(1500,5000),(5000,16000))]
    D[i]=round(du,5);print(i,n,f'{du:.1f}s {I:.1f} LUFS {os.path.getsize(f"{OUT}/{i}.mp3")//1024}KB',bd,flush=True)
  await asyncio.gather(*[fai(t) for t in P]);await b.close()
 json.dump(D,open('duras.json','w'))
asyncio.run(m())
