# símbolos dos xogos: colle o debuxo de liñas planas de ICN e dálle o acabado do xogo: cor lisa, unha soa sombra plana abaixo á dereita (coma os monigotes), contorno fino e fondo liso cun círculo claro. Os monigotes van tal cal. uso: sim.py [xogos]
import asyncio,sys,os,base64,io
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from playwright.async_api import async_playwright
N=600;INK=np.array([36,22,61.]);SO=np.array([42,18,80.])
JS="""([k,N])=>{const f=m=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');ICM_.on=m;ICN_.go(x,k,N/2,N/2,N*.84);ICM_.on=0;return c.toDataURL()};return [f(0),f(1),G_[k].bg]}"""
yy,xx=np.mgrid[0:N,0:N]/(N-1.)
im_=lambda u:np.asarray(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'),float)
def fondo(h):
    b=np.array([int(h[i:i+2],16) for i in(1,3,5)],float);d=np.hypot(xx-.5,yy-.5);u=np.clip((.445-d)*N,0,1)[...,None];return b+(255-b)*(.17 if b.mean()<215 else 0)*u-(b*.06*u if b.mean()>=215 else 0)
def acaba(A,B,bg):
    raw=A[...,:3];al=A[...,3]/255;mk=(B[...,3]>200)&(B[...,0]>235)&(B[...,2]>235)&(B[...,1]<25)
    S=(al>.5)&~mk;f=fondo(bg);out=raw.copy();lab_=np.zeros((N,N),int)
    if S.any():
        fl=(raw//6).astype(int);key=fl[...,0]*4096+fl[...,1]*64+fl[...,2];u,c=np.unique(key[S],return_counts=True);P=u[c>90]
        if not len(P):P=u[c.argmax():c.argmax()+1]
        cols=np.array([np.median(raw[S&(key==p)],0) for p in P]);px=raw[S];D=((px[:,None,:]-cols[None])**2).sum(2);lab_[S]=D.argmin(1)+1;m=nd.median_filter(lab_,5);lab_=np.where(S&(m>0),m,lab_)
        out[S]=cols[lab_[S]-1]
        for q in range(1,len(cols)+1):
            L,n=nd.label(lab_==q);lum=cols[q-1].mean()
            for i,sl in enumerate(nd.find_objects(L)):
                m0=L[sl]==i+1
                if m0.sum()<900 or lum<75:continue
                r=nd.distance_transform_edt(np.pad(m0,1)).max();d=int(np.clip(r*.30,3,20))
                p=np.pad(m0,30);lo=p&~(nd.shift(p.astype(np.uint8),(-d,-int(d*.8)),order=0)>0);lo=lo[30:-30,30:-30]&m0;v=out[sl];t=.13 if lum>225 else .24;out[sl]=np.where(lo[...,None],v*(1-t)+SO*t,v)
    A0=S;ed=np.zeros((N,N),bool);Lb=np.where(mk,-1,lab_)
    for ax in(0,1):
        e=np.diff(Lb,axis=ax)!=0;a_=np.take(mk,range(0,N-1),ax)|np.take(mk,range(1,N),ax);e=e&~a_;ed|=np.pad(e,[(0,1),(0,0)] if ax==0 else [(0,0),(0,1)])
    inn=np.clip(3.2-nd.distance_transform_edt(~ed),0,1)*A0 if ed.any() else np.zeros((N,N));dout=nd.distance_transform_edt(~A0) if A0.any() else np.full((N,N),99.);ext=np.clip(9-dout,0,1)*(~A0)*(~mk)
    out=out*(1-inn[...,None])+INK*inn[...,None]
    r=f*(1-ext[...,None])+INK*ext[...,None];r=np.where(A0[...,None],out,r)
    ma=np.where(mk,1.,0.);bd=(~mk)&(~A0)&(al>.02)&(nd.distance_transform_edt(~mk)<2.5) if mk.any() else np.zeros((N,N),bool)
    r=np.where(mk[...,None],raw,r);w=al[...,None];r=np.where(bd[...,None],r*(1-w)+raw*w,r);return Image.fromarray(np.clip(r,0,255).astype(np.uint8))
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();t=await b.new_page();await t.goto('http://localhost:8123/x.html?local');await t.wait_for_timeout(600);K=sys.argv[1:] or await t.evaluate("()=>GK_");os.makedirs('sim',exist_ok=True)
        for k in K:
            u,v,bg=await t.evaluate(JS,[k,N]);acaba(im_(u),im_(v),bg).resize((256,256),Image.LANCZOS).save(f'sim/{k}.png')
        await b.close()
asyncio.run(m())
