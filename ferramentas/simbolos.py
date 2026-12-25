# símbolos dos xogos: colle o debuxo de liñas planas de ICN e dálle acabado (contorno por pezas, luz arriba-esquerda, sombra, fondo). uso: sim.py [xogos]
import asyncio,sys,os,base64,io
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
from playwright.async_api import async_playwright
N=560;INK=np.array([36,22,61.])
JS="""([k,N])=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');ICN_.go(x,k,N/2,N/2,N*.8);return [c.toDataURL(),G_[k].bg]}"""
yy,xx=np.mgrid[0:N,0:N]/(N-1.)
def fondo(h,seed):
    b=np.array([int(h[i:i+2],16) for i in(1,3,5)],float);d=np.hypot(xx-.42,yy-.36);l=np.clip(1-d/.75,0,1)[...,None];o=b+(255-b)*.30*l**1.4;o=o*(1-.30*np.clip((d-.38)/.75,0,1)[...,None])
    a=np.arctan2(yy-.56,xx-.5);r=(np.floor(a/(np.pi/9))%2==0)&(np.hypot(xx-.5,yy-.56)>.0);return o+(255-o)*.055*r[...,None]
def acaba(im,bg,k):
    a=np.asarray(im,float);al=a[...,3]/255;rgb=a[...,:3];S=al>.5;flat=(rgb//6).astype(int);key=flat[...,0]*4096+flat[...,1]*64+flat[...,2];key[~S]=-1
    u,c=np.unique(key[S],return_counts=True);P=u[c>N*N*.0004];cols=np.array([[(p//4096)*6+3,(p//64%64)*6+3,(p%64)*6+3] for p in P],float)
    if len(P)==0:return None
    # cores moi próximas xúntanse (degradados e transparencias)
    lab=np.full((N,N),-1);D=((rgb[S][:,None,:]-cols[None])**2).sum(2);lab[S]=D.argmin(1);lab_=lab+1
    lab_=nd.median_filter(lab_,7);S2=S.copy();lab_[~S2]=0;bad=S2&(lab_==0);lab_[bad]=lab[bad]+1
    out=np.zeros((N,N,3));out[S2]=cols[np.clip(lab_[S2]-1,0,len(cols)-1)]
    sh=lambda m,d:nd.shift(m.astype(np.uint8),(d,d),order=0)>0
    for q in range(1,len(cols)+1):
        L,n=nd.label(lab_==q)
        for i,sl in enumerate(nd.find_objects(L)):
            m0=L[sl]==i+1;ar=m0.sum()
            if ar<240:continue
            m=np.pad(m0,30);h=min(m0.shape);d=int(np.clip(h*.11,3,17));hi=m&~sh(m,d);lo=m&~sh(m,-int(d*1.25))
            ys,xs=sl;v=out[ys,xs];mm=m0;g=np.linspace(1.07,.93,m0.shape[0])[:,None,None];w=v*g
            lum=cols[q-1].mean();H=hi[30:-30,30:-30]&mm;O=lo[30:-30,30:-30]&mm
            w=np.where(O[...,None],w*.80+np.array([40,20,70])*.06,w);w=np.where((H&~O)[...,None],w+(255-w)*(.42 if lum<225 else .0),w);out[ys,xs]=np.where(mm[...,None],w,v)
    # contorno: por fóra groso, entre pezas fino
    ed=np.zeros((N,N),bool)
    for ax in(0,1):
        e=(np.diff(lab_,axis=ax)!=0);ed|=np.pad(e,[(0,1),(0,0)] if ax==0 else [(0,0),(0,1)])
    dist=nd.distance_transform_edt(~ed);dout=nd.distance_transform_edt(~S2)
    inn=np.clip(3.4-dist,0,1)*S2;ext=np.clip(9.5-dout,0,1)*(~S2);out=np.clip(out,0,255);out=out*(1-inn[...,None])+INK*inn[...,None]
    A=np.maximum(S2,ext);col=np.where(S2[...,None],out,INK)
    som=nd.gaussian_filter(nd.shift(A.astype(float),(15,6)),9)*.42;f=fondo(bg,0);f=f*(1-som[...,None])+INK*.55*som[...,None]
    f=f*(1-A[...,None])+col*A[...,None];return Image.fromarray(np.clip(f,0,255).astype(np.uint8))
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();t=await b.new_page();await t.goto('http://localhost:8123/x.html?local');await t.wait_for_timeout(600);K=sys.argv[1:] or await t.evaluate("()=>GK_");os.makedirs('sim',exist_ok=True)
        for k in K:
            u,bg=await t.evaluate(JS,[k,N]);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');o=acaba(im,bg,k);o.resize((256,256),Image.LANCZOS).save(f'sim/{k}.png')
        await b.close()
asyncio.run(m())
