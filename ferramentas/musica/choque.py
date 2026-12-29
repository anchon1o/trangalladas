# semitóns que chocan de verdade (duran máis de .22 s e non forman parte do acorde) e falsas relacións de acorde a acorde
from temas import T
from motor import *
for S in T:
    G,d=monta(S);u=30/S['bpm'];m=S['m'];n0=0;C=[]
    for sc in S.get('forma','AAB'):
        for a,l,(r,I) in harmo(S,S[sc]):C.append(((n0+a)*u,(n0+a+l)*u,{(r+i+S.get('tr',0))%12 for i in I}))
        n0+=len(S[sc][0].split())*m
    N=[(a,a+e,n,p[1]) for g in'lbc' for a,e,p,n,v,*_ in G[g]];out={}
    for i,(a,b,n,p) in enumerate(N):
        for (c,e,k,q) in N[i+1:]:
            if (n-k)%12 in(1,11):
                x,y=max(a,c),min(b,e)
                if y-x>.24:
                    h=next(z for z in C if z[0]<=x+.09<z[1])
                    if not(n%12 in h[2] and k%12 in h[2]):
                        key=(round(x/u/m-.4),p,q,n%12,k%12);out[key]=max(out.get(key,0),round(y-x,2))
    if out:print(S['id'],len(out),dict(sorted(out.items(),key=lambda z:-z[1])[:5]))
