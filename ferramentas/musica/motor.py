"""Converte cada partitura en notas por grupo (melodía, baixo, acompañamento, percusión) e revisa a harmonía. uso: motor.py [revisa]"""
import re,json,sys,random
from temas import T,P
NN=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11);SO='FCGDAEB'
def abc(s,ks,bar):
    R=[];b0=0
    for k,b in enumerate(s.split('|')):
        t=0
        for a,n,o,d,q in re.findall(r"([_^=]?)([A-Ga-gz])([,']*)(\d*)(/2)?",b):
            d=(int(d) if d else 1)*(.5 if q else 1)
            if n!='z':
                N=n.upper();x=60+NN[N]+(12 if n.islower() else 0)
                if a=='^':x+=1
                elif a=='_':x-=1
                elif a!='=':x+=(1 if ks>0 and N in SO[:ks] else -1 if ks<0 and N in SO[::-1][:-ks] else 0)
                x+=12*(o.count("'")-o.count(','));R.append((b0+t,d,x))
            t+=d
        if t!=bar:print('  !! compás',k+1,'suma',t,'de',bar,':',b)
        b0+=bar
    return R
QU={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'maj7':(0,4,7,11),'m7b5':(0,3,6,10),'6':(0,4,7,9),'m6':(0,3,7,9),'mM7':(0,3,7,11),'dim7':(0,3,6,9)}
def cor(s):
    a,b,k=re.match(r'^([A-G])([#b]?)(.*)$',s).groups();return (NN[a]+(1 if b=='#' else -1 if b=='b' else 0))%12,QU[k]
def harmo(S,sec):
    m=S['m'];R=[]
    for i,c in enumerate(sec[0].split()):
        cs=c.split(',');R+=[(i*m+j*m/len(cs),m/len(cs),cor(x)) for j,x in enumerate(cs)]
    return R
def pats(p,i):q=p.split('|');return q[i%len(q)]
def esvara(R,p,M,tm,v):
    """frauta de émbolo: cada frase é un só son que esvara dunha nota á outra, máis tempo canto maior é o salto"""
    import math
    Fr=[]
    for x,d,no in M:
        if Fr and abs(Fr[-1][-1][0]+Fr[-1][-1][1]-x)<.01 and len(Fr[-1])<8 and x%16:Fr[-1].append((x,d,no))
        else:Fr.append([(x,d,no)])
    for f in Fr:
        a=tm(f[0][0]);b=tm(f[-1][0]+f[-1][1])-.12;ba=sorted(n for _,_,n in f)[len(f)//2];B=[];t=a
        while t<b:
            i=max(k for k,(x,_,_) in enumerate(f) if tm(x)<=t+1e-6);no=f[i][2]
            if i+1<len(f):
                t1=tm(f[i+1][0]);du=min(.06+.035*abs(f[i+1][2]-no),.38,(t1-tm(f[i][0]))*.6);q=(t-(t1-du))/du
                if q>0:q=min(1,q);no+=(f[i+1][2]-no)*(q*q*(3-2*q))
            q=min(1,max(0,(t-tm(f[i][0])-.15)/.4));B.append((round(t,4),round(no-ba+.22*q*math.sin(t*33),3)));t+=.008
        R.append((round(max(0,a),4),round(b-a,4),p,ba,v,B))
# onde soa ben cada instrumento cando leva a melodía: se a partitura cae fóra, baixa ou sobe oitavas enteiras
RAN=dict(fl=(62,93),cl=(50,84),sord=(54,79),tpt=(54,82),tbn=(40,72),trompa=(43,77),tsax=(46,77),sax=(50,81),fag=(34,69),oboe=(60,86),ci=(52,79),vl=(57,93),fid=(57,89),pic=(74,105),metais=(48,80),acor=(55,86),mando=(55,90),over=(45,84),dist=(45,84),limpa=(45,84),jazz=(45,81),vib=(53,88),mar=(48,88),steel=(55,88),band=(50,88),gaita=(55,81),coro=(48,79),oohs=(48,79),armo=(57,88),smet=(45,86),smet2=(45,90),saw2=(45,88),cel=(60,103),clave=(45,87),ace=(45,84),xil=(65,103),asub=(72,103),piz=(45,86),cali=(60,91),cor=(55,93),piano=(48,93),poli=(50,88),banxo=(50,82),glock=(76,108))
def oit(p,o,M,tr):
    if p not in RAN or not M:return o
    a=min(q[2] for q in M)+tr;b=max(q[2] for q in M)+tr;lo,hi=RAN[p]
    while b+12*o>hi and a+12*o-12>=lo-5:o-=1
    while a+12*o<lo and b+12*o+12<=hi:o+=1
    return o
# canto tarda en falar cada instrumento gravado (segundos): entra ese pouquiño antes para que caia a tempo
TAR={P[k]:v for k,v in dict(vl=.075,fid=.075,vla=.08,vc=.04,cor=.055,corl=.05,pad=.05,trem=.02,pic=.04,asub=.03,coro=.03,oohs=.03,fl=.02,gaita=.02,acor=.015,trompa=.025,tuba=.03,piz=.02,oboe=.015).items()}
def monta(S):
    rnd=random.Random(S['id']);m=S['m'];F=S.get('forma','AAB');u=30/S['bpm'];sw=S.get('sw',0);ks=S.get('ks',0);kk=S.get('k_',ks);tr=S.get('tr',0)
    G=dict(l=[],b=[],c=[],d=[]);tm=lambda x:(x+(sw*2 if abs(x%2-1)<.01 else sw if x%2 in(.5,1.5) else 0))*u
    esc={(x+7*kk)%12 for x in(0,2,4,5,7,9,11)};n0=0;prev=None
    CA={(a,b):c for a,b,c in S.get('cala',[])};SE=set(S.get('seco',[]))
    def pon(g,p,x,d,no,v,le=1,j=.004):
        if g in'bcd' and p!=('D',S['kit'],1):
            z=x-n0;k=(vi,int(z//m));y=z%m
            if k in CA and y>=CA[k]-.01 or k in SE and y>.06*3:return
            if k in CA:d=min(d,max(.5,(CA[k]-y)*.8))
            if k in SE:d=min(d,1)
        a=max(0,tm(x)+(rnd.uniform(-j,j) if x>0 else 0));e=max(a+.04,tm(x)+(tm(x+d)-tm(x))*le);a-=TAR.get(p[0],0) if not isinstance(p[0],(tuple,str)) else 0;G[g].append((round(a,4),round(max(.04,e-a),4),p,int(no+tr),max(1,min(127,round(v*rnd.uniform(.95,1.05))))))
    for vi,sc in enumerate(F):
        sec=S[sc];H=harmo(S,sec);nb=len(sec[0].split());Mel=sec[1] if isinstance(sec[1],list) else abc(sec[1],ks,m)
        ch=lambda x:next(h for h in reversed(H) if h[0]<=x+1e-6)
        # ---- melodía
        for iv,(p,o,g) in enumerate(S['v'][vi]):
            o=oit(p,o,Mel,tr)
            if S.get('esva') and p=='asub':esvara(G['l'],(P[p],iv),[(n0+x,d,no+12*o+tr) for x,d,no in Mel],tm,round(100*(.55+.45*g)));continue
            for x,d,no in Mel:
                ac=1 if x%m==0 else .94 if x%2==0 else .87
                pon('l',(P[p],iv),n0+x,d,no+12*o,100*ac*(.55+.45*g),S.get('ff',.9) if d<3 else max(.9,S.get('ff',.9)))
        if S.get('h') and vi>0:
            p,o,g=S['v'][vi][0];o=oit(p,o,Mel,tr)
            for x,d,no in Mel:
                r,I=ch(x)[2];pc={(r+i)%12 for i in I}
                if no%12 in pc:q=next((no-k for k in range(3,10) if (no-k)%12 in pc),no-12)
                else:
                    q=next((no-k for k in(3,4) if (no-k)%12 in esc),no-3)
                pon('l',(P[p],9),n0+x,d,q+12*o,66,S.get('ff',.9))
        # ---- acompañamento
        for h in H:
            r,I=h[2];cand=[]
            for inv in range(len(I)):
                for ba in(48,60):
                    v=sorted(ba+(r+i)%12+(12 if k<inv else 0) for k,i in enumerate(sorted(I,key=lambda i:(r+i)%12)));
                    # a sétima maior pegada á fundamental raspa: fóra a fundamental, que xa a leva o baixo
                    if any(b-a==1 for a,b in zip(v,v[1:])):v=[x for x in v if x%12!=r]
                    if 52<=v[0] and v[-1]<=74:cand.append(v)
            v=min(cand,key=lambda v:(sum(min(abs(a-b) for b in prev) for a in v)+.5*abs(sum(v)/len(v)-sum(prev)/len(prev)) if prev else abs(sum(v)/len(v)-62)));prev=v
            rt=36+r if 36+r>=40 else 48+r
            bi=int(h[0]//m);hi=H.index(h);nx=H[(hi+1)%len(H)][2][0]
            for ai,(p,pa,o,g,le) in enumerate(S['ac']):
                pa=pats(pa,bi)
                if len(pa) in(4,):pa=pa*2
                st=m/len(pa);K='c'
                pos=[(k*st,q) for k,q in enumerate(pa)];pos=[(x,q) for x,q in pos if h[0]-1e-6<=bi*m+x<h[0]+h[1]-1e-6]
                for z,(x,q) in enumerate(pos):
                    if q in'.-':
                        if z or 'x.' not in pa[:2] or h[0]%m==0:continue
                        q='x'
                    fi=next((y for y,w in pos[z+1:] if w!='.'),h[0]+h[1]-bi*m);d=fi-x
                    vel=dict(X=96,o=48).get(q,72)*(.5+.5*g)
                    if p in('timp','bpiano'):
                        k={'1':0,'3':I[1],'5':I[2],'6':9}[q];pon(K,(P['timp'] if p=='timp' else 0,ai+20),n0+bi*m+x,d,rt+k+(0 if p!='timp' else 0),vel+10,le);continue
                    if q.isdigit():no=[(v+[v[0]+12,v[1]+12,v[2]+12])[int(q)]]
                    else:no=v[-3:] if p in('dist','over') else v
                    if p in('dist',):no=[v0 for v0 in(48+r if r>3 else 60+r,)];no=[no[0],no[0]+7]
                    if p=='muda':no=[(48+r if r>3 else 60+r),(48+r if r>3 else 60+r)+7]
                    for zz,w in enumerate(no):pon(K,(P[p],ai+20),n0+bi*m+x+(zz*.05 if p in('nai','ace','limpa','uke','jazz','arpa') and len(no)>1 else 0),d,w+12*o,vel,le,.003)
            # ---- baixo
            p,pa=S['ba'];pa=pats(pa,bi);st=m/len(pa);bo=12*S.get('bo',0)
            if h[1]<m and p!='sb':pa=('1.5.' if S['bpm']>100 else '1.a.')*2 if m==8 else pa
            pos=[(k*st,q) for k,q in enumerate(pa)];pos=[(x,q) for x,q in pos if h[0]-1e-6<=bi*m+x<h[0]+h[1]-1e-6]
            if P.get(p,99) in(45,42) :rt=rt if rt>=40 else rt+12
            for z,(x,q) in enumerate(pos):
                if q in'.-':continue
                fi=next((y for y,w in pos[z+1:] if w!='.'),h[0]+h[1]-bi*m);d=fi-x
                if q=='a':
                    nr=36+nx if 36+nx>=40 else 48+nx;pc={(r+i)%12 for i in I};z1=1 if nr>=rt else -1
                    k=next((nr-z1*w for w in(1,2) if (nr-z1*w)%12 in esc and ((nr-z1*w)%12 in pc or not {(nr-z1*w+1)%12,(nr-z1*w-1)%12}&pc)),rt+I[2])
                else:k=rt+{'1':0,'3':I[1],'5':I[2],'6':9,'7':(I[3] if len(I)>3 else 12),'8':12}[q]
                for zp in({'cbtb':['cb','tuba','vc']}.get(p,[p])):pon('b',(P[zp],zp=='tuba' and 41 or zp=='vc' and 42 or 40),n0+bi*m+x,d,k+bo,(94 if x==0 else 82),S.get('bl',.85))
        # ---- percusión
        DR=S['dr2'] if (sc=='B' or (S.get('B') is None and vi==len(F)-1)) and S.get('dr2') else S['dr']
        KK=dict(k=36,s=38,S=40,r=37,h=42,o=46,c=49,Y=59,y=51,p=54,m=70,g=73,G=74,w=76,W=77,n=39,C=56,j=69,q=75,u=64,v=62,V=63,T=45,z=81,K=35,B=35,a=85)
        NI=dict(h=62,o=66,y=66,m=58,p=70,g=74,C=60,n=80,r=74,w=78,z=70,Y=70)
        for b in range(nb):
            ul=b==nb-1 and (vi,b) not in CA and 's' in''.join(DR) and m==8 and S['kit'] in(8,16,24)
            for L,pa in DR.items():
                pa=pats(pa,b);st=m/len(pa)
                for k,q in enumerate(pa):
                    if q in'.-' or (ul and k*st>=6 and L in'shky'):continue
                    pon('d',('D',S['kit']),n0+b*m+k*st,st,KK[L],NI.get(L,92)*dict(X=1.2,o=.55).get(q,1),1,.003)
            if ul:
                for k,(no,ve) in enumerate([(38,70),(38,84),(48,90),(45,100)]):pon('d',('D',S['kit']),n0+b*m+6+k*.5,.5,no,ve,1,.003)
        for a,b,c,L in S.get('toc',[]):
            if a==vi:pon('d',('D',S['kit'],1),n0+b*m+c,.5,KK[L],96,1,.002)
        n0+=nb*m
    return G,n0*u
def revisa(S):
    for sc in dict.fromkeys(S.get('forma','AAB')):
        sec=S[sc];H=harmo(S,sec);M=sec[1] if isinstance(sec[1],list) else abc(sec[1],S.get('ks',0),S['m'])
        if len(sec[0].split())*S['m']!=(len(sec[1].split('|'))*S['m'] if isinstance(sec[1],str) else 8*S['m']):print('  !! acordes e compases non casan')
        for x,d,no in M:
            h=next(q for q in reversed(H) if q[0]<=x+1e-6);r,I=h[2];pc=[(r+i)%12 for i in I];iv=(no-r)%12
            if no%12 not in pc and (d>=2 or x%4==0) and iv not in(2,9) :print(f"  {sc} c{int(x//S['m'])+1} t{x%S['m']}: nota {no%12} (grao {iv}, dura {d}) fóra do acorde")
if __name__=='__main__':
    for S in T:
        G,d=monta(S);print(S['id'],S['nome'],round(S['bpm']),f'{d:.1f}s',{k:len(v) for k,v in G.items()})
        if len(sys.argv)>1:revisa(S)
