"""Grava os temas: motor.py -> son.mjs -> mestura (a melodía sempre por riba do resto) -> musica/*.mp3. uso: fai.py [ids]"""
import sys,os,json,subprocess,re,numpy as np
from scipy.signal import butter,sosfilt
from temas import T,P
from motor import monta
import orixinal
SR=44100;OUT=os.environ.get('SAIDA','mz');os.makedirs(OUT,exist_ok=True);SF='/home/claude/tg/sf'
SEC={'arpa','cel','glock','vib','coro','oohs','cor','corl','trem'}
L=[S for S in T if len(sys.argv)<2 or S['id'] in sys.argv[1:]];D=json.load(open('duras.json')) if os.path.exists('duras.json') else {}
J=[]
for S in L:
    G,d=monta(S);fx={}
    if S['id']=='t0':r,d=orixinal.percu();G=dict(l=[],b=[],c=[],d=r)
    for g in'lbcd':
        ps=[]
        for n in G[g]:
            if n[2] not in ps:ps.append(n[2])
        for i,p in enumerate(ps):
            k=json.dumps(p,separators=(',',':'));pr=p[0]
            fx[k]=dict(pan=64 if g in'bd' or (g=='l' and i==0) else [64,46,84,54,76,40][i%6] if g=='l' else [44,86,62,74,52,80][i%6],rev={'l':46,'b':8,'c':44,'d':22}[g]+(24 if S['c'] in('final','misterio') and g in'lc' else 0),at=34 if pr in(50,63) else 64,cho=30 if pr in(27,89,90,50) or pr in((20,81),(8,62)) else 0)
    J.append(dict(id=S['id'],dur=d,g=G,fx=fx,saida=f'/tmp/{S["id"]}.f32'))
json.dump(J,open('/tmp/j.json','w'))
def corre(i):return subprocess.Popen(['node','son.mjs',f'/tmp/j{i}.json'],cwd=SF,env={**os.environ,'BANCO':SF+'/package/MuseScore_General_Lite.sf3.wasm'},stdout=subprocess.DEVNULL)
for i in(0,1):json.dump(J[i::2],open(f'/tmp/j{i}.json','w'))
q=[corre(i) for i in(0,1) if J[i::2]];[x.wait() for x in q]
def kw(x):# ponderación K aproximada
    s=butter(2,60,'hp',fs=SR,output='sos');h=butter(1,1700,'hp',fs=SR,output='sos');y=sosfilt(s,x,axis=0);return y+.58*sosfilt(h,y,axis=0)
def lu(x):
    if np.abs(x).max()==0:return -99
    y=kw(x);n=SR*4//10;m=len(y)//n;e=(y[:m*n].reshape(m,n,2)**2).mean(1).sum(1);e=e[e>e.max()*1e-2];return 10*np.log10(e.mean()+1e-12)
MOB=butter(3,380,'hp',fs=SR,output='sos')
for S,j in zip(L,J):
    x=np.fromfile(j['saida'],np.float32);x=x.reshape(4,-1,2);os.remove(j['saida']);mi=dict(d=-8,b=-6,c=-8);mi.update(S.get('mix',{}))
    if S['id']=='t0':x=x.copy();y=orixinal.rende();n=min(len(y),x.shape[1]);x=x[:,:n];x[0]=y[:n]
    g={'l':0,**mi};st={}
    if np.abs(x).max()==0:print('BALEIRO',S['id']);continue
    for k,y in zip('lbcd',x):st[k]=y*10**((g[k]-lu(y)-20)/20) if np.abs(y).max()>0 else y*0
    # por un altofalante de móbil (sen graves) a melodía ten que mandar tamén
    a=lu(sosfilt(MOB,st['l'],axis=0));o=lu(sosfilt(MOB,st['b']+st['c']+st['d'],axis=0));f=min(0,a-o-2.5)
    for k in'bcd':st[k]=st[k]*10**(f*(.5 if k=='b' else 1)/20)
    y=sum(st.values());N=len(y);z=np.concatenate([y,y,y]).astype(np.float32).tobytes()
    ba=['-f','f32le','-ar',str(SR),'-ac','2','-i','-'];fl='highpass=f=38,acompressor=threshold=-22dB:ratio=1.8:attack=18:release=180:makeup=1,highshelf=g=1.5:f=5000'
    r=subprocess.run(['ffmpeg','-v','info']+ba+['-af',fl+',ebur128','-f','null','-'],input=z,capture_output=True).stderr.decode();I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
    r=subprocess.run(['ffmpeg','-v','error','-y']+ba+['-af',f'{fl},volume={-17-I:.2f}dB,alimiter=limit={.66 if S['id']=='t0' else .82}:attack=4:release=80:level=0,atrim=start_sample={N-4410}:end_sample={2*N+11025},asetpts=N/SR/TB','-c:a','libmp3lame','-b:a','112k','-joint_stereo','1',f'{OUT}/{S["id"]}.mp3'],input=z,capture_output=True)
    if r.returncode:print(r.stderr.decode()[:300])
    D[S['id']]=round(N/SR,5);print(S['id'],S['nome'],f'{N/SR:.1f}s lonxe-móbil {a-o:.1f} -> {a-o-f:.1f}',[round(lu(v)-lu(st["l"])) for v in st.values()],flush=True)
json.dump(D,open('duras.json','w'))
