"""As partituras. Melodías en ABC (unidade = corchea; ks = armadura; '=' becuadro; /2 metade) e acordes por compás (X,Y = dous nun compás).
 v: que instrumentos levan a melodía en cada volta [(programa,oitava,ganancia)...]; h: segunda voz por debaixo
 ba: [programa,padrón] graos do acorde (1 3 5 7 8, 6 sexta, a = nota de paso cara ao acorde seguinte), '.' segue, '-' cala
 ac: lista de acompañamentos [programa,padrón,oitava,ganancia,largo]; x acorde, 0-5 notas soltas, X forte, o suave
 dr: percusión por letra; kit; ff: fraseo da melodía (parte do valor que soa)"""
import json,os
AQ=os.path.dirname(os.path.abspath(__file__));V=json.load(open(AQ+'/vellos.json'));VC={q['id']:q for q in V['C']}
P=dict(piano=0,honky=3,rhodes=4,fm=5,clave=6,clavi=7,cel=8,glock=9,caixiña=10,vib=11,mar=12,xil=13,camp=14,org=16,orgp=17,orgr=18,harm=20,acor=21,armo=22,band=23,nai=24,uke=(8,24),ace=25,mando=(16,25),jazz=26,limpa=27,muda=28,funk=(8,28),over=29,dist=30,cb=32,bx=33,bpua=34,fret=35,slap=36,sb=38,sb2=39,vl=40,vla=41,vc=42,trem=44,piz=45,arpa=46,timp=47,cor=48,corl=49,scor=50,coro=52,oohs=53,hit=55,tpt=56,tbn=57,tuba=58,sord=59,trompa=60,metais=61,smet=62,smet2=(8,62),smet3=63,ssax=64,sax=65,tsax=66,bsax=67,oboe=68,ci=69,fag=70,cl=71,pic=72,fl=73,rec=74,pan=75,asub=78,cad=80,saw=81,saw2=(20,81),cali=82,pad=89,poli=90,banxo=105,gaita=109,fid=110,steel=114,castan=(8,115))
T=[]
def t(id,c,nome,bpm,m,A,B=None,**k):T.append(dict(id=id,c=c,nome=nome,bpm=bpm,m=m,A=A,B=B,**k))
def vello(id,**k):
    q=VC[id];o=dict(id=id,c=q['c'],nome=q['nome'],bpm=q['bpm'],m=int(q['m']*2),A=q['A'],B=q['B'],ks=0,sw=q.get('sw',0));o.update(k);T.append(o)
def tun(i,**k):
    q=V['T'][i];n=q['n'];me=q['mel'];bars=[]
    for b in range(8):
        s=[]
        for j in range(n):
            x=me[b*n+j]
            if x:
                d=1
                while d<3 and b*n+j+d<len(me) and not me[b*n+j+d]:d+=1
                s.append((b*n+j,d,x))
        bars+=s
    o=dict(id=f't{i}',c='festa',nome=q['nome'][0].upper()+q['nome'][1:],bpm=k.pop('vel')*222*q['v'],m=n,A=[k.pop('H'),bars],B=None,forma='AA',ks=0);o.update(k);T.append(o)

# ---------------- sala de espera: tranquilas, de sala de estar -----------------
t('espera','menu','Sala de espera',118,8,
 ['Dmaj7 Bm7 Em7 A7 F#m7 B7 Em7 A7',"z2 f a3 c'2|b3 a f4|z2 e g3 b2|a3 g e4|z2 c e3 a2|a2 f ^d4 f|g3 f e2 B2|c3 d e4"],
 ['Gmaj7 F#m7 Em7 Dmaj7 Gmaj7 F#m7,B7 Em7 A7',"d'4 b3 a|c'4 a3 f|b4 g3 f|a6 z2|b2 a b d'4|c'3 a b2 ^d'2|e'3 d' b2 g2|a2 g e c4"],
 ks=2,v=[[('fl',0,1)],[('jazz',0,1)],[('fl',0,1)]],ff=.96,ba=['cb','1..55..5'],ac=[['nai','x..x..x.|..x..x..',0,1,.6],['rhodes','x.......',0,.5,1]],kit=40,dr={'r':'x..x..x.|..x..x..','m':'xoxoxoxo','k':'x..xx..x'},mix=dict(d=-11,b=-7,c=-7))
t('merenda','menu','Merenda',150,6,
 ['Fmaj7 Dm7 Gm7 C7 Am7 Dm7 Gm7 C7 Bbmaj7 Bbm6 Am7 D7 Gm7 C7 F6 F6',"c'4 a2|f4 e2|d2 f2 g2|b4 g2|a4 g2|f4 c2|d2 f2 b2|g6|d'4 b2|_d'4 b2|c'4 a2|^f4 a2|b4 g2|e2 f2 g2|a4 f2|z6"],
 ['Dm7 G7 Cmaj7 Cmaj7 Cm7 F7 Bbmaj7 Bbmaj7 Bm7b5 E7 Am7 D7 Gm7 Gm7 C7 C7',"f2 a2 d'2|=b4 g2|e'4 d'2|=b4 g2|_e2 g2 c'2|a4 f2|d'4 c'2|a4 f2|d2 f2 a2|^g4 e2|c'4 a2|^f4 d2|g2 b2 d'2|f'4 d'2|e'4 c'2|b4 g2"],
 ks=-1,forma='ABA',sw=.12,v=[[('vib',0,1)],[('cl',0,1)],[('vib',0,1),('fl',0,.5)]],ff=.98,ba=['cb','1.....|1...5.'],ac=[['piano','..x..x|..x...',0,1,.7],['corl','x.....',0,.45,1]],kit=40,dr={'y':'x.x.xx','h':'..x...','k':'x.....'},mix=dict(d=-12,b=-6,c=-7))
t('cafe','menu','Café con xeo',92,8,
 ['Ebmaj7,Cm7 Fm7,Bb7 Gm7,C7 Fm7,Bb7 Ebmaj7,Eb7 Abmaj7,Abm6 Gm7,C7 Fm7,Bb7',"z g b g c'2 b2|a3 g f4|z d g b c'2 b2|a3 c' d'4|e'3 d' _d'4|c'4 _c'4|b2 g2 =e2 g2|f2 a2 d4"],
 ['Abmaj7 Gm7 Fm7,Bb7 Ebmaj7 Am7b5,D7 Gm7,C7 F7 Fm7,Bb7',"c'3 b g2 e2|d'3 c' b2 f2|a2 c'2 b a f d|g6 z2|=a2 c'2 ^f2 =a2|b3 g =e2 c'2|=a2 c'2 e'4|c'2 a2 b2 d2"],
 ks=-3,sw=.17,v=[[('sord',0,1)],[('jazz',0,1)],[('tsax',-1,1)]],ff=.95,ba=['cb','1.3.1.a.'],ac=[['piano','x..x....',0,1,.5],['corl','x.......',0,.4,1]],kit=40,dr={'y':'x.xxx.xx','h':'..x...x.'},mix=dict(d=-13,b=-6,c=-7))
# ---------------- entre xogo e xogo -----------------
t('preparados','entre','Preparados',152,8,
 ['Dm7 G7 Cmaj7 Am7 Dm7 G7 C6 C6',"f2 e f a2 g f|g2 f g b2 a g|c'2 b a g2 a b|c'4 z4|f2 e f a2 g f|g2 a b d'2 c' b|c'2 b a g2 e2|c'2 z6"],
 ['Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7 G7',"a2 g a c'2 b a|b2 a g e4|f2 g a d'2 c' b|c'2 b a g4|a2 g a c'2 b a|g2 a b e'2 d' c'|d'2 c' b a2 g f|g2 a2 b2 z2"],
 v=[[('tpt',0,1)],[('tsax',0,1),('tpt',0,.7)],[('metais',0,1)]],h=1,ff=.72,ba=['bx','1..1.5..'],ac=[['clavi','..x..x.x',0,1,.35],['orgr','x.....x.',0,.6,.8]],kit=8,dr={'k':'x..x..x.','s':'..x...x.','h':'xoxoxoxo','p':'....x...'},cala=[(0,7,2),(1,7,2),(2,7,6)],mix=dict(d=-5,b=-5,c=-8))
t('agora','entre','Que vén agora?',130,8,
 ['C C G7 G7 G7 G7 C C',"e f ^f g c'2 g2|e2 g2 c4|d e f ^f g2 b2|f2 d2 B4|g ^g a b d'2 b2|a g f d B2 d2|e g c' e' d' c' a g|c'2 z6"],
 ['F F C C D7 D7 G7 G7',"a2 c'2 a2 f2|c2 f2 a4|g2 c'2 g2 e2|c2 e2 g4|^f2 a2 c'2 a2|d2 ^f2 a4|g f e d B2 d2|g2 z2 g2 z2"],
 forma='AABA',v=[[('cl',0,1)],[('sord',0,1),('cl',-1,.5)],[('tpt',0,1),('cl',0,.6)],[('tpt',0,1),('cl',0,.7)]],ff=.8,ba=['tuba','1.5.1.5.'],ac=[['piano','..x...x.',0,1,.4],['banxo','x.x.x.x.',0,.5,.4]],kit=8,dr={'k':'x...x...','s':'..o...oo','y':'x.xxx.xx'},
 # remate de cada frase de oito compases: a banda para e queda un oco; na segunda volta, catro compases de golpe seco (stop-time)
 cala=[(0,7,2),(1,7,2),(2,7,2),(3,7,2)],seco=[(1,0),(1,1),(1,2),(1,3)],toc=[(0,7,4,'w'),(0,7,5,'w'),(1,7,4,'w'),(1,7,5,'W'),(2,7,3,'w'),(2,7,6,'s'),(2,7,7,'s'),(3,7,4,'w'),(3,7,5,'w'),(3,7,6,'c')],mix=dict(d=-9,b=-6,c=-7))
t('escaparate','entre','Escaparate',116,8,
 ['G C D7 G G Em Am7 D7',"d2 g2 z b2 g|e'2 c'2 g4|z a2 a c'2 a2|b4 z4|d'2 b2 z g2 b|e'2 b2 g4|z c'2 c' b a2 g|f2 a2 d4"],
 ['C G Am7 D7 C Bm7 Am7,D7 G',"e'3 d' c'2 g2|d'3 b g4|c'3 b a2 e2|a2 f2 d4|e'3 d' c'2 e'2|d'3 b f4|c'2 a2 f2 a2|g4 z4"],
 ks=1,v=[[('steel',0,1)],[('steel',0,1),('fl',0,.6)],[('tpt',0,.9),('sax',0,.6)]],h=1,ff=.85,ba=['bx','1..5..8.'],ac=[['limpa','..x...x.',0,1,.35],['mar','0.12.102',0,.7,.6]],kit=8,dr={'k':'x...x...','r':'..x..x..','m':'xoxoxoxo','u':'...x..xx'},mix=dict(d=-8,b=-6,c=-7))
# ---------------- festa: as de sempre -----------------
tun(0,vel=.86,H='D D A A D G A7 D',k_=2,v=[[('acor',0,1)],[('fl',0,1)],[('acor',0,1),('fl',1,.45)]],forma='AAA',ff=.8,ba=['cb','1..5..'],ac=[['nai','..x..x',0,1,.5]],kit=8,dr={'p':'XooXoo','k':'x.....'},mix=dict(d=-11,b=-8,c=-10))
t('t1','festa','Charanga',152,8,
 ['F C7 C7 F F Bb C7 F',"c2 f2 a2 g f|g2 e2 c4|c2 e2 b2 a g|a2 f2 c4|c'3 a f2 a2|d'4 b4|c' b g e c2 e2|f4 z4"],
 ['Bb F C7 F Bb F Gm,C7 F',"d'2 d' c' b2 d'2|c'2 c' b a4|b2 b a g2 b2|a2 a g f4|d'2 d' c' b2 d'2|f'3 d' c'2 a2|b2 d'2 c'2 e2|f4 z4"],
 ks=-1,v=[[('tpt',0,1),('cl',0,.5)],[('tpt',0,1),('sax',0,.6)],[('metais',0,1),('pic',1,.35)]],h=1,ff=.8,ba=['tuba','1...5...'],ac=[['tbn','..x...x.',0,1,.4],['sax','..x...x.',0,.6,.4]],kit=8,dr={'B':'x...x...','s':'o.xxo.xX','c':'x.......|........','Y':'..x...x.'},mix=dict(d=-6,b=-6,c=-9))
t('t2','festa','Romaría en menor',126,8,
 ['Am Am Dm Am Am Dm E7 Am',"e2 e d c2 d e|e f e d c4|d2 d e f2 e d|e2 d c A4|e2 e d c2 d e|f2 g a f4|e2 d c B2 ^G2|A4 z4"],
 ['C G F C Dm Am E7 Am',"g2 g a g2 f e|d2 e f g4|a2 a b a2 g f|g2 f e c4|f2 f g a2 g f|e2 d c A2 c2|B2 c d e2 d B|A6 z2"],
 k_=0,v=[[('acor',0,1)],[('cl',0,1)],[('acor',0,1),('cl',0,.6)]],ff=.85,ba=['cb','1...5...'],ac=[['nai','..x...x.',0,1,.5]],kit=8,dr={'p':'x.xxx.xx','k':'x...x...'},mix=dict(d=-10,b=-7,c=-9))
tun(3,vel=.72,H='F F C7 C7 Bb F C7 F',k_=-1,v=[[('cali',0,1)],[('acor',0,1),('pic',0,.6)]],ff=.85,ba=['tuba','1.....'],ac=[['acor','..x.x.',0,1,.4]],kit=8,dr={'k':'x.....','h':'..x.x.','z':'x.....'},mix=dict(d=-10,b=-6,c=-7))
tun(4,vel=.66,H='E F E E Am G F E',k_=0,v=[[('tpt',0,1)],[('metais',0,1),('cl',0,.5)]],ff=.88,ba=['tuba','1...5...'],ac=[['tbn','..x...x.',0,.8,.4],['nai','x.xxx.x.',0,.9,.4]],kit=8,dr={'s':'x.xxx.x.','B':'x...x...','a':'x.oox.oo'},mix=dict(d=-9,b=-6,c=-8))
tun(5,vel=.72,H='Am Am F F Dm Dm E E',k_=0,v=[[('limpa',-1,1)],[('tsax',-1,1),('limpa',-1,.5)]],ff=.8,ba=['bpua','1.1.5.5.'],ac=[['limpa','..x...x.',0,.8,.3],['orgr','x.......',0,.6,.95]],kit=8,dr={'k':'x..xx...','s':'..x...xx','y':'x.x.x.x.'},mix=dict(d=-5,b=-6,c=-9))
tun(6,vel=.68,H='C G7 G7 C F C G7 C',k_=0,v=[[('acor',0,1)],[('cl',0,1),('acor',0,.6)]],ff=.78,ba=['tuba','1...5...'],ac=[['banxo','..x...x.',0,1,.4],['acor','..x...x.',-1,.6,.35]],kit=8,dr={'k':'x...x...','s':'..x...x.','h':'xoxoxoxo'},mix=dict(d=-9,b=-6,c=-8))
tun(7,vel=.6,H='Dm Dm Gm Dm A7 A7 A7 Dm',k_=-1,v=[[('vl',0,1)],[('band',0,1),('vl',0,.5)]],ff=.97,ba=['piz','1..5a.5.'],bo=0,ac=[['nai','x..xx.x.',0,1,.6],['corl','x.......',0,.6,1]],kit=8,dr={'p':'x..xx.x.','a':'....oox.'},mix=dict(d=-12,b=-11,c=-7))
tun(8,vel=.74,H='G7 G7 C7 C7 G7 D7 C7 G7',k_=1,sw=.17,v=[[('piano',0,1)],[('tsax',-1,1),('piano',0,.5)]],ff=.85,ba=['cb','1.3.5.6.'],ac=[['piano','..x..x..',0,.9,.35],['bpiano','1.3.5.6.',0,.8,.8]],kit=8,dr={'k':'x...x...','s':'..x...x.','y':'x.xxx.xx'},mix=dict(d=-7,b=-7,c=-6))
tun(9,vel=.8,H='D Bm G A D Bm G A',k_=2,v=[[('tpt',-1,1),('tbn',-1,.6)],[('tsax',-1,1),('tpt',-1,.8)]],h=1,ff=.75,ba=['bx','1.3.5.3.'],ac=[['limpa','.x.x.x.x',1,1,.22],['orgr','.x.x.x.x',0,.7,.3]],kit=8,dr={'k':'....x...','r':'....x...','s':'....X...','h':'xoxoxoxo'},dr2={'k':'x...x...','s':'..X...X.','h':'xoxoxoxo'},mix=dict(d=-4,b=-5,c=-6))
tun(10,vel=.74,H='C C G7 G7 G7 G7 C C',k_=0,v=[[('fl',0,1)],[('acor',0,1)],[('acor',0,1),('fl',1,.5)]],forma='AAA',ff=.78,ba=['cb','1.....'],ac=[['nai','..x.x.',0,1,.4]],kit=8,dr={'a':'x..x.x','p':'x.....'},mix=dict(d=-11,b=-7,c=-10))
tun(11,vel=.74,H='Am Am Dm Am E7 Am E7 Am',k_=0,v=[[('mando',0,1)],[('mando',0,1),('acor',0,.7)],[('mando',0,1),('vl',0,.7)]],forma='AAA',ff=.85,ba=['cb','1..5..'],ac=[['nai','x.xx.x',0,1,.5],['acor','x..x..',-1,.45,.5]],kit=8,dr={'p':'XoxXox','k':'x..x..'},mix=dict(d=-9,b=-7,c=-8))
tun(12,vel=.62,H='D D Cm D Gm D Cm D',k_=-2,v=[[('cl',0,1)],[('vl',0,1),('cl',0,.7)]],ff=.82,ba=['tuba','1...5...'],ac=[['acor','..x...x.',0,1,.35],['piano','..x...x.',0,.7,.3]],kit=8,dr={'k':'x...x...','s':'..xo..xo','Y':'..x...x.'},mix=dict(d=-10,b=-6,c=-8))
tun(13,vel=.7,H='G G C G G Em D G',k_=1,v=[[('ace',0,1),('fid',0,.6)],[('armo',0,1),('ace',0,.7)]],ff=.85,ba=['cb','1...5...'],ac=[['banxo','0212021202120212',0,1,.8],['ace','..x...x.',0,.9,.4]],kit=40,dr={'k':'x...x...','s':'ooxoooxo'},mix=dict(d=-9,b=-6,c=-7))
tun(14,vel=.56,H='Am F G Em Am F G E7',k_=0,v=[[('cor',0,1)],[('tpt',0,.9),('cor',0,.8)]],ff=.9,ba=['bx','1.8.1.8.'],ac=[['funk','x.xx.xx.x.xx.xx.',0,.9,.3],['rhodes','x.....x.',0,.8,.8]],kit=8,dr={'k':'x...x...','s':'..x...x.','o':'.x.x.x.x','h':'x.x.x.x.','n':'..x...x.'},cua=1,mix=dict(d=-4,b=-4,c=-8))
tun(15,vel=.66,H='F C7 C7 F Bb F C7 F',k_=-1,v=[[('fl',0,1)],[('tpt',0,1),('tbn',-1,.6)]],ff=.8,ba=['cb','1..5..8.'],ac=[['piano','1x.x1x.x|x.1x.x1x',0,1,.5]],kit=8,dr={'g':'x.oox.oo','C':'x...x...','u':'......xx','v':'..x.....','k':'...x..x.'},mix=dict(d=-7,b=-5,c=-6))
# ---------------- carreira -----------------
vello('afondo',v=[[('over',-1,1)],[('over',-1,1),('orgr',0,.5)],[('dist',-1,1)]],k_=3,ff=.9,ba=['bpua','11111111'],ac=[['muda','xxxxxxxx',-1,.9,.4],['orgr','x.......',0,.6,1]],kit=16,dr={'k':'x..xx...','s':'..X...X.','h':'xxxxxxxx'},mix=dict(d=-4,b=-5,c=-8))
vello('senfreos',v=[[('saw2',-1,1)],[('saw2',0,.8),('smet',-1,.8)],[('smet',0,1)]],k_=1,ff=.88,ba=['sb','1.11.111'],ac=[['poli','0120120201201202',0,.8,.6],['scor','x.......',0,.6,1]],kit=24,dr={'k':'x...x...','s':'..X...X.','h':'xoxoxoxo'},mix=dict(d=-4,b=-5,c=-9))
vello('galope',v=[[('xil',0,1)],[('cl',0,1),('xil',0,.6)],[('tpt',0,1),('xil',0,.5)]],k_=1,ff=.6,ba=['tuba','1...5...'],bl=.45,ac=[['piano','..x...x.',0,1,.3],['tbn','..x...x.',0,.6,.3]],kit=8,dr={'k':'x...x...','s':'..x...x.','w':'x.xxx.xx'},mix=dict(d=-8,b=-6,c=-8))
vello('contrarreloxo',v=[[('metais',-1,1)],[('metais',-1,1),('cor',0,.8)],[('tpt',-1,1),('smet',-1,.6)]],k_=2,ff=.82,ba=['bpua','1.1.5.8.'],ac=[['limpa','x..x..x.',0,.9,.5],['cor','x.xxx.xx',0,.8,.35]],kit=16,dr={'k':'x..xx.x.','s':'..X...X.','h':'xoxoxoxo'},mix=dict(d=-4,b=-5,c=-8))
t('dousrodas','carreira','Dúas rodas',150,8,
 ['C G Am F C G F G',"e2 f g g2 f e|d3 e d4|c2 d e e2 d c|A3 c c4|e2 f g g2 a g|b3 a g4|a2 b c' a2 g f|g6 z2"],
 ['Am Em F C Dm Am F G',"c'3 b a2 b c'|b3 a g4|a3 g f2 g a|g3 f e4|f2 e d f2 g a|c'2 b a e4|f2 g a c'2 b a|b2 a b d'4"],
 k_=0,v=[[('limpa',0,1)],[('limpa',0,.9),('glock',1,.5)],[('asub',0,1)]],ff=.88,ba=['bx','1.1.1.5.'],ac=[['uke','x.xxx.xx',0,1,.45],['rhodes','x.......',0,.6,1]],kit=8,dr={'k':'x.x.x.x.','n':'..x...x.','p':'xoxoxoxo'},mix=dict(d=-6,b=-6,c=-7))
# ---------------- tensión -----------------
vello('contaatras',v=[[('piz',-1,1)],[('piz',0,1),('cl',-1,.7)],[('cor',0,1)]],k_=0,ff=.8,ba=['vc','1.1.1.1.'],bl=.4,ac=[['trem','x.......',0,.8,1],['timp','1.......',-1,.8,.8]],kit=48,dr={'w':'x.o.x.o.','h':'....x...'},dr2={'w':'x.o.x.o.','B':'x..x..x.','s':'oooooo.X'},mix=dict(d=-10,b=-6,c=-8))
vello('fio',v=[[('mar',0,1)],[('mar',0,1),('cl',-1,.8)],[('sord',-1,1),('vl',0,.6)]],k_=-3,ff=.85,ba=['cb','1.5.1.a'],ac=[['piz','..x.x.x',0,1,.4],['trem','x......',0,.6,1]],kit=40,dr={'y':'x.x.x.x','r':'..x....','k':'x...x..'},dr2={'k':'x...x..','s':'..x...x','y':'xoxoxox'},mix=dict(d=-9,b=-5,c=-8))
vello('casecase',v=[[('poli',0,1)],[('cor',0,1),('poli',0,.5)],[('coro',0,1),('cor',-1,.9)]],k_=1,ff=.88,ba=['sb','11111111'],ac=[['cel','0121201201212012',1,.6,.6],['trem','x.......',0,.8,1]],kit=24,dr={'k':'x...x...','h':'..x...x.'},dr2={'k':'x...x...','s':'....X...','h':'xoxoxoxo'},mix=dict(d=-7,b=-6,c=-8))
vello('tictac',v=[[('cel',0,1)],[('cl',0,1),('cel',0,.7)],[('vl',0,1),('cel',0,.5)]],k_=-1,ff=.88,ba=['piz','1.....|1.5.5.'],bo=0,ac=[['piz','..x.x.',0,.9,.4],['corl','x.....',0,.6,1]],kit=48,dr={'w':'x.o.o.','z':'x.....|......'},mix=dict(d=-11,b=-9,c=-8))
vello('cordafrouxa',v=[[('fag',0,1)],[('cl',0,1)],[('cl',0,1),('acor',0,.6)]],k_=-2,ff=.75,ba=['tuba','1...5...'],bl=.45,ac=[['piz','..x...x.',0,1,.4],['acor','..x...x.',0,.5,.3]],kit=8,dr={'s':'o.o.oooo','B':'x...x...'},mix=dict(d=-12,b=-7,c=-7))
# ---------------- puntería e pulso -----------------
vello('ollo',v=[[('asub',0,1)],[('asub',0,1),('ci',-1,.7)],[('tpt',0,1),('coro',0,.6)]],k_=-1,ff=.96,ba=['cb','1..11.5.'],ac=[['ace','x..xx.xx',0,1,.6],['nai','0.121.21',0,.7,.8],['corl','x.......',0,.6,1]],kit=8,dr={'k':'x..xx...','p':'..x...x.'},dr2={'k':'x..xx...','s':'oooox.oo','p':'..x...x.'},mix=dict(d=-10,b=-7,c=-7))
t('dedos','punteria','Dedos finos',116,8,
 ['Gm GmM7 Gm7 Gm6 Cm7 D7 Gm D7',"z d g a b2 a g|^f4 d4|z d g a b2 c' d'|=e4 g4|z e g a b2 a g|^f2 a2 c'3 a|b a g ^f g4|a2 ^f2 d4"],
 ['Ebmaj7 Bb Cm7 Gm Ebmaj7 A7 D7 Gm',"z g b c' d'2 c' b|f'3 d' b4|e'3 d' c'2 g2|d'4 b4|z g b c' d'2 c' b|=e'2 ^c'2 a4|d'2 c' a ^f2 a2|g4 z4"],
 ks=-2,sw=.17,v=[[('cl',-1,1)],[('vib',0,1),('cl',-1,.6)],[('sord',0,1)]],ff=.75,ba=['cb','1.3.5.a.'],ac=[['jazz','...x...x',0,.9,.3],['piz','x...x...',0,.7,.35]],kit=40,dr={'y':'x.xxx.xx','n':'..o...o.'},mix=dict(d=-11,b=-5,c=-8))
vello('pulso',v=[[('fl',0,1)],[('mar',0,1),('fl',0,.6)],[('sax',0,1)]],k_=0,ff=.92,ba=['bx','1..55..8'],ac=[['nai','x..x..x.|..x..x..',0,1,.5],['rhodes','x.......',0,.6,1]],kit=8,dr={'k':'x..xx..x','r':'x..x..x.|..x..x..','m':'xoxoxoxo'},mix=dict(d=-8,b=-6,c=-7))
t('menos','punteria','Canto menos, mellor',108,8,
 ['F Dm7 Bbmaj7 C7 F Bb Gm7,C7 F',"c2 f g a2 g f|a3 g f4|d2 f g a2 g f|g4 c'4|a2 b c' d'2 c' a|b3 a g2 f2|g a b g e2 g2|f4 z4"],
 ['Bb F Gm7 Am7 Bb C7 Am7,Dm7 Gm7,C7',"d'3 c' b2 f2|c'3 b a2 f2|b3 a g2 d2|c'4 a4|d'2 e' f' d'2 b2|e'2 d' c' b2 g2|a2 c'2 a2 f2|g2 b2 e2 g2"],
 ks=-1,v=[[('cl',0,1)],[('fl',0,1),('cl',-1,.6)],[('oboe',0,1)]],ff=.85,ba=['piz','1...5...'],bo=0,ac=[['piz','..x...x.',0,1,.4],['arpa','0.1.2.3.',0,.7,1],['corl','x.......',0,.5,1]],kit=48,dr={'w':'..o..o..','z':'x.......|........'},mix=dict(d=-15,b=-9,c=-8))
# ---------------- cabeza -----------------
vello('cabecina',v=[[('cl',0,1)],[('mar',0,1),('cl',0,.6)],[('fl',0,1)]],k_=0,ff=.72,ba=['fag','1...5...'],bl=.5,ac=[['piz','..x...x.',0,1,.4],['uke','..x...x.',0,.7,.4]],kit=8,dr={'w':'x..o..x.','m':'..x...x.'},mix=dict(d=-13,b=-7,c=-8))
vello('enigma',v=[[('cel',0,1)],[('vib',0,1),('cel',0,.6)],[('oboe',0,1),('cel',0,.4)]],k_=0,ff=.95,ba=['cb','1...5...'],ac=[['corl','x.......',0,.8,1],['arpa','0.1.2.1.',0,.8,1]],kit=48,dr={'w':'o...o...'},mix=dict(d=-16,b=-8,c=-7))
t('pensa','enxeno','Pensa, pensa',108,8,
 ['Am Dm G C F Bm7b5 E7 Am',"e2 a b c'2 b a|f2 d'2 c' b a2|d2 g a b2 a g|e2 c'2 b a g2|c2 f g a2 g f|d2 b2 a g f2|e2 ^g a b2 ^g e|a4 z4"],
 ['C G Am Em F C Dm7 E7',"g3 e c'2 g2|b3 d' g4|a3 c' e'2 c'2|b4 g4|a3 c' f'2 e' d'|e'3 c' g4|f2 a2 d'2 c'2|b2 ^g2 e4"],
 v=[[('piz',0,1),('glock',0,.35)],[('clave',0,1)],[('fl',0,1),('piz',0,.5)]],ff=.85,ba=['vc','1...3...'],bl=.6,ac=[['piz','..x...x.',0,1,.4],['clave','0121',0,.5,.8]],kit=48,dr={'w':'x.o.x.o.'},mix=dict(d=-15,b=-7,c=-8))
# ---------------- misterio -----------------
vello('faiado',esva=1,v=[[('asub',0,1)],[('cel',0,1),('asub',0,.6)],[('oohs',0,1),('asub',0,.6)]],k_=-3,ff=.98,ba=['cb','1...5...'],ac=[['piz','..x...x.',0,1,.4],['oohs','x.......',-1,.6,1],['orgr','x.......',0,.3,1]],kit=48,dr={'w':'x.o.o.o.','B':'x.......'},mix=dict(d=-13,b=-7,c=-7))
vello('cama',v=[[('fag',0,1)],[('cl',0,1),('fag',0,.7)],[('cl',0,1),('xil',0,.6)]],k_=-4,ff=.65,ba=['piz','1...5...'],bo=0,ac=[['piz','..x...x.',0,1,.35],['trem','x.......',0,.5,1]],kit=48,dr={'w':'x.x...x.','B':'x.......'},mix=dict(d=-12,b=-9,c=-8))
# ---------------- gran final: épicas -----------------
vello('granfinal',v=[[('trompa',0,1),('tpt',0,.7)],[('tpt',0,1),('cor',0,.7)],[('metais',0,1),('cor',1,.6),('coro',0,.5)]],h=1,k_=2,bpm=112,ff=.93,ba=['cbtb','1...5...'],ac=[['cor','x.xxx.x.',0,.8,.45],['trompa','x.......',0,.6,1],['timp','1..11.1.',-1,.8,.6]],kit=48,dr={'s':'x.ooxooo','B':'x...x...','c':'x.......|........|........|........'},mix=dict(d=-7,b=-6,c=-7))
t('podio','final','Podio',104,8,
 ['Cm Ab Bb Cm Fm Cm Ab G7',"c2 c/2c/2c g3 f|e2 e/2e/2e c'3 b|b2 a g f2 d2|e2 d2 c4|a2 a/2a/2a c'3 b|g2 e2 g4|a2 c'2 e'3 d'|d'4 =b4"],
 ['Eb Bb Cm Ab Eb Bb Ab,Bb Eb',"e'3 d' b2 g2|f'3 d' b4|e'3 d' c'2 g2|c'4 e'4|g'3 f' e'2 b2|f'3 e' d'4|c'2 e'2 d'2 f'2|e'6 z2"],
 ks=-3,k_=-3,v=[[('tpt',-1,1),('trompa',-1,.8)],[('metais',-1,1),('cor',0,.7)],[('tpt',-1,1),('cor',0,.8),('coro',-1,.6)]],h=1,ff=.9,ba=['bx','1..11.5.'],ac=[['cor','0101010101010101',0,.6,.6],['piano','x..x..x.',0,.8,.6],['tbn','x..x....',0,.7,.5],['coro','x.......',0,.6,1]],kit=8,dr={'k':'x..xx...','s':'..X...X.','h':'xoxoxoxoxoxoxoxo','c':'x.......|........|........|........'},mix=dict(d=-4,b=-5,c=-7))
t('estadio','final','Estadio',118,8,
 ['Dm Bb F C Dm Bb Gm7 A7',"d'3 c' a3 f|b3 a f4|c'3 b a3 c'|g6 z2|d'3 e' f'3 d'|f'2 d'2 b4|b2 d'2 c'2 b2|a4 ^c'4"],
 ['Bb C Am Dm Bb C A7 Dm',"d'4 f'3 e'|e'3 d' c'4|c'4 e'3 d'|d'6 z2|d'4 f'3 g'|g'3 e' c'4|e'4 ^c'3 e'|d'8"],
 ks=-1,k_=-1,v=[[('smet',-1,1),('smet2',0,.6)],[('smet',0,.8),('smet',-1,1),('saw2',-1,.5)],[('smet',0,.7),('smet',-1,1),('coro',-1,.7)]],h=1,ff=.92,ba=['sb','1.111.111.111.11'],ac=[['dist','x.......',-1,.6,1],['scor','x.......',0,.7,1],['poli','0121012101210121',0,.5,.6]],kit=16,dr={'k':'x...x...','S':'..X...X.','h':'xoxoxoxo','c':'x.......|........|........|........'},mix=dict(d=-3,b=-5,c=-7))
t('heroes','final','Heroes',126,8,
 ['D Bm G A D F#m G,A D',"d3 a a2 b c'|d'4 b4|b3 a g2 d2|e6 z2|d3 a a2 b c'|c'4 a4|b2 d'2 c'2 e'2|d'6 z2"],
 ['Bm F#m G D Em7 D G,A D',"f'3 e' d'2 b2|e'3 c' a4|d'3 c' b2 g2|a6 z2|g2 b2 e'3 d'|d'2 a2 f'4|g'2 d'2 e'2 c'2|d'6 z2"],
 ks=2,k_=2,tr=-2,v=[[('trompa',-1,1)],[('trompa',-1,1),('tpt',0,.8),('cor',0,.6)],[('cor',0,1),('trompa',-1,.9),('coro',-1,.5)]],h=1,ff=.96,ba=['cbtb','1.....5.'],ac=[['cor','0121012101210121',0,.8,.5],['tbn','x.......',-1,.7,1],['timp','1.....11',-1,.9,.6],['coro','x.......',0,.4,1]],kit=48,dr={'B':'x.....x.','s':'x.ooo.oo','c':'x.......|........|........|........'},mix=dict(d=-7,b=-7,c=-7))
t('asalto','final','Último asalto',138,8,
 ['Em C D Em Em C Am,D B7',"e3 g b2 a g|g3 a g2 e2|f3 a d'2 c' a|b6 z2|e'3 d' b2 g2|c'3 b g2 e2|a2 c'2 f2 a2|b4 ^d'4"],
 ['C D G Em C D B7 Em',"e'3 d' c'2 e'2|f'3 e' d'4|d'3 c' b2 d'2|e'3 b g4|c'2 d' e' g'2 e'2|f'2 d'2 a4|b2 ^d'2 f'2 a2|e'6 z2"],
 ks=1,k_=1,v=[[('over',-1,1)],[('metais',-1,1),('over',-1,.7)],[('dist',-1,.9),('metais',-1,.8),('cor',0,.6)]],h=1,ff=.93,ba=['bpua','11111111'],ac=[['muda','xoxoxoxo',-1,.9,.4],['dist','x.....x.',-1,.6,.9],['orgr','x.......',0,.6,1]],kit=16,dr={'k':'x..xx.x.','s':'..X...X.','h':'xxxxxxxx','c':'x.......|........|........|........'},mix=dict(d=-3,b=-5,c=-7))
