from temas import T,P
from motor import monta
R=dict(fl=(60,96),cl=(50,91),sord=(54,84),tpt=(54,84),tbn=(40,72),trompa=(41,77),tsax=(44,77),sax=(49,82),fag=(34,74),oboe=(58,91),vl=(55,100),pic=(74,108),metais=(48,84),acor=(53,96),mando=(55,93),over=(40,88),dist=(40,88),limpa=(40,88),jazz=(40,86),vib=(53,89),mar=(45,96),steel=(55,88),band=(47,95),gaita=(55,81),fid=(55,93),coro=(43,81),oohs=(43,81),armo=(55,96),smet=(45,88),cel=(60,108),clave=(41,89),ace=(40,86),xil=(65,108),asub=(70,108),piz=(28,96),tuba=(28,58),cb=(28,62),bx=(28,60),bpua=(28,60),slap=(28,62),vc=(36,76),timp=(38,57),cali=(55,96))
N={}
for k,v in P.items():N.setdefault(v,k)
for S in T:
    G,d=monta(S);q={}
    for g in'lbc':
        for a,e,p,n,v,*_ in G[g]:
            k=N.get(p[0]);
            if k in R:
                z=q.setdefault((g,k,p[1]),[200,0]);z[0]=min(z[0],n);z[1]=max(z[1],n)
    for (g,k,i),(a,b) in q.items():
        if a<R[k][0] or b>R[k][1]:print(S['id'],g,k,i,a,b,'rango',R[k])
