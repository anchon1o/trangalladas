# o mesmo ca colgadas.py pero grupo a grupo e sen batería: só conta o que soa dese grupo
import json,os,subprocess,numpy as np
from temas import T
from motor import monta
SF='/home/claude/tg/sf';env={**os.environ,'BANCO':SF+'/package/MuseScore_General_Lite.sf3.wasm'}
ids='preparados t0 t1 t4 t5 t9 t11 t13 afondo senfreos contrarreloxo dousrodas cordafrouxa pulso menos cama granfinal estadio heroes asalto'.split();A=[S for S in T if S['id'] in ids];J=[]
for S in A:G,d=monta(S);J.append(dict(id=S['id'],dur=d,g=G,fx={},saida=f'/tmp/c_{S["id"]}.f32'))
json.dump(J,open('/tmp/c.json','w'));print(subprocess.run(['node','son.mjs','/tmp/c.json'],cwd=SF,env=env,capture_output=True,text=True).stderr[:500])
for j in J:
    x=np.fromfile(j['saida'],np.float32).reshape(4,-1,2).mean(2);os.remove(j['saida']);d=j['dur'];o=[]
    for g,y in zip('lbc',x):
        N=8820;y=y[:len(y)//N*N].reshape(-1,N);e=np.sqrt((y**2).mean(1));t=np.arange(len(e))*.2+.1;ac=np.zeros(len(e))
        for a,l,*_ in j['g'][g]:
            for q in(-d,0,d):ac+=(t+.1>a+q)&(t-.1<a+l+q+.45)
        m=ac==0
        if m.sum():o.append(f"{g}: ocos {m.sum()} peor {20*np.log10(e[m].max()/np.median(e[~m])+1e-6):.0f}dB")
    print(j['id'],o)
