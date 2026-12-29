import asyncio,base64,numpy as np,json
from playwright.async_api import async_playwright
def aw(f):
 f=np.maximum(f,1);return (12194**2*f**4)/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))*1.26
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();t=await b.new_page();t.on('pageerror',lambda e:print('ERR',e));await t.goto('http://localhost:8123/mz/i.html')
  R={}
  for i in await t.evaluate("()=>Object.keys(MUSI.IN)"):
   bx=i in('contra','baixo','sub')
   s=await t.evaluate("""async([i,N])=>{const sr=44100,c=new OfflineAudioContext(1,sr*4,sr);let q=9;const X={c,ks:new Map,r:()=>{q=(q*1664525+1013904223)>>>0;return q/4294967296}};X.dry=c.createGain();X.wet=c.createGain();X.dry.connect(c.destination);N.forEach((m,k)=>MUSI.IN[i](X,k*.4,MUSI.hz(m),.36,.8,0));const b=await c.startRendering(),u=new Uint8Array(b.getChannelData(0).buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}""",[i,[33,36,38,40,43,45,36,40] if bx else [64,67,69,72,74,76,79,81]])
   y=np.frombuffer(base64.b64decode(s),np.float32)[:int(3.2*44100)];F=np.fft.rfft(y);f=np.fft.rfftfreq(len(y),1/44100);w=1 if bx else aw(f)
   R[i]=np.sqrt((abs(F*w)**2).sum()*2)/len(y)
  await b.close()
 ld=[k for k in R if k not in('contra','baixo','sub')];ref=np.median([R[k] for k in ld]);rb=np.median([R[k] for k in('contra','baixo','sub')])
 G={k:round(float(np.clip((ref if k in ld else rb)/R[k],.3,3.5)),3) for k in R};print(G);open('mz/gan.js','w').write('window.GAN='+json.dumps(G))
asyncio.run(m())
