# miniaturas: escena real de cada xogo co mellor encadre. uso: mini.py [xogos...]; axustes en mini.json {k:[t,x,y,S,n,semente]}
import asyncio,json,sys,os,base64,io
from playwright.async_api import async_playwright
import numpy as np
from PIL import Image
AX=json.load(open('mini.json')) if os.path.exists('mini.json') else {}
JS="""([k,ts,n0,sm])=>{window.NT=1;window.NX=['cores','pataca'].includes(k);let q=sm*7919+1;const R=Math.random;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};try{const m=G_[k],n=Math.max(m.min||2,Math.min(n0,m.max||8)),N=m.even&&n%2?n+1:n,h=[...k].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,sm);const cs=[];for(let i=0;cs.length<N;i++){const c=(h+i*5+(i>>2))%16;if(!cs.includes(c))cs.push(c)}
const mk=()=>{const g={demo:1,t:0,T:m.T,n:N,vo:1,acc:new Map,lag:0,sfx(){},note(){},shake(){},conf(){},buzz(){},pad(p,f){Object.assign(p.pl.f,f)},end(){g.over=1}};g.P=cs.map((ch,i)=>({pl:{bot:1,name:'',ch,f:{},sk:1},i,ch,col:CH_[ch].col,sk:.95+.1*Math.random(),score:0}));m.init(g);return g};let g=mk();const c=document.createElement('canvas');c.width=1600;c.height=900;const x=c.getContext('2d'),o=[];let f=0;for(const t of ts){while(f<t&&!g.over){g.t+=.02;f+=.02;for(const p of g.P)if(!p.fin)m.bot(g,p,.02);m.upd(g,.02)}x.save();x.fillStyle=m.bg;x.fillRect(0,0,1600,900);m.draw(x,g);x.restore();o.push([f,c.toDataURL('image/jpeg',.93)])}return o}catch(e){return 'ERR '+e.message}finally{Math.random=R}}"""
def enc(im):
    a=np.asarray(im.resize((160,90),Image.BILINEAR),float);dx=np.abs(np.diff(a,axis=1,append=a[:,-1:])).sum(2);dy=np.abs(np.diff(a,axis=0,append=a[-1:])).sum(2);e=np.minimum(dx+dy,160)
    e[82:]=0;I=np.pad(e.cumsum(0).cumsum(1),((1,0),(1,0)));best=(-1e9,)
    s=lambda x,y,w,h:I[y+h,x+w]-I[y,x+w]-I[y+h,x]+I[y,x]
    for S in(46,56,68):
        for y in range(0,82-S+1,2):
            for x in range(0,160-S+1,2):
                m=S//5;v=s(x+m,y+m,S-2*m,S-2*m)*1.5+s(x,y,S,S);b=s(x,y,S,1)+s(x,y+S-1,S,1)+s(x,y,1,S)+s(x+S-1,y,1,S)
                v=v/(S**1.25)-b*S/(S**1.25)*.42
                if v>best[0]:best=(v,x*10,y*10,S*10)
    return best
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();t=await b.new_page();t.on('pageerror',lambda e:print('ERR',e));await t.goto('http://localhost:8123/mini.html?local');await t.wait_for_timeout(700);await t.evaluate("()=>document.fonts.ready")
        K=sys.argv[1:] or await t.evaluate("()=>GK_");os.makedirs('mini',exist_ok=True);D={}
        for k in K:
            a=AX.get(k);ts=[a[0]] if a else [3.2,5.5,8.5,12.5];r=await t.evaluate(JS,[k,ts,(a[4] if a and len(a)>4 else 3),(a[5] if a and len(a)>5 else 3)])
            if isinstance(r,str):print(k,r);continue
            B=None
            for f,u in r:
                im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
                e=(0,*a[1:4]) if a else enc(im)
                if B is None or e[0]>B[0][0]:B=(e,im,f)
            (v,x,y,S),im,f=B;im.crop((x,y,x+S,y+S)).resize((256,256),Image.LANCZOS).save(f'mini/{k}.png');D[k]=[round(f,1),x,y,S]
        old=json.load(open('mini_auto.json')) if os.path.exists('mini_auto.json') else {};old.update(D);json.dump(old,open('mini_auto.json','w'));await b.close()
asyncio.run(m())
