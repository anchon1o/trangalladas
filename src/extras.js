/* ===== COMPLEMENTOS, XESTOS E VOCES =====
   LK[personaxe]={k:[gorro,lentes,cara,xesto],cr:coroa}. Cada personaxe só o leva unha persoa, así que abonda gardalo polo personaxe
   e todos os xogos o pintan sen saber nada. Cada peza debúxase unha soa vez, coa base en 0,0, e axústase á cabeza de cada quen. */
const LK={};
/* canto sobe o que leva na cabeza, para non tapar os nomes */
const altoK=i=>{const q=LK[i%CH.length];if(!q)return 0;const A=CAB[CH[i%CH.length].id],h=(GOR[q.k?.[0]]?.h||0);return h||q.cr?max(0,-A[1]+(h+(q.cr?h?28:36:0))*A[2]-118):0};
const LKK=i=>{const q=LK[i%CH.length];return CH[i%CH.length].cv+'~'+(q?(q.k||[]).join(',')+(q.cr?'c':'')+(q.tm??''):'')};
/* onde lle queda o gorro: x, y, escala; e a metade do ancho do pescozo para a bufanda */
const CAB={pemento:[0,-97,.95,24],centola:[0,-91,1.02,38],mexillon:[0,-105,1,27],tetilla:[0,-96,.62,40],polbo:[0,-105,1.05,29],percebe:[0,-104,.95,29],cebola:[0,-90,.95,37],castana:[0,-92,.95,39],cabaza:[0,-93,1.05,45],allo:[0,-92,.85,37],sardina:[4,-87,1,45],pera:[0,-101,.78,42],cogomelo:[0,-108,1.05,29],remolacha:[0,-93,1.05,38],lagostino:[0,-103,.95,28],repolo:[0,-97,1.05,43],vieira:[0,-98,1,44],oliva:[0,-99,1,43],grelos:[0,-99,1,36],sifon:[0,-101,.8,37],regadeira:[0,-93,1,36],xeado:[0,-101,.9,43],vinilo:[0,-104,1,46],botavino:[8,-105,.75,43]};
/* cada peza: nome en catro idiomas, alto (para poñer a coroa enriba) e condición para gañala (sen condición, libre) */
const GOR=[
 {n:['Nada','Res','Ezer ez','Nada','None'],h:0},
 {n:['Boina','Boina','Txapela','Boina','Beret'],h:17,d(c){ell(c,2,-8,37,13,INK);ell(c,-3,-11,30,8,'#4a3b70');limb(c,3,-19,6,-27,0,5,INK);rr(c,-26,-5,52,8,4,'#140b2b')}},
 {n:['Sombreiro de palla','Barret de palla','Lastozko kapela','Sombrero de paja','Straw hat'],h:27,d(c){ell(c,0,0,50,10,'#c98a12');ell(c,-2,-2,47,8.5,'#ffd766');c.fillStyle='#e2a52a';c.fill(new Path2D('M-25-3C-25-26-14-31 0-31C14-31 25-26 25-3Z'));c.fillStyle='#ffd766';c.fill(new Path2D('M-25-3C-25-26-16-31-3-31C8-31 17-26 17-3Z'));rr(c,-25.5,-11,51,8,2,'#e8382f')}},
 {n:['Gorra','Gorra','Bisera','Gorra','Cap'],h:22,d(c){c.fillStyle='#22409c';c.fill(new Path2D('M14-4C36-7 52-2 56 4C44 6 22 4 10 1Z'));c.fillStyle='#2f66e0';c.fill(new Path2D('M-29 1C-31-20-16-27 0-27C17-27 30-19 29 1C10-4-12-4-29 1Z'));c.fillStyle='#7ba4ff';c.fill(new Path2D('M-24-6C-22-17-14-22-7-23C-13-17-15-11-16-6Z'));ell(c,0,-27,5,3.5,'#ffc62b')}},
 {n:['Gorro de la','Gorro de llana','Artilezko txanoa','Gorro de lana','Woolly hat'],h:36,d(c){c.fillStyle='#b93d8b';c.fill(new Path2D('M-29-2C-31-28-14-34 0-34C14-34 31-28 29-2Z'));c.fillStyle='#ec5fa3';c.fill(new Path2D('M-29-2C-31-28-16-34-3-34C8-34 22-26 20-2Z'));rr(c,-33,-9,66,14,7,'#fff');for(let i=-3;i<4;i++)rr(c,i*9-1,-7,2.5,10,1,'#d9cfe6');ell(c,0,-37,11,11,'#d9cfe6');ell(c,-1.500,-38.500,9.5,9.5,'#fff')}},
 {n:['Gorro de festa','Barret de festa','Festa txanoa','Gorro de fiesta','Party hat'],h:50,d(c){poly(c,[[-23,2],[23,2],[0,-50]],'#2f66e0');poly(c,[[-23,2],[8,2],[0,-50]],'#5b8bff');for(const[a,b,k]of[[-9,-8,'#ffc62b'],[7,-14,'#ff9ac6'],[-2,-26,'#7dff9b'],[11,-3,'#ffc62b']])ell(c,a,b,4,4,k);for(let i=0;i<7;i++){const q=i/7*TAU;ell(c,cos(q)*7,-50+sin(q)*7,4.5,4.5,i%2?'#ffc62b':'#e8382f')}}},
 {n:['Gorro de Nadal','Barret de Nadal','Eguberri txanoa','Gorro de Navidad','Santa hat'],h:34,d(c){c.fillStyle='#ab1f3a';c.fill(new Path2D('M-29-2C-28-30-6-44 12-40C32-35 44-20 45-6C38-14 30-18 27-14L29-2Z'));c.fillStyle='#e8382f';c.fill(new Path2D('M-29-2C-28-30-6-44 12-40C26-36 34-28 37-20C28-22 20-18 19-2Z'));ell(c,45,-3,9,9,'#d9cfe6');ell(c,44,-4,7.5,7.5,'#fff');rr(c,-33,-9,66,14,7,'#fff')}},
 {n:['Cociñeira','Cuiner','Sukaldaria','Cocinero','Chef'],h:44,d(c){for(const[a,b,r]of[[-20,-30,16],[20,-30,16],[0,-37,18]])ell(c,a+2,b+2,r,r,'#d9cfe6');for(const[a,b,r]of[[-20,-31,15],[19,-31,15],[0,-39,17]])ell(c,a,b,r,r,'#fff');rr(c,-25,-26,50,29,3,'#d9cfe6');rr(c,-25,-26,40,29,3,'#fff')}},
 {n:['Vaqueiro','Vaquer','Cowboya','Vaquero','Cowboy'],h:33,d(c){c.fillStyle='#7c3626';c.fill(new Path2D('M-58-10C-44 6-20 6 0 6C20 6 44 6 58-10C46-2 34-4 24-6L-24-6C-34-4-46-2-58-10Z'));c.fillStyle='#b5622c';c.fill(new Path2D('M-25-3C-27-24-20-38-9-35C-4-33 4-33 9-35C20-38 27-24 25-3Z'));c.fillStyle='#d98a4a';c.fill(new Path2D('M-22-6C-23-22-18-33-10-31C-13-24-14-15-14-6Z'));rr(c,-25,-10,50,7,2,INK)},u:['xog',10]},
 {n:['Copa','Copalta','Kopa-kapela','Chistera','Top hat'],h:50,d(c){ell(c,0,0,42,9,INK);rr(c,-25,-50,50,50,4,INK);rr(c,-20,-46,9,40,4,'#5b4590');rr(c,-25,-14,50,10,0,'#e8382f');ell(c,0,-50,25,5,'#483473')},u:['par',1]},
 {n:['Viquinga','Víking','Bikingoa','Vikingo','Viking'],h:32,d(c){for(const d of[-1,1]){c.fillStyle=d>0?'#cbb9a6':'#fff3d6';c.beginPath();c.moveTo(d*23,-14);c.quadraticCurveTo(d*52,-14,d*48,-48);c.quadraticCurveTo(d*42,-28,d*24,-28);c.closePath();c.fill()}c.fillStyle='#5b6880';c.fill(new Path2D('M-30 1C-31-22-16-33 0-33C16-33 31-22 30 1Z'));c.fillStyle='#8d9bb0';c.fill(new Path2D('M-30 1C-31-22-18-33-4-33C8-33 20-20 18 1Z'));rr(c,-32,-5,64,9,4,'#c98a12');rr(c,-4,-33,8,34,2,'#ffc62b');for(const x of[-22,-12,12,22])ell(c,x,-.5,2.4,2.4,'#fff0a0')},u:['gan',5]},
 {n:['De maga','De mag','Aztiarena','De mago','Wizard'],h:64,d(c){ell(c,0,1,46,9,'#22409c');c.fillStyle='#22409c';c.fill(new Path2D('M-27 0C-18-26-12-50 14-66C10-48 20-24 27 0Z'));c.fillStyle='#3263d6';c.fill(new Path2D('M-27 0C-18-26-12-50 14-66C2-46 4-22 10 0Z'));for(const[x,y,r]of[[-10,-12,6],[9,-26,5],[0,-44,3.5]]){const p=[];for(let i=0;i<10;i++){const q=i/10*TAU-PI/2,R=i%2?r*.45:r;p.push([x+cos(q)*R,y+sin(q)*R])}poly(c,p,'#ffe28a')}},u:['xog',40]},
 {n:['Pato','Ànec','Ahatea','Pato','Duck'],h:42,d(c){ell(c,0,-13,31,18,'#e2a52a');ell(c,-2,-15,28,16,'#ffd23d');ell(c,19,-33,14,14,'#ffd23d');poly(c,[[29,-36],[46,-31],[29,-26]],'#ff7a2f');ell(c,22,-36,2.6,3.2,INK);poly(c,[[-30,-18],[-44,-32],[-20,-26]],'#ffd23d');ell(c,-6,-13,14,8,'#e2a52a',-.2)},u:['ult',3]},
 {n:['Hélice','Hèlix','Helizea','Hélice','Propeller'],h:36,d(c,t){c.fillStyle='#e8382f';c.fill(new Path2D('M-28 1C-29-18-15-25 0-25C15-25 29-18 28 1Z'));c.fillStyle='#ffc62b';c.fill(new Path2D('M-11 1C-12-16-6-25 0-25C6-25 12-16 11 1Z'));rr(c,-30,-3,60,7,3,'#2f66e0');limb(c,0,-24,0,-35,0,4,INK);const w=28*cos(t*16);ell(c,w/2,-36,abs(w/2)+2,5,'#2fa553');ell(c,-w/2,-36,abs(w/2)+2,5,'#7dff9b')},u:['rac',3]},
];
const LEN=[
 {n:['Nada','Res','Ezer ez','Nada','None']},
 {n:['Redondas','Rodones','Biribilak','Redondas','Round'],d(c){c.lineWidth=4;c.strokeStyle=INK;for(const d of[-1,1]){ell(c,d*14,0,13,13,'rgba(255,255,255,.25)');c.beginPath();c.arc(d*14,0,13,0,TAU);c.stroke()}c.beginPath();c.moveTo(-2,-2);c.quadraticCurveTo(0,-5,2,-2);c.stroke()}},
 {n:['De sol','De sol','Eguzkitakoak','De sol','Sunglasses'],d(c){for(const d of[-1,1]){c.fillStyle=INK;c.beginPath();c.roundRect(d*15-14,-10,28,22,[5,5,11,11]);c.fill();c.save();c.beginPath();c.roundRect(d*15-14,-10,28,22,[5,5,11,11]);c.clip();limb(c,d*15-9,12,d*15+3,-12,0,5,'#5b4590');c.restore()}rr(c,-32,-11,64,6,3,INK)}},
 {n:['Corazóns','Cors','Bihotzak','Corazones','Hearts'],d(c){for(const d of[-1,1]){c.save();c.translate(d*15,1);c.fillStyle='#ab1f3a';c.fill(new Path2D('M0 15C-20 2-16-14-7-13C-3-13 0-9 0-7C0-9 3-13 7-13C16-14 20 2 0 15Z'));c.scale(.72,.72);c.fillStyle='#ff6b8a';c.fill(new Path2D('M0 15C-20 2-16-14-7-13C-3-13 0-9 0-7C0-9 3-13 7-13C16-14 20 2 0 15Z'));c.restore()}rr(c,-4,-5,8,4,2,'#ab1f3a')}},
 {n:['De tres dimensións','De tres dimensions','Hiru dimentsiokoak','De tres dimensiones','3D glasses'],d(c){rr(c,-33,-13,66,25,5,'#d9cfe6');rr(c,-33,-13,63,23,5,'#fff');rr(c,-28,-8,24,14,2,'#e8382f');rr(c,4,-8,24,14,2,'#2f9ee0')}},
 {n:['Monóculo','Monocle','Monokuloa','Monóculo','Monocle'],d(c){c.lineWidth=4;c.strokeStyle='#c98a12';ell(c,13,0,14,14,'rgba(255,255,255,.28)');c.beginPath();c.arc(13,0,14,0,TAU);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(26,5);c.quadraticCurveTo(38,24,28,44);c.stroke()},u:['gan',3]},
 {n:['Parche','Pegat','Adabakia','Parche','Eyepatch'],d(c){limb(c,-34,-16,34,-7,-3,3.5,INK);c.fillStyle=INK;c.fill(new Path2D('M0-13L26-10C28 6 20 15 12 15C3 14-2 4 0-13Z'))},u:['ult',5]},
 {n:['De mergullo','De busseig','Urpekaritzakoak','De buceo','Diving mask'],d(c){rr(c,-35,-15,70,31,14,'#17918f');rr(c,-29,-10,58,21,10,'#aee9ff');c.save();c.globalAlpha=.7;limb(c,-20,7,-12,-7,0,5,'#fff');limb(c,-9,7,-4,-2,0,3,'#fff');c.restore();ell(c,12,1,6,6,INK);ell(c,-12,1,6,6,INK)},u:['xog',25]},
];
const CAR=[
 {n:['Nada','Res','Ezer ez','Nada','None']},
 {n:['Bigote','Bigoti','Bibotea','Bigote','Moustache'],d(c){c.fillStyle=INK;c.fill(new Path2D('M0-3C-6-9-15-7-20 0C-24 4-29 3-31-1C-31 9-20 13-11 9C-6 7-2 5 0 2C2 5 6 7 11 9C20 13 31 9 31-1C29 3 24 4 20 0C15-7 6-9 0-3Z'))}},
 {n:['Nariz vermello','Nas vermell','Sudur gorria','Nariz roja','Red nose'],d(c){ell(c,0,-3,9.5,9.5,'#ab1f3a');ell(c,-1,-4,8.5,8.5,'#e8382f');ell(c,-4,-7,2.6,2,'#ff9a8a')}},
 {n:['Paxarela','Corbatí','Begizta','Pajarita','Bow tie'],b:1,d(c){poly(c,[[0,0],[-24,-12],[-24,12]],'#ab1f3a');poly(c,[[0,0],[24,-12],[24,12]],'#ab1f3a');poly(c,[[-1,-1],[-22,-11],[-22,6]],'#e8382f');poly(c,[[1,-1],[22,-11],[22,6]],'#e8382f');rr(c,-6,-6,12,12,4,'#ff6b5a')}},
 {n:['Bufanda','Bufanda','Bufanda','Bufanda','Scarf'],b:1,bf:1,d(c,t,w){const W2=w+4;c.fillStyle='#7f1a2c';c.beginPath();c.moveTo(W2-20,2);c.lineTo(W2-4,0);c.lineTo(W2+2+3*sin(t*3),30);c.lineTo(W2-16+3*sin(t*3),32);c.fill();c.fillStyle='#e8382f';c.beginPath();c.moveTo(-W2,-8);c.quadraticCurveTo(0,6,W2,-8);c.lineTo(W2,5);c.quadraticCurveTo(0,20,-W2,5);c.closePath();c.fill();c.save();c.clip();for(let i=-5;i<6;i++)limb(c,i*15,-14,i*15+4,24,0,5,'#fff');c.restore();rr(c,W2-24,-4,20,15,6,'#c72f45')}},
 {n:['Barba','Barba','Bizarra','Barba','Beard'],d(c){c.fillStyle='#d9cfe6';c.fill(new Path2D('M-30-4C-32 22-14 38 0 42C14 38 32 22 30-4C22 6 12 4 0-1C-12 4-22 6-30-4Z'));c.fillStyle='#fff';c.fill(new Path2D('M-30-4C-32 20-16 34-3 38C10 34 24 18 24 2C16 5 10 3 0-1C-12 4-22 6-30-4Z'));c.fillStyle='#ab1f3a';c.beginPath();c.ellipse(0,11,8,4.5,0,0,TAU);c.fill()},u:['par',3]},
 {n:['Medalla','Medalla','Domina','Medalla','Medal'],b:1,d(c){poly(c,[[-20,-13],[-9,-13],[3,8],[-5,10]],'#2f66e0');poly(c,[[20,-13],[9,-13],[-3,8],[5,10]],'#22409c');ell(c,0,15,12,12,'#c98a12');ell(c,-1,14,10,10,'#ffd23d');txt(c,'1',-1,15,13,'#c98a12')},u:['par',2]},
];
const XES=[
 {n:['Brazos arriba','Braços amunt','Besoak gora','Brazos arriba','Arms up']},
 {n:['Brincos','Salts','Jauziak','Saltos','Jumps'],f:(o,t)=>({...o,air:(o.air||0)+34*abs(sin(t*6.5)),sy:.94+.1*abs(sin(t*6.5))})},
 {n:['Pirueta','Pirueta','Pirueta','Pirueta','Flip'],f:(o,t)=>{const q=cos(t*5.2);return{...o,sx:(o.sx||1)*(max(.28,abs(q))),back:q<0?1:0,air:(o.air||0)+10}}},
 {n:['Baile','Ball','Dantza','Baile','Dance'],f:(o,t)=>({...o,arms:'dan',rot:.2*sin(t*7),air:(o.air||0)+8*abs(sin(t*7))})},
 {n:['Forzudo','Forçut','Indartsua','Forzudo','Strongman'],f:(o,t)=>({...o,arms:'fle',sx:1+.07*max(0,sin(t*5)),sy:1-.03*max(0,sin(t*5))})},
 {n:['Reverencia','Reverència','Agurra','Reverencia','Bow'],f:(o,t)=>{const q=max(0,sin(t*2.6))**.6;return{...o,arms:'rev',rot:.62*q}},u:['gan',8]},
 {n:['Remuíño','Remolí','Zurrunbiloa','Remolino','Whirl'],f:(o,t)=>{const u=(t%1.7)/1.7,q=u<.55?u/.55:0;return{...o,rot:TAU*ease(q),air:(o.air||0)+(q?110*4*q*(1-q)*.6:0)}},u:['rac',4]},
];
const CPZ=[GOR,LEN,CAR,XES],CPN=CPZ.map(a=>a.length);
/* coroa de quen vai en cabeza: enriba do gorro, se leva */
function coroa(c){c.fillStyle='#c98a12';c.fill(new Path2D('M-27 2L-31-25L-14-13L0-33L14-13L31-25L27 2Z'));c.fillStyle='#ffd23d';c.fill(new Path2D('M-27 1L-31-25L-14-13L0-33L8-20L13 1Z'));rr(c,-27,-5,54,8,2,'#ffe98a');for(const[x,y,k]of[[-31,-26,'#e8382f'],[0,-34,'#2f66e0'],[31,-26,'#e8382f']])ell(c,x,y,4.5,4.5,k);ell(c,0,-1,3.4,3.4,'#e8382f')}
/* chámase desde chr0: enriba do corpo (ey, altura dos ollos; fx, canto mira de lado) */
function pezas(c,i,t,ey,fx,B){const q=LK[i%CH.length];if(!q)return;const[g,l,a]=q.k||[],A=CAB[CH[i%CH.length].id],K=CAR[a];
 c.save();if(K?.bf){c.translate(0,-31);K.d(c,t,A[3])}else if(K?.b&&!B){c.translate(fx,-27);K.d(c,t,A[3])}else if(K?.d&&!B){c.translate(fx,ey+13);K.d(c,t)}c.restore();
 if(!B&&LEN[l]?.d){c.save();c.translate(fx,ey);LEN[l].d(c,t);c.restore()}
 const G2=GOR[g];if(G2?.d||q.cr){c.save();c.translate(A[0],A[1]);c.scale(A[2],A[2]);if(B)c.scale(-1,1);if(G2?.d)G2.d(c,t);if(q.cr){c.translate(0,-(G2?.h||0)-1);if(G2?.h)c.scale(.72,.72);coroa(c)}c.restore()}}
/* combinación ao chou para os robots e para quen xoga con teclado ou mando */
const aochouK=()=>[Math.random()<.6?rint(1,7):0,Math.random()<.35?rint(1,4):0,Math.random()<.35?rint(1,4):0,rint(0,4)];
const vale=v=>Array.isArray(v)?CPN.map((n,i)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<n?v[i]:0):null;

/* ---- o que se vai gañando: contas gardadas no móbil de cada quen ---- */
const CTA=()=>{try{return{xog:0,gan:0,par:0,ult:0,rac:0,ra:0,...JSON.parse(ls('tg-cta')||'{}')}}catch{return{xog:0,gan:0,par:0,ult:0,rac:0,ra:0}}};
const aberta=(p,C=CTA())=>!p.u||C[p.u[0]]>=p.u[1];
/* suma e devolve as pezas que se acaban de abrir */
function conta1(f){const C=CTA(),A=CPZ.map(l=>l.map(p=>aberta(p,C)));f(C);ls('tg-cta',JSON.stringify(C));const N=[];CPZ.forEach((l,i)=>l.forEach((p,j)=>{if(!A[i][j]&&aberta(p,C))N.push([i,j])}));return N}

/* ---- voz de cada personaxe: grave ou aguda, redonda ou rachada ---- */
const VOZ=[['square',330],['sawtooth',165],['triangle',220],['sine',392],['sine',494],['square',147],['triangle',523],['square',262],['triangle',131],['sine',587],['triangle',698],['sine',294],['triangle',196],['square',440],['sawtooth',622],['sine',247],['triangle',440],['square',185],['triangle',330],['sine',350],['sawtooth',139],['triangle',175],['square',523],['sine',660]];
const VZP=[[0,4,7,12],[0,7,5,12],[0,12],[0,2,4,7,9,12],[0,5,0,12],[0,-5,7]];
function voz(ch,k){if(!AU.c||!AU.on)return;const t=AU.c.currentTime,[ty,f]=VOZ[ch%VOZ.length],v=ty=='sine'?.2:ty=='triangle'?.18:.085;if(k=='gana')VZP[ch%6].forEach((n,i,a)=>{const q=f*2**(n/12),l=i==a.length-1;AU.osc(q,t+i*.1,l?.34:.12,v,ty,l?q*1.12:q*1.03)});
 else if(k=='cae'){if(t-(AU.vz||0)<.22)return;AU.vz=t;AU.osc(f*1.5,t,.13,v*.8,ty,f*1.2);AU.osc(f*1.15,t+.12,.26,v*.8,ty,f*.55)}
 else{AU.osc(f,t,.09,v*.8,ty,f*1.5);AU.osc(f*1.5,t+.1,.12,v*.7,ty,f*1.35)}}
