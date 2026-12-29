"""A muiñeira de sempre: as mesmas ondas, voces e forma có primeiro sintetizador do xogo (AU.play en src/audio.js), máis percusión galega gravada.
 Catro voltas: melodía, melodía, volta sen melodía (mandan pandeireta e bombo) e melodía cunha oitava máis nas notas graves"""
import json,random,numpy as np
from scipy.signal import butter,sosfilt
SR=44100;S=json.load(open('vellos.json'))['T'][0];d=1/7.2;N=S['n']*8
def rende():
    L=round(N*4*d*SR);y=np.zeros((L,2));rn=np.random.default_rng(3);hz=lambda m:440*2**((m-69)/12)
    def pon(t,x):i=(round(t*SR)+np.arange(len(x)))%L;y[i]+=x[:,None]
    def osc(f,t,D,v,ty):
        n=int(D*SR);q=np.arange(n)/SR;w=np.zeros(n)
        for h in range(1,int(16000/f)+1,2):w+=np.sin(2*np.pi*f*h*q)*(4/np.pi/h if ty=='s' else 8/np.pi**2/h**2*(-1)**((h-1)//2))
        g=np.where(q<.008,v*q/.008,v*(.0008/v)**(np.clip(q-.008,0,None)/(D-.008)));pon(t,w*g)
    def noi(t,D,v,f,ty):
        n=int(D*SR);q=np.arange(n)/SR;pon(t,sosfilt(butter(2,f,ty,fs=SR,output='sos'),rn.uniform(-1,1,n))*v*(.0008/v)**(q/D))
    for k in range(N*4):
        ro=k//N;j=k%N;b=j//S['n'];e=j%S['n'];t=k*d;m=S['mel'][j]
        if m and ro!=2:osc(hz(m+(12 if ro==3 and m<77 else 0)),t,d*.95,.022 if ro==3 else .032,'s')
        if e in S['b']:i=S['b'].index(e);osc(hz(S['bas'][b]+(7 if i else 0)),t,d*2,.13,'t');noi(t,.05,.09,220,'low')
        if e in S['a']:
            for q in S['aco'][b]:osc(hz(q),t,d*.7,.016,'s')
    return y
def percu():
    """[tempo, dura, instrumento, nota, forza]: pandeireta en 6/8, bombo, cunchas e un repique para rematar cada volta"""
    r=random.Random(5);R=[];K=('D',8)
    def p(k,no,v):R.append((max(0,round(k*d+(r.uniform(-.003,.003) if k else 0),4)),.12,K,no,max(1,min(127,int(v*r.uniform(.94,1.06))))))
    for ro in range(4):
        for b in range(8):
            o=(ro*8+b)*6;fin=b==7;so=ro==2
            for e,v in enumerate((104,54,74,96,54,78)):
                if fin and e>=3:continue
                p(o+e,54,v*(1 if so or ro==3 else .82))
            if fin:
                for i in range(6):p(o+3+i*.5,54,62+i*9)
            p(o,41,96);p(o+3,41,70 if not fin else 90)
            if so or b%2:p(o+5,41,58)
            if ro in(1,3) or so:
                for e in((0,2,3,5) if not so else (0,1,2,3,5)):p(o+e,76,62 if e%3==0 else 44)# cunchas
    return R,N*4*d
