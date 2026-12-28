/* ===== ESTILO (ficha de arte do xogo) =====
   Vector plano con carácter, luz arriba-esquerda, 2 tons + brillo, sen contorno negro.
   Cada minixogo ten o seu mundo de cor; os personaxes son sempre os mesmos 16. */
const INK='#24163d', CREMA='#fff3d6';
const CH=[
 {id:'pemento', col:'#2ea35a', dk:'#2d7257', lt:'#a1d6b5'},
 {id:'centola', col:'#e5183c', dk:'#a51643', lt:'#f397a7'},
 {id:'mexillon', col:'#1a4fa6', dk:'#1f3a89', lt:'#98b0d7'},
 {id:'tetilla', col:'#ffb01a', dk:'#de8a1c', lt:'#ffdb98', ink:1},
 {id:'polbo', col:'#f45ac6', dk:'#af429e', lt:'#fab5e5'},
 {id:'percebe', col:'#007f8c', dk:'#0e5a78', lt:'#8cc5cb'},
 {id:'cebola', col:'#8a3ae8', dk:'#692cb4', lt:'#caa6f5'},
 {id:'castana', col:'#8f5016', dk:'#6d3b2a', lt:'#cdb096'},
 {id:'cabaza', col:'#ff6a0a', dk:'#b74c22', lt:'#ffbc91'},
 {id:'allo', col:'#fbf3ea', dk:'#b58fb8', lt:'#fdfaf6', ink:1},
 {id:'sardina', col:'#8fdcff', dk:'#6d97c4', lt:'#cdefff', ink:1},
 {id:'pera', col:'#eaf545', dk:'#a9ad22', lt:'#f6faab', ink:1},
 {id:'cogomelo', col:'#a59a9c', dk:'#7b6c82', lt:'#d6d2d2'},
 {id:'remolacha', col:'#7d1248', dk:'#61124b', lt:'#c494ad'},
 {id:'lagostino', col:'#ff9c98', dk:'#b76d80', lt:'#ffd2d1', ink:1},
 {id:'repolo', col:'#9aeeb0', dk:'#74a38f', lt:'#d2f7db', ink:1},
 {id:'vieira', col:'#f3c08f', dk:'#af857a', lt:'#fae3cd', ink:1},
 {id:'ourizo', col:'#3a2a55', dk:'#1f1434', lt:'#897f99'},
 {id:'millo', col:'#ffd94a', dk:'#b7954c', lt:'#ffeeae', ink:1},
 {id:'ovo', col:'#ffffff', dk:'#cfc6da', lt:'#ffffff', ink:1},
 {id:'chourizo', col:'#b23423', dk:'#842832', lt:'#dca49c'},
 {id:'empanada', col:'#cf9a4e', dk:'#976c4f', lt:'#e9d2af', ink:1},
 {id:'navalla', col:'#6f7432', dk:'#58533c', lt:'#bec0a3'},
 {id:'amorodo', col:'#ff3d5e', dk:'#b72e59', lt:'#ffa8b7'},
];
/* os 16 primeiros distínguense ben entre si, tamén con daltonismo. Os extras (do 16 en diante) levan a súa cor se non choca con ninguén da sala; se choca, viste outra das 24.
   CDIS: canto se separa cada parella de cores (0-9, de 6 para arriba ben), medido con CIEDE2000 en visión normal, deutan e protan */
const NBASE=16,CDIS='059999996999999699999364509989967999987999993852990998699999999996999999999099996896999949499399989909799989897999999996998990999999999999999999996979099999989998999999969999907999999999991839679699970999997979997477999899999078798759719899999989999709999999969999999699999890999789299999999989999799096979979798989999899999909993997999979979997899690449999895699999999797994049979999999499997598794409579399996999899999939990999999999499999792999959089599999999999169799779809999939999917999979999990926389399984899798939599084659999937999999999992809429969997999895999996490',COR0=CH.map(k=>({col:k.col,dk:k.dk,lt:k.lt,ink:k.ink}));CH.forEach((k,i)=>k.cv=i);
const vestecor=(i,v)=>{const k=CH[i];if(!k||!COR0[v]||k.cv===v)return;Object.assign(k,COR0[v],{cv:v})},cdis=(a,b)=>+CDIS[a*CH.length+b];
/* L: personaxes que hai na sala, por orde de chegada. Devolve só as cores cambiadas, para mandalas aos móbiles */
function repartecor(L){const U=L.filter(i=>i<NBASE),R={};for(const i of L){if(i<NBASE)continue;const f=v=>U.length?min(...U.map(u=>u===v?0:cdis(v,u))):9;let v=[CH[i].cv,i].find(v=>f(v)>=5);if(f(i)>=5)v=i;if(v==null)v=[...COR0.keys()].reduce((a,b)=>f(b)>f(a)?b:a,i);vestecor(i,v);U.push(v);if(v!==i)R[i]=v}CH.forEach((k,i)=>{if(!L.includes(i))vestecor(i,i)});return R}
/* corpos: siluetas de ~100 de alto, pés en y=0, van de y=-112 a y=-16 */
const BODY={
 pemento:new Path2D('M-34-84C-40-104-14-112-2-103C12-113 38-106 35-82C34-60 24-44 20-30C15-13-8-10-15-26C-22-42-30-62-34-84Z'),
 centola:new Path2D('M-44-54C-46-82-22-99 0-99C22-99 46-82 44-54C42-30 22-17 0-17C-22-17-42-30-44-54Z'),
 mexillon:new Path2D('M2-14C-15-19-38-46-41-74C-43-102-22-115 1-115C25-115 43-100 40-72C36-44 17-18 2-14Z'),
 tetilla:new Path2D('M0-116C7-116 9-109 8-102C12-86 42-66 42-40C42-22 22-15 0-15C-22-15-42-22-42-40C-42-66-12-86-8-102C-9-109-7-116 0-116Z'),
 polbo:new Path2D('M0-114C26-114 40-94 38-72C37-58 30-52 30-42C38-34 44-26 38-20C30-14 24-24 18-22C12-14 6-14 0-20C-6-14-12-14-18-22C-24-24-30-14-38-20C-44-26-38-34-30-42C-30-52-37-58-38-72C-40-94-26-114 0-114Z'),
 percebe:new Path2D('M-21-82C-27-64-37-42-31-22C-18-12 18-12 31-22C37-42 27-64 21-82Z'),
 cebola:new Path2D('M0-108C6-98 10-92 24-86C44-76 46-50 36-34C28-20 12-15 0-15C-12-15-28-20-36-34C-46-50-44-76-24-86C-10-92-6-98 0-108Z'),
 castana:new Path2D('M0-108C8-96 40-86 42-54C43-28 24-16 0-16C-24-16-43-28-42-54C-40-86-8-96 0-108Z'),
 cabaza:new Path2D('M0-98C32-108 51-86 49-57C47-29 27-15 0-15C-27-15-47-29-49-57C-51-86-32-108 0-98Z'),
 allo:new Path2D('M-5-118C-4-101-10-95-24-85C-47-70-47-40-33-26C-20-14 20-14 33-26C47-40 47-70 24-85C10-95 5-101 7-118Z'),
 sardina:new Path2D('M-58-56C-46-79-22-93 8-93C38-93 56-77 57-57C57-36 38-19 8-19C-22-19-46-35-58-56Z'),
 pera:new Path2D('M0-110C15-110 20-97 24-82C28-68 44-58 43-38C41-20 22-15 0-15C-22-15-41-20-43-38C-44-58-28-68-24-82C-20-97-15-110 0-110Z'),
 cogomelo:new Path2D('M-52-72C-52-101-27-116 0-116C27-116 52-101 52-72C52-63 38-61 29-61C31-42 33-27 25-19C12-13-12-13-25-19C-33-27-31-42-29-61C-38-61-52-63-52-72Z'),
 remolacha:new Path2D('M0-99C33-102 49-80 45-56C41-34 21-29 0-12C-21-29-41-34-45-56C-49-80-33-102 0-99Z'),
 lagostino:new Path2D('M-30-84C-30-104-16-113 0-113C16-113 30-104 31-84C33-60 34-40 27-26C16-13-14-13-22-24C-29-38-31-60-30-84Z'),
 repolo:(()=>{const p=new Path2D;for(let i=0;i<9;i++){const q=i/9*Math.PI*2-Math.PI/2;p.moveTo(Math.cos(q)*31+15,-58+Math.sin(q)*29);p.arc(Math.cos(q)*31,-58+Math.sin(q)*29,15,0,7)}p.moveTo(36,-58);p.arc(0,-58,36,0,7);return p})(),
 vieira:(()=>{const p=new Path2D,n=7,f=i=>{const a=Math.PI*(1.06-i/n*1.12);return[Math.cos(a)*49,-56-Math.sin(a)*44]};p.moveTo(-13,-15);p.lineTo(-24,-17);p.lineTo(-22,-31);let q=f(0);p.quadraticCurveTo(-44,-38,q[0],q[1]);for(let i=1;i<=n;i++){const e=f(i),m=[(q[0]+e[0])/2,(q[1]+e[1])/2],l=Math.hypot(m[0],m[1]+56)||1;p.quadraticCurveTo(m[0]*(1+22/l),-56+(m[1]+56)*(1+22/l),e[0],e[1]);q=e}p.quadraticCurveTo(44,-38,22,-31);p.lineTo(24,-17);p.lineTo(13,-15);p.closePath();return p})(),
 ourizo:(()=>{const p=new Path2D,n=34;for(let i=0;i<n;i++){const a=i/n*Math.PI*2-Math.PI/2,r=i%2?36:i%4?55:49;p[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.min(-13,-60+Math.sin(a)*r))}p.closePath();return p})(),
 millo:new Path2D('M0-120C19-120 31-92 31-62C31-34 20-15 0-15C-20-15-31-34-31-62C-31-92-19-120 0-120Z'),
 ovo:new Path2D('M-8-104C12-114 24-98 38-92C56-84 47-68 54-54C60-38 44-34 36-24C28-13 10-18-4-15C-20-11-30-20-42-26C-58-34-48-50-53-64C-57-82-40-84-32-94C-26-102-18-100-8-104Z'),
 chourizo:new Path2D('M-29-88C-30-104-17-112 0-112C18-112 30-105 31-88C33-64 36-46 30-30C25-18 13-15 0-15C-14-15-24-18-28-30C-33-48-27-66-29-88Z'),
 empanada:new Path2D('M-56-30C-56-78-32-104 0-104C32-104 56-78 56-30C56-18 44-15 0-15C-44-15-56-18-56-30Z'),
 navalla:new Path2D('M-24-114C-10-119 14-119 27-114C30-84 30-46 26-20C12-14-12-14-26-20C-29-48-28-86-24-114Z'),
 amorodo:new Path2D('M0-102C16-106 46-102 46-74C46-48 22-22 6-15C2-13-2-13-6-15C-22-22-46-48-46-74C-46-102-16-106 0-102Z'),
};
const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos, abs=Math.abs, min=Math.min, max=Math.max, PI=Math.PI;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), rint=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const ease=t=>1-Math.pow(1-clamp(t),3), back=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t};
function limb(c,x0,y0,x1,y1,bend,w,col){const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1;
 c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx-dy/l*bend,my+dx/l*bend,x1,y1);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
/* o: walk(fase|null) arms idle|up|push|hold|cover, mood ok|win|sad|wow|hot|zzz, face -1..1, rot, sx, sy, air */
/* en teles con pouca forza (LOW) cada pose do personaxe debúxase unha vez e gárdase como imaxe */
let LOW=0;const SPR=new Map;
function chr(c,i,x,y,s=1,o={}){const V=o.mood=='win'&&o.arms=='up'&&LK[i%CH.length]?.k?.[3];if(V&&XES[V]?.f)return chr0(c,i,x,y,s,XES[V].f(o,(o.t??performance.now()/1000)+i*.31));if(!LOW||o.air||o.rot||o.face||o.t!=null||!(s>.05))return chr0(c,i,x,y,s,o);
 const w=o.walk,m=c.getTransform(),z=Math.ceil(s*Math.hypot(m.a,m.b)*8)/8,f=w!=null?((Math.round(w/TAU*14)%14)+14)%14:Math.floor(performance.now()/1000%4.833*9),K=i+'|'+(w!=null?'w':'')+f+'|'+(o.mood||'')+(o.arms||'')+(o.dir||1)+(o.shadow===0?'n':'')+(o.back?'b':'')+'|'+z+'|'+LKK(i);let q=SPR.get(K);
 if(!q){if(SPR.size>520){let n=0;for(const k of SPR.keys()){SPR.delete(k);if(++n>130)break}}q=document.createElement('canvas');q.width=Math.ceil(210*z);q.height=Math.ceil(265*z);const d=q.getContext('2d');chr0(d,i,105*z,245*z,z,{...o,sx:1,sy:1,walk:w!=null?f/14*TAU:null,t:w!=null?0:f/9});SPR.set(K,q)}
 const a=s*(o.sx||1),b=s*(o.sy||1);c.drawImage(q,x-105*a,y-245*b,210*a,265*b)}
const SARB=new Path2D('M0-100C27-100 40-82 40-58C40-32 24-17 0-17C-24-17-40-32-40-58C-40-82-27-100 0-100Z');
function chr0(c,i,x,y,s=1,o={}){
 if(!(s>.001))return;
 const k=CH[i%CH.length],t=(o.t??performance.now()/1000)+i*1.37,B=o.back,p=B&&k.id=='sardina'?SARB:BODY[k.id],w=o.walk,face=o.face||0;
 c.save();c.translate(x,y);
 if(o.shadow!==0){c.save();c.globalAlpha*=.2*(o.air?clamp(1-o.air/160,.25,1):1);{const tm=LK[i%CH.length]?.tm;if(tm!=null){c.globalAlpha=1;c.fillStyle=TMC[tm];c.beginPath();c.ellipse(0,2,46*s,11*s,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(0,2,37*s,7.5*s,0,0,TAU);c.fill();c.globalAlpha=.2}}c.fillStyle=INK;c.beginPath();c.ellipse(0,2,38*s*(o.air?clamp(1-o.air/260,.5,1):1),8*s,0,0,TAU);c.fill();c.restore()}
 c.scale(s*(o.sx||1),s*(o.sy||1));if(o.air)c.translate(0,-o.air/s);if(o.rot){c.translate(0,-50);c.rotate(o.rot);c.translate(0,50)}
 const br=1+.018*sin(t*2.6),bob=w!=null?-abs(sin(w))*7:0;
 // pernas
 for(const d of[-1,1]){let fx=d*13,fy=-3,kb=d*3;
  if(w!=null){const f=w+(d>0?PI:0);/* o pé vai polo aire cara a diante e apoiado cara a atrás */fx=-cos(f)*20*(o.dir||1);fy=-3-max(0,sin(f))*17;kb=-7*(o.dir||1);if(B){fx=d*12;fy=-3-max(0,sin(f))*24;kb=d*5}}
  if(o.air){fx=d*17;fy=-9;kb=d*9}
  limb(c,d*9,-24+bob,fx,fy-3,kb,7,k.dk);
  c.fillStyle=INK;c.beginPath();const dd=w!=null?(o.dir||1):d;if(B){const q=clamp((-3-fy)/16);c.ellipse(fx,fy,9.5,6+5*q,0,0,TAU);c.fill();if(q>.3)ell(c,fx,fy+1,5.5,6.5*q,'#8d82a3')}else{c.ellipse(fx+dd*5,fy,11,6,0,0,TAU);c.fill()}}
 c.translate(0,bob);
 if(k.id=='centola')for(const d of[-1,1])for(const[y,ex,ey,b]of[[-40,64,-22,-12],[-30,54,-4,-9]])limb(c,d*30,y,d*ex,ey,d*b,6,k.dk);
 // brazo de atrás/diante
 const A=o.arms||(w!=null?'run':'idle'),hand=(d)=>{let hx=d*50,hy=-34+2*sin(t*2.6+d),b=d*8;
  if(A=='up'){hx=d*(46+3*sin(t*14));hy=-112+6*sin(t*14+d);b=d*-12}
  if(A=='push'){hx=(o.dir||1)*(56+d*3);hy=-56+d*7;b=6}
  if(A=='hold'){hx=d*30;hy=-118;b=d*-16}
  if(A=='cover'){hx=d*17;hy=-66;b=d*20}
  if(A=='run'){const f=(w||0)+(d>0?0:PI);hx=d*30-cos(f)*22*(o.dir||1);hy=-46-6*sin(f);b=d*9;if(B){hx=d*(49-5*cos(f));hy=-52-20*cos(f);b=d*13}}
  if(A=='dan'){hx=d*50;hy=-70+34*sin(t*14+(d>0?0:PI));b=d*-9}
  if(A=='fle'){hx=d*46;hy=-92-5*max(0,sin(t*10));b=d*24}
  if(A=='rev'){hx=d>0?20:-46;hy=d>0?-36:-64;b=d*14}
  if(A=='back'){hx=-(o.dir||1)*(44+d*3);hy=-60+d*6;b=5}
  return[hx,hy,b]};
 const arm=d=>{const[hx,hy,b]=hand(d);limb(c,d*32,-56,hx,hy,b,7,k.dk);if(k.id=='centola'){c.save();c.translate(hx,hy);c.rotate(Math.atan2(hy+56,hx-d*32)+PI/2);ell(c,0,1,10,9,k.dk);ell(c,-1,0,8.5,8,k.col);for(const e of[-1,1]){c.fillStyle=e>0?k.dk:k.col;c.beginPath();c.moveTo(e*9,1);c.quadraticCurveTo(e*17,-13,e*2.5,-23);c.quadraticCurveTo(e*7,-12,e*1.5,-5);c.closePath();c.fill()}c.restore();return}c.fillStyle='#fff';c.beginPath();c.arc(hx,hy,8.5,0,TAU);c.fill();c.fillStyle='#d9cfe6';c.beginPath();c.arc(hx,hy,8.5,.5,2.2);c.fill()};
 if(A!='cover'&&A!='none')for(const d of[-1,1])arm(d);
 c.save();c.translate(0,-16);c.scale(1+(1-br)*.6,br);c.translate(0,16);
 // adornos por detrás
 if(k.id=='pemento'){c.strokeStyle='#5d7f2b';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(0,-102);c.quadraticCurveTo(-2,-118,11,-124);c.stroke()}
 if(k.id=='cebola'){c.lineCap='round';for(const a of[-9,0,9]){c.strokeStyle=a?'#5fae4d':'#8fd06a';c.lineWidth=6;c.beginPath();c.moveTo(0,-100);c.quadraticCurveTo(a*.4,-114,a*1.5,-126+abs(a)*.7);c.stroke()}}
 if(k.id=='centola'){c.fillStyle=k.dk;for(let a=-4;a<=4;a++){const q=a*.33-PI/2,x=cos(q)*42,y=-58+sin(q)*40;c.beginPath();c.moveTo(x+cos(q+1.6)*7,y+sin(q+1.6)*7);c.lineTo(x+cos(q)*17,y+sin(q)*17);c.lineTo(x-cos(q+1.6)*7,y-sin(q+1.6)*7);c.fill()}}
 if(k.id=='cabaza'){c.strokeStyle='#4f7d2b';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(0,-98);c.quadraticCurveTo(0,-112,12,-119);c.stroke();ell(c,-13,-107,14,7,'#6fae45',-.35)}
 if(k.id=='allo'){for(const a of[-9,0,9])limb(c,a,-18,a*1.5,-6,0,3,k.dk)}
 if(B&&k.id=='sardina')poly(c,[[-13,-92],[0,-128],[13,-92]],k.dk);else if(k.id=='sardina'){poly(c,[[-46,-56],[-80,-86],[-71,-57],[-82,-30]],k.dk);poly(c,[[-26,-84],[-20,-112],[-9,-104],[0,-113],[9,-102],[18,-107],[28,-84]],k.dk)}
 if(k.id=='mexillon'){c.save();c.translate(9,-4);c.fillStyle='#1b2f70';c.fill(p);c.translate(-4,1);c.fillStyle='#ff9a3d';c.fill(p);c.restore()}
 if(k.id=='pera'){limb(c,0,-106,6,-122,2,6,'#7c4a26');ell(c,19,-117,14,7,'#4fa33a',-.35)}
 if(k.id=='remolacha')for(const[a,h]of[[-20,-122],[0,-130],[20,-122]]){limb(c,0,-94,a,h+8,a*.3,5,'#d13a72');ell(c,a,h+4,9,15,'#3f9a48',a*.02)}
 if(k.id=='lagostino'){for(const d of[-1,1]){limb(c,d*9,-106,d*58,-70,d*-34,4,k.dk);limb(c,d*6,-108,d*40,-122,d*-12,4,k.dk)}poly(c,[[-8,-106],[2,-134],[9,-106]],k.dk);
  for(const[x,y,q,z]of[[56,-78,-.9,.8],[66,-70,-.2,.8],[62,-84,-.5,1]]){c.save();c.translate(x,y);c.rotate(q);ell(c,0,-8*z,7*z,14*z,k.dk);ell(c,-1,-8*z,4.5*z,11*z,k.lt);c.restore()}for(const[x,y,q]of[[57,-62,10],[50,-46,13],[36,-32,16]]){ell(c,x+1.5,y+1.5,q+1,q+1,k.dk);ell(c,x-1,y-1,q-1.5,q-1.5,k.col);ell(c,x-3,y-4,q*.4,q*.28,k.lt)}}
 if(k.id=='navalla'){c.fillStyle='#d8b48c';c.beginPath();c.moveTo(-15,-108);c.quadraticCurveTo(-20,-136,2+3*sin(t*2),-138);c.quadraticCurveTo(24,-136,17,-108);c.fill();c.fillStyle='#fff0d8';c.beginPath();c.ellipse(-4+3*sin(t*2),-125,5,8,.3,0,TAU);c.fill()}
 if(k.id=='chourizo'){c.lineCap='round';c.strokeStyle='#e9d6b4';c.lineWidth=4;c.beginPath();c.moveTo(0,-112);c.quadraticCurveTo(-16,-134,2,-134);c.quadraticCurveTo(17,-133,1,-112);c.stroke();for(const d of[-1,1])poly(c,[[0,-108],[d*13,-122],[d*17,-110]],k.dk)}
 if(k.id=='millo'){for(const[a,h]of[[-9,-133],[0,-137],[10,-132]])limb(c,a*.3,-112,a,h,a*.4,3,'#b5762e');for(const d of[-1,1]){c.fillStyle='#2f7d3a';c.beginPath();c.moveTo(d*4,-14);c.quadraticCurveTo(d*50,-34,d*43,-92);c.quadraticCurveTo(d*22,-70,d*4,-14);c.fill()}}
 // corpo con sombra e luz recortadas
 c.fillStyle=k.dk;c.fill(p);if(k.cv==9){c.strokeStyle='#8f6496';c.lineWidth=5;c.lineJoin='round';c.stroke(p)}c.save();c.clip(p);
 c.save();c.translate(-7,-6);c.fillStyle=k.col;c.fill(p);c.restore();
 if(k.id=='centola'){c.fillStyle=k.dk;for(const[a,b]of[[-24,-76],[-6,-88],[14,-84],[28,-68],[-32,-40]]){c.beginPath();c.arc(a,b,3.4,0,TAU);c.fill()}}
 if(k.id=='mexillon'){c.strokeStyle=k.dk;c.lineWidth=2.8;c.globalAlpha=.6;for(let q=0;q<5;q++){c.beginPath();c.ellipse(1,-16,12+q*9,30+q*18,0,PI*1.02,PI*1.98);c.stroke()}c.globalAlpha=1}
 if(k.id=='percebe'){c.strokeStyle=k.dk;c.lineWidth=2.6;c.globalAlpha=.75;for(let j=0;j<8;j++)for(let i=0;i<7;i++){const x=(i-3)*11+(j%2)*5.5,y=-78+j*9;c.beginPath();c.arc(x,y,5,.15*PI,.85*PI);c.stroke()}c.globalAlpha=1}
 if(k.id=='cebola'){c.strokeStyle=k.lt;c.globalAlpha=.55;c.lineWidth=3;for(const a of[-26,-9,14,32]){c.beginPath();c.moveTo(a*.15,-104);c.quadraticCurveTo(a*1.6,-62,a*.5,-14);c.stroke()}c.globalAlpha=1}
 if(k.id=='castana'){c.fillStyle='#e6c79c';c.beginPath();c.ellipse(0,-14,40,15,0,0,TAU);c.fill()}
 if(k.id=='polbo'){c.fillStyle=k.lt;for(const[a,b,r]of[[22,-98,5],[29,-86,3.5],[14,-107,3]]){c.beginPath();c.arc(a,b,r,0,TAU);c.fill()}}
 if(k.id=='cabaza'){c.strokeStyle=k.dk;c.globalAlpha=.6;c.lineWidth=3.5;for(const a of[-34,-16,16,34]){c.beginPath();c.moveTo(a*.35,-102);c.quadraticCurveTo(a*1.35,-58,a*.5,-12);c.stroke()}c.globalAlpha=1}
 if(k.id=='allo'){c.strokeStyle='#a56bb0';c.globalAlpha=.75;c.lineWidth=3.4;for(const a of[-32,-14,14,32]){c.beginPath();c.moveTo(a*.1,-112);c.quadraticCurveTo(a*1.5,-66,a*.4,-14);c.stroke()}c.globalAlpha=1}
 if(k.id=='sardina'){c.fillStyle='#eafaff';c.beginPath();c.ellipse(6,-22,54,17,0,0,TAU);c.fill();c.fillStyle=k.dk;for(let i=0;i<8;i++){c.beginPath();c.ellipse(-34+i*11,-82-5*sin(i/7*PI),3.6,2.6,0,0,TAU);c.fill()}c.strokeStyle=k.dk;c.lineWidth=3;c.beginPath();c.arc(-2,-54,30,PI*.8,PI*1.2);c.stroke();for(const[a,b]of[[-43,-60],[-41,-48]]){c.beginPath();c.arc(a,b,4,PI*.6,PI*1.4);c.stroke()}}
 if(k.id=='pera'){c.fillStyle=k.dk;for(const[a,b]of[[-28,-34],[25,-40],[14,-24],[-12,-22],[31,-28]]){c.beginPath();c.arc(a,b,2,0,TAU);c.fill()}}
 if(k.id=='cogomelo'){c.fillStyle='#f6ead6';c.fillRect(-34,-68,68,60);c.fillStyle='#dccab4';c.fillRect(19,-68,20,60);c.fillStyle=k.dk;c.fillRect(-56,-73,112,7);c.fillStyle='#fff';for(const[a,b,q]of[[-28,-90,8],[3,-101,9],[30,-86,7],[-6,-82,4.5]]){c.beginPath();c.ellipse(a,b,q,q*.8,0,0,TAU);c.fill()}}
 if(k.id=='remolacha'){c.strokeStyle=k.lt;c.globalAlpha=.4;c.lineWidth=2.6;for(const y of[-30,-22]){c.beginPath();c.arc(0,y-20,30,.6,PI-.6);c.stroke()}c.globalAlpha=1}
 if(k.id=='lagostino'){c.strokeStyle='#fff';c.globalAlpha=.55;c.lineWidth=5;for(const y of[-37,-26]){c.beginPath();c.moveTo(-34,y-2);c.quadraticCurveTo(0,y+9,36,y-2);c.stroke()}c.globalAlpha=1}
 if(k.id=='repolo'){c.strokeStyle='#fff';c.globalAlpha=.65;c.lineWidth=3;for(const a of[-1,1]){c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(a*30,-34,a*36,-78);c.stroke();c.beginPath();c.moveTo(a*22,-36);c.lineTo(a*42,-42);c.stroke()}c.beginPath();c.moveTo(0,-104);c.lineTo(0,-86);c.stroke();c.globalAlpha=1}
 if(k.id=='tetilla'){c.fillStyle='#fff';c.globalAlpha=.25;c.fillRect(-60,-34,120,5);c.globalAlpha=1}
 if(k.id=='vieira'){c.strokeStyle=k.dk;c.lineWidth=3;c.globalAlpha=.55;for(let i=1;i<7;i++){const a=PI*(1.06-i/7*1.12);c.beginPath();c.moveTo(cos(a)*9,-20);c.quadraticCurveTo(cos(a)*30,-44,cos(a)*50,-56-sin(a)*45);c.stroke()}c.strokeStyle='#fff';c.globalAlpha=.5;c.lineWidth=5;c.beginPath();c.arc(0,-50,42,PI*1.12,PI*1.88);c.stroke();c.globalAlpha=1;c.fillStyle=k.dk;c.fillRect(-24,-22,48,4)}
 if(k.id=='ourizo'){c.strokeStyle=k.lt;c.lineWidth=2.6;c.lineCap='round';c.globalAlpha=.75;for(let i=0;i<17;i++){const a=i/17*TAU-PI/2;c.beginPath();c.moveTo(cos(a)*31,-60+sin(a)*31);c.lineTo(cos(a)*44,-60+sin(a)*44);c.stroke()}c.globalAlpha=.32;c.fillStyle=k.lt;c.beginPath();c.arc(0,-57,29,0,TAU);c.fill();c.globalAlpha=1}
 if(k.id=='millo'){for(let j=0;j<11;j++)for(let i=0;i<6;i++){const x=(i-2.5)*11,y=-113+j*9.5;c.fillStyle=(i+j)%3?k.lt:k.dk;c.globalAlpha=(i+j)%3?.55:.4;c.beginPath();c.ellipse(x,y,4.4,3.7,0,0,TAU);c.fill()}c.globalAlpha=1}
 if(k.id=='ovo'){c.fillStyle='#fff';c.save();c.translate(-6,-5);c.fill(p);c.restore();const y=k.cv===i?'#ffbe2e':k.col,z=k.cv===i?'#e8951c':k.dk;c.fillStyle=z;c.beginPath();c.arc(2,-57,33,0,TAU);c.fill();c.fillStyle=y;c.beginPath();c.arc(0,-59,31,0,TAU);c.fill();c.fillStyle='#fff';c.globalAlpha=.7;c.beginPath();c.ellipse(-17,-77,8,4.5,-.7,0,TAU);c.fill();c.globalAlpha=1}
 if(k.id=='chourizo'){c.fillStyle='#ffe3d0';c.globalAlpha=.8;for(const[a,b,q]of[[-18,-96,4],[8,-101,3],[21,-88,4],[-21,-36,3.4],[19,-34,4.4],[2,-24,3.4],[25,-60,2.6],[-26,-66,2.6]]){c.beginPath();c.ellipse(a,b,q*1.25,q*.8,a,0,TAU);c.fill()}c.globalAlpha=1}
 if(k.id=='empanada'){for(let i=0;i<=12;i++){const a=PI*(1.03+i/12*.94);ell(c,cos(a)*53,-24+sin(a)*77,10,10,k.dk);ell(c,cos(a)*53-2,-26+sin(a)*77,7.5,7.5,k.lt)}c.strokeStyle=k.dk;c.lineWidth=4;c.lineCap='round';for(const a of[-1,0,1]){c.beginPath();c.moveTo(a*13-3,-90);c.lineTo(a*13+3,-81);c.stroke()}for(const[a,b]of[[-38,-34],[36,-40],[-30,-24],[28,-26]]){c.fillStyle=k.dk;c.globalAlpha=.5;c.beginPath();c.arc(a,b,3,0,TAU);c.fill();c.globalAlpha=1}}
 if(k.id=='navalla'){c.strokeStyle=k.dk;c.lineWidth=3;c.globalAlpha=.65;for(const y of[-106,-97,-89,-38,-29,-21]){c.beginPath();c.moveTo(-30,y);c.quadraticCurveTo(0,y+7,30,y-1);c.stroke()}c.globalAlpha=.5;c.fillStyle=k.lt;c.fillRect(13,-120,6,110);c.globalAlpha=1}
 if(k.id=='amorodo'){c.fillStyle='#fff0a0';for(const[a,b]of[[-33,-80],[-34,-60],[-22,-42],[-9,-26],[9,-29],[23,-42],[34,-62],[33,-82],[0,-88],[-1,-37]]){c.beginPath();c.ellipse(a,b,2.4,3.7,a*.012,0,TAU);c.fill()}}
 c.fillStyle=k.lt;c.globalAlpha=k.id=='ovo'||k.id=='millo'?0:.75;c.beginPath();c.ellipse(-22,-70,5,13,.5,0,TAU);c.fill();c.globalAlpha=1;
 c.restore();
 /* a uña: dúas placas grandes que pechan nunha costura vermella e dúas pequenas na base, coma nun percebe de verdade */
 if(k.id=='percebe'){const u='#fbf1dc',v='#d9c3a2',q='#a98d6c',U=new Path2D('M-25-79C-39-90-35-107-20-117C-11-123-3-128 4-133C9-126 20-119 28-108C37-96 36-86 25-79C10-73-10-73-25-79Z');c.fillStyle=v;c.fill(U);c.save();c.clip(U);c.fillStyle=u;c.beginPath();c.moveTo(4,-136);c.quadraticCurveTo(12,-104,3,-70);c.lineTo(-50,-70);c.lineTo(-50,-136);c.fill();c.strokeStyle=q;c.lineWidth=2.4;c.globalAlpha=.75;for(const d of[-1,1]){c.beginPath();c.moveTo(d*38,-101);c.quadraticCurveTo(d*17,-97,d*13,-72);c.stroke()}c.globalAlpha=.3;for(const d of[-1,1]){c.beginPath();c.moveTo(d*26,-111);c.quadraticCurveTo(d*13,-104,d*8,-86);c.stroke()}c.globalAlpha=1;c.restore();c.strokeStyle='#d6503f';c.lineCap='round';c.lineWidth=4.5;c.beginPath();c.moveTo(4,-129);c.quadraticCurveTo(12,-104,3,-80);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(-24,-79);c.quadraticCurveTo(0,-71,24,-79);c.stroke()}
 if(k.id=='millo')for(const d of[-1,1]){c.fillStyle=d>0?'#3f9a48':'#4fb055';c.beginPath();c.moveTo(-d*3,-14);c.quadraticCurveTo(d*36,-16,d*39,-62);c.quadraticCurveTo(d*24,-34,-d*3,-14);c.fill()}
 if(k.id=='amorodo'){for(const a of[-2,-1,0,1,2]){c.save();c.translate(0,-101);c.rotate(a*.62);ell(c,0,9,7.5,15,a%2?'#3f9a48':'#2f7d3a');c.restore()}limb(c,0,-101,5,-117,2,6,'#2f7d3a')}
 // cara
 if(B){if(k.id=='sardina'){poly(c,[[0,-46],[-25,-74],[-19,-46],[-25,-18]],k.dk);poly(c,[[0,-46],[25,-74],[19,-46],[25,-18]],k.dk);ell(c,0,-46,7,9,k.dk)}pezas(c,i,t,-62,0,1);c.restore();c.restore();return}
 const m=o.mood||'ok',ey=k.id=='percebe'?-53:k.id=='cogomelo'?-49:-62,bl=(t%3.7<.13)&&m=='ok',lx=face*4;
 c.save();c.translate(face*6,0);
 if(m=='zzz'||bl||m=='win'||m=='hot'){c.strokeStyle=INK;c.lineWidth=4;c.lineCap='round';for(const d of[-1,1]){c.beginPath();if(m=='win')c.arc(d*12,ey+3,7,PI*1.1,PI*1.9);else if(m=='hot'){c.moveTo(d*18,ey-6);c.lineTo(d*7,ey);c.lineTo(d*18,ey+6)}else c.arc(d*12,ey-2,7,PI*.1,PI*.9);c.stroke()}}
 else for(const d of[-1,1]){const r=m=='wow'?13:11;c.fillStyle='#fff';c.beginPath();c.ellipse(d*12,ey,r-.5,r+2,0,0,TAU);c.fill();
  c.fillStyle=INK;c.beginPath();c.arc(d*12+lx+(m=='sad'?0:1),ey+(m=='sad'?4:1),m=='wow'?4:6,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(d*12+lx-1,ey-1.5+(m=='sad'?3:0),2.1,0,TAU);c.fill();
  if(m=='sad'){c.fillStyle=k.id=='cogomelo'?'#f6ead6':k.col;c.beginPath();c.moveTo(d*2,ey-15);c.lineTo(d*26,ey-15);c.lineTo(d*26,ey+1);c.lineTo(d*2,ey-9);c.fill()}}
 c.fillStyle=INK;c.strokeStyle=INK;c.lineWidth=3.6;c.lineCap='round';c.beginPath();const my=ey+20;
 if(m=='win'||m=='run'){c.moveTo(-12,my-3);c.quadraticCurveTo(0,my+22,12,my-3);c.closePath();c.fill();c.fillStyle='#ff6b6b';c.beginPath();c.ellipse(0,my+7,6,3.5,0,0,TAU);c.fill()}
 else if(m=='wow'||m=='hot'){c.ellipse(0,my+3,7,m=='hot'?10:8,0,0,TAU);c.fill()}
 else if(m=='sad'){c.arc(0,my+9,8,PI*1.15,PI*1.85);c.stroke()}
 else if(m=='zzz'){c.moveTo(-5,my+2);c.lineTo(5,my+2);c.stroke()}
 else{c.arc(0,my-3,9,PI*.15,PI*.85);c.stroke()}
 c.restore();if(LK[i%CH.length])pezas(c,i,t,ey,face*7,0);c.restore();
 if(A=='cover')for(const d of[-1,1])arm(d);
 c.restore();
}
/* iconas compartidas polo mando e pola tele, caixa 24x24 */
const ICO={
 cad4:'M3 3H10.500V10.500H3ZM13.500 3H21V10.500H13.500ZM3 13.500H10.500V21H3ZM13.500 13.500H21V21H13.500Z',
 rota:'M12 3.500a8.500 8.500 0 1 0 8.300 10.300L16.900 13.100A5 5 0 1 1 12 7V10.500L19 5.200 12 0Z',
 tap:'M9 11V4.5a1.75 1.75 0 0 1 3.5 0V10l5.2 1.1c1.5.3 2.4 1.7 2.1 3.2l-.9 4.6A3 3 0 0 1 16 21.5h-4.4a3 3 0 0 1-2.3-1.1L4.6 15a1.6 1.6 0 0 1 2.3-2.2L9 14.5Z',
 tlf:'M6.6 10.8C8 13.6 10.4 16 13.2 17.4L15.4 15.2C15.7 14.9 16.1 14.8 16.5 14.9 17.6 15.3 18.8 15.5 20 15.5A1 1 0 0 1 21 16.5V20A1 1 0 0 1 20 21C10.6 21 3 13.4 3 4A1 1 0 0 1 4 3H7.5A1 1 0 0 1 8.5 4C8.5 5.2 8.7 6.4 9.1 7.5 9.2 7.9 9.1 8.3 8.8 8.6Z', cam:'M9 4H15L16.5 7H20A2 2 0 0 1 22 9V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18V9A2 2 0 0 1 4 7H7.5ZM12 9A4.5 4.5 0 1 0 12 18A4.5 4.5 0 1 0 12 9Z', circ:'M12 3a9 9 0 1 0 .01 0Z', tri:'M12 3 22 20.5H2Z', cad:'M4 4H20V20H4Z', rom:'M12 1.5 22 12 12 22.5 2 12Z',
 up:'M12 2 21 12H15.5V22H8.5V12H3Z', dn:'M12 22 3 12H8.5V2H15.5V12H21Z', lf:'M2 12 12 3V8.5H22V15.5H12V21Z', rt:'M22 12 12 21V15.5H2V8.5H12V3Z',
 pl:'M9.5 2H14.5V9.5H22V14.5H14.5V22H9.5V14.5H2V9.5H9.5Z', mi:'M2 9.5H22V14.5H2Z',
 pe:'M9 2c3.5 0 5 3 5 7 0 2.5-1 4-1 5.500S14 17 14 19s-1.5 3.5-3.5 3.500S7 21 7 18.5 5 12 5 8.5 6.5 2 9 2Z',
 pm:'M13 1.5c2 0 3 1 3 2.2 3 .5 4.5 2.5 4 5.3-1 6-6 12-14.5 13.5-1 .1-1.5-1-.7-1.6C8 18.5 8 15 8 11 8 7 9.5 4.5 12.5 3.8 12.6 3 12 2.5 11 2.500Z',
 te:'M3 2 13.5 14 11 15.5 2.5 4Z M21 2 10.5 14 13 15.5 21.5 4Z M7 14.5a4 4 0 1 0 .01 0Z M17 14.5a4 4 0 1 0 .01 0Z',
 th:'M2 10H6.5V21.5H2ZM8 10.2 12.3 2C14.6 2 15.6 3.6 15.1 5.600L14.2 9H20C21.6 9 22.4 10.3 22 11.700L20 19.700C19.7 20.8 19 21.5 17.8 21.500H8Z',
 par:'M8 2H16L22 8V16L16 22H8L2 16V8Z',
 lr:'M1 12 8 5V9.500H16V5L23 12 16 19V14.500H8V19Z',
 te0:'M7 2 12 8H9V16H12L7 22 2 16H5V8H2ZM17 2 22 8H19V16H22L17 22 12 16H15V8H12Z',
 lat:'M1 12 8 5V10H16V5L23 12 16 19V14H8V19Z',
 all:'M12 1 16 6H13.500V10.500H18V8L23 12 18 16V13.500H13.500V18H16L12 23 8 18H10.500V13.500H6V16L1 12 6 8V10.500H10.500V6H8Z',
};
const ICP={};for(const k in ICO)ICP[k]=new Path2D(ICO[k]);
function ico(c,k,x,y,s,col){if(!ICP[k])return;c.save();c.translate(x,y);c.scale(s/24,s/24);c.translate(-12,-12);c.fillStyle=col;c.fill(ICP[k]);c.restore()}
const svgI=(k,col='currentColor')=>!ICO[k]?'':`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${col}" d="${ICO[k]}"/></svg>`;
/* texto e formas */
const F1='"Dela Gothic One","Arial Black",sans-serif',F2='"Familjen Grotesk",system-ui,sans-serif';
function txt(c,s,x,y,z,col=INK,o={}){c.save();c.font=(o.f2?'700 ':'')+z+'px '+(o.f2?F2:F1);c.textAlign=o.a||'center';c.textBaseline=o.b||'middle';c.translate(x,y);if(o.rot)c.rotate(o.rot);
 if(o.max){const w=c.measureText(s).width;if(w>o.max)c.scale(o.max/w,o.max/w)}
 if(o.sh){c.fillStyle=o.sh;c.fillText(s,0,o.shd||z*.09)}c.fillStyle=col;c.fillText(s,0,0);c.restore()}
function rr(c,x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);if(col){c.fillStyle=col;c.fill()}}
function ell(c,x,y,a,b,col,r=0){c.beginPath();c.ellipse(x,y,max(0,a),max(0,b),r,0,TAU);c.fillStyle=col;c.fill()}
function poly(c,p,col){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()}
function wrap(c,s,x,y,z,w,col,lh=1.15,o={}){c.font=(o.f2===0?'':'700 ')+z+'px '+(o.f2===0?F1:F2);const L=[];let l='';for(const q of s.split(' ')){if(l&&c.measureText(l+' '+q).width>w){L.push(l);l=q}else l=l?l+' '+q:q}L.push(l);L.forEach((q,i)=>txt(c,q,x,y+i*z*lh,z,col,{f2:o.f2!==0,...o}));return L.length*z*lh}
/* bichos do decorado */
function vaca(c,x,y,s,f,dir=1,col='#fff'){c.save();c.translate(x,y);c.scale(s*dir,s);
 const dk=col=='#fff'?'#ded3e6':'#8a4a26',L=(a,ph,cc)=>{const q=sin(f+ph)*13;limb(c,a,-42,a+q,-3,4*cos(f+ph),13,cc);c.fillStyle=INK;c.beginPath();c.roundRect(a+q-8,-7,17,8,3);c.fill()};
 L(-38,PI,dk);L(34,0,dk);
 c.strokeStyle=dk;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-60,-78);c.quadraticCurveTo(-80,-66,-72+5*sin(f),-36);c.stroke();ell(c,-72+5*sin(f),-32,6,9,INK);
 const b=new Path2D('M-60-84C-44-94 30-92 50-88C64-84 62-50 50-40C30-32-40-32-56-42C-66-52-68-76-60-84Z');
 c.fillStyle=dk;c.fill(b);c.save();c.clip(b);c.translate(-3,-7);c.fillStyle=col;c.fill(b);if(col=='#fff'){c.fillStyle=INK;c.fill(new Path2D('M-34-94C-10-98-2-74-16-64C-32-56-48-72-34-94ZM18-60C34-70 48-56 38-42C24-34 6-46 18-60ZM40-94C58-94 60-78 50-76C40-76 34-88 40-94Z'))}c.restore();
 ell(c,-22,-36,13,8,'#ffb3c0');L(-50,0,col);L(46,PI,col);
 c.save();c.translate(60,-92+2*sin(f*2));c.strokeStyle='#e9d9ac';c.lineWidth=7;c.beginPath();c.moveTo(-6,-20);c.quadraticCurveTo(-14,-34,-6,-40);c.moveTo(16,-20);c.quadraticCurveTo(26,-34,18,-40);c.stroke();
 ell(c,-14,-8,12,6,dk,-.4);const h=new Path2D('M-10-22C4-28 20-24 26-10C34-2 42 6 38 16C32 26 12 24 4 14C-8 6-18-10-10-22Z');c.fillStyle=col;c.fill(h);ell(c,29,12,13,10,'#ffb3c0',.4);ell(c,31,9,2,3,INK);ell(c,24,14,2,3,INK);ell(c,9,-7,4.5,5.5,INK);ell(c,10.5,-9,1.6,1.6,'#fff');c.restore();c.restore()}
function ovella(c,x,y,s,f,dir=1){c.save();c.translate(x,y);c.scale(s*dir,s);for(const[a,p]of[[-24,0],[-12,PI],[16,PI],[28,0]]){const q=sin(f+p)*9;limb(c,a,-24,a+q,-3,2,7,INK)}
 const P=[[-30,-46,18],[-12,-58,20],[10,-59,20],[28,-48,18],[20,-34,18],[-2,-31,19],[-24,-34,17]];for(const[a,b,r]of P)ell(c,a+2,b+4,r,r,'#d8cfe4');for(const[a,b,r]of P)ell(c,a,b,r,r,'#fffaf0');ell(c,0,-46,30,18,'#fffaf0');
 ell(c,46,-52+2*sin(f*2),13,17,INK,-.5);ell(c,34,-60,9,5,INK,.5);ell(c,48,-57,3,3.5,'#fff');ell(c,49,-57,1.5,2,INK);ell(c,40,-68,10,7,'#fffaf0');c.restore()}
function nube(c,x,y,s,col){for(const[a,b,r]of[[-46,0,24],[-18,-16,32],[18,-12,28],[46,0,22]])ell(c,x+a*s,y+b*s,r*s,r*s,col);rr(c,x-68*s,y-2*s,136*s,25*s,12*s,col)}
