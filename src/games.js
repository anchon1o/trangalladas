/* ===== MINIXOGOS =====
 g: {P:[{pl,i,ch,col,d,...}], n, t, T, W,H}  puntuación maior = mellor.
 ctl: control do mando -> {o:'v'|'h', k:tipo, b:[zonas]} ; as mesmas zonas píntanse na tele e no móbil. */
const W=1600,H=900;
const k0=(g,m)=>7-(g.t-g.rt);
const Z=(k,x,y,w,h,col,ic,lab,ink='#fff')=>({k,x,y,w,h,col,ic,lab,ink});
const CO={v:'#e8382f',a:'#2f66e0',m:'#ffc62b',e:'#2fa553'};
const colx=(g,i,m=90)=>m+(W-2*m)*(i+.5)/g.n;
const G={};
/* axudante para xogos de reacción por turnos */
const rxAdd=(g,p,ok,ti)=>{const r=g.rx;if(!r||r.done||r.a.has(p.i))return false;r.a.set(p.i,{ok,ti});return true};
const rxClose=(g,bad)=>{const r=g.rx;r.done=1;let k=0;[...r.a].filter(e=>e[1].ok).sort((a,b)=>a[1].ti-b[1].ti).forEach(([i])=>{const p=g.P[i],v=max(1,3-k++);p.pts+=v;p.fx={s:'+'+v,t:g.t,c:'#fff'};p.mood='win';g.sfx('ok')});
 for(const[i,e]of r.a)if(!e.ok){const p=g.P[i];p.pts-=bad;p.fx={s:'−'+bad,t:g.t,c:'#ffe14a'};p.mood='hot';g.sfx('bad');g.buzz(p)}};
/* aviso de acerto ou fallo: un aro que estoura e o texto nunha pastilla verde ou vermella */
const fxd=(c,g,p,x,y)=>{const f=p.fx;if(!f||!f.s||g.t-f.t>=1||g.t<f.t)return;const u=g.t-f.t,k=back(u/.18),bad=BAD(f),Y=y-46*ease(u);if(u<.32){c.globalAlpha=1-u/.32;c.strokeStyle=bad?'#ff5a4a':'#7dff9b';c.lineWidth=12*(1-u/.32)+2;c.beginPath();c.arc(x,y+40,40+190*u,0,TAU);c.stroke()}c.globalAlpha=clamp((1-u)*5);c.save();c.translate(x,Y);c.scale(k,k);const s=String(f.s),z=s.length>4?(g.n>5?25:34):46;c.font=z+'px '+F1;const w=c.measureText(s).width+34;rr(c,-w/2,-z*.72+4,w,z*1.44,z*.72,INK);rr(c,-w/2,-z*.72,w,z*1.44,z*.72,bad?'#e8382f':'#2fa553');txt(c,s,0,1,z,'#fff');c.restore();c.globalAlpha=1};
/* desprazamento lateral suave: segue o dedo sen tiróns aínda que a sinal chegue a saltos */
const desl=(p,dt,v)=>{const o=p.x;p.x+=clamp((p.tx-p.x)*(1-Math.exp(-15*dt)),-v*dt,v*dt);p.vx=(p.vx||0)+((p.x-o)/max(dt,.001)-(p.vx||0))*(1-Math.exp(-13*dt));p.w=(p.w||0)+abs(p.x-o)*42;if(abs(p.vx)>.07)p.dr=p.vx<0?-1:1};
const tag=(c,p,x,y,z=30,w=170)=>{z=max(z,23);c.font=z+'px '+F1;const q=min(w,c.measureText(p.pl.name).width+z);rr(c,x-q/2,y-z*.75,q,z*1.5,z*.75,p.col);txt(c,p.pl.name,x,y+1,z*.8,CH[p.ch].ink?INK:'#fff',{max:q-z*.6})};

G.gaita={bg:'#ff6f4d',T:16,ctl:{o:'v',k:'mash',b:[Z(0,0,0,1,1,'#e8382f','tap','incha')]},goal:75,
 init(g){g.P.forEach(p=>{p.n=0;p.v=0})},
 input(g,p,m){if(p.fin)return;p.n=max(p.n,m.n|0);if(p.n>=this.goal){p.fin=g.t;p.score=1000-g.t;g.sfx('boom');g.shake(1);g.conf(colx(g,p.i),330,p.col,60);p.mood='win';if(!g.first)g.first=g.t}},
 upd(g,dt){for(const p of g.P){p.v+=(p.n-p.v)*(1-Math.exp(-9*dt));if(!p.fin)p.score=p.n}if(g.first&&g.t>g.first+1.4)g.end()},
 bot(g,p,dt){p.bn=(p.bn||0)+dt*p.sk*7.2;this.input(g,p,{n:Math.floor(p.bn)})},
 draw(c,g){poly(c,[[0,640],[W,560],[W,H],[0,H]],'#e14f43');poly(c,[[0,760],[W,740],[W,H],[0,H]],'#b8364a');
  for(const p of g.P){const x=colx(g,p.i),k=p.v/this.goal,s=min(1.15,8.6/g.n)*.95+.05,j=p.fin?0:k*5*sin(g.t*30+p.i);
   chr(c,p.ch,x,820,1.25*min(1,7/g.n+.12),{arms:p.fin?'up':'hold',mood:p.fin?'win':k>.75?'wow':'ok',sy:1+.03*sin(p.n*2)});
   if(!p.fin){const r=(50+k*78)*min(1,8.6/g.n*.62+.3),y=640-r*.75+30*(1-k)-30+j*.3;c.save();c.translate(x+j,y);
    c.lineCap='round';for(const[a,l]of[[-.5,1.2],[.05,1.55],[.55,1.1]]){const q=a-PI/2;limb(c,cos(q)*r*.6,sin(q)*r*.6,cos(q)*r*(1+l),sin(q)*r*(1+l),0,r*.15,'#5a2b1c');limb(c,cos(q)*r*(1+l*.86),sin(q)*r*(1+l*.86),cos(q)*r*(1+l),sin(q)*r*(1+l),0,r*.2,'#f4d58a')}
    ell(c,4,6,r*1.16,r,CH[p.ch].dk);ell(c,-2,-2,r*1.12,r*.96,p.col);ell(c,-r*.45,-r*.4,r*.16,r*.27,CH[p.ch].lt,.6);
    c.strokeStyle='#fff';c.globalAlpha=.85;c.lineWidth=r*.07;c.setLineDash([r*.1,r*.13]);c.beginPath();c.ellipse(0,r*.12,r*1.02,r*.55,0,.25,PI-.25);c.stroke();c.restore()}
   else if(g.t-p.fin<.25)txt(c,'BUM!',x,380,110,'#fff',{sh:INK,rot:-.1});
   tag(c,p,x,866,28,170)}}};

G.carreira={bg:'#35b6c9',T:20,ctl:{o:'h',k:'alt',b:[Z(0,0,0,.5,1,'#ff7a2f','pe','esq'),Z(1,.5,0,.5,1,'#2f66e0','pe','der')]},goal:64,
 init(g){g.P.forEach(p=>{p.n=0;p.v=0});g.pl=0},
 input(g,p,m){if(p.fin)return;p.n=max(p.n,m.n|0);if(p.n>=this.goal){p.fin=g.t;p.score=1000-g.t;g.pl++;g.sfx('win');g.conf(1440,250+p.i*70,p.col,30)}},
 upd(g,dt){let f=0;for(const p of g.P){const o=p.v;p.v+=(p.n-p.v)*(1-Math.exp(-10*dt));p.sp=(p.v-o)/max(dt,.001);p.w=(p.w||0)+(p.v-o)*1.1;if(p.fin)f++;else p.score=p.n}if(f>=max(1,g.n-1)&&!g.fe)g.fe=g.t;if(g.fe&&g.t>g.fe+1)g.end()},
 bot(g,p,dt){p.bn=(p.bn||0)+dt*p.sk*5.6;this.input(g,p,{n:Math.floor(p.bn)})},
 draw(c,g){const y0=270,lh=min(130,570/g.n);
  ell(c,1330,120,70,70,'#fff0a0');nube(c,420,110,1,'#c9f0ee');nube(c,960,80,.7,'#c9f0ee');
  c.fillStyle='#1d8fb0';c.fillRect(0,190,W,60);c.fillStyle='#f6d489';c.fillRect(0,240,W,H);
  for(let i=0;i<g.n;i++){c.fillStyle=i%2?'#f0c673':'#f6d489';c.fillRect(0,y0+i*lh-10,W,lh)}
  for(let k=0;k<11;k++){c.fillStyle=k%2?INK:'#fff';c.fillRect(1430,y0-10+k*(lh*g.n/11),26,lh*g.n/11)}
  const wx=-60+g.t/this.T*900;
  g.P.forEach((p,i)=>{const x=170+p.v/this.goal*1260,y=y0+i*lh+lh*.8;chr(c,p.ch,x,y,min(1,lh/118),{walk:p.sp>.6?p.w:null,mood:p.fin?'win':x<wx+170?'wow':'ok',arms:p.fin?'up':undefined});
   tag(c,p,70,y-lh*.3,min(26,lh*.3),124)});
  const wv=(off,col)=>{c.beginPath();c.moveTo(-200,190);for(let y=190;y<=H+20;y+=20)c.lineTo(wx+off+34*sin(y/70+g.t*3)+14*sin(y/23-g.t*5),y);c.lineTo(-200,H+20);c.closePath();c.fillStyle=col;c.fill()};
  if(wx>-40){c.globalAlpha=.9;wv(24,'#ffffff');wv(0,'#4cc9dd');wv(-60,'#1f93b8');c.globalAlpha=1}
  g.P.forEach((p,i)=>{if(wx>-40)tag(c,p,70,y0+i*lh+lh*.5,min(26,lh*.3),124)})}};

G.pementos={bg:'#5b2a86',T:24,ctl:{o:'v',k:'tap',b:[Z(0,0,0,1,1,'#2fa553','pm','nam')]},N:9,
 init(g){g.P.forEach(p=>p.pts=0);g.q=shuffle([1,1,1,1,1,0,0,0,rint(0,1)]);if(!g.q[0]&&!g.q[1])g.q=[1,...g.q.slice(1)];g.k=0;g.next=.8},
 upd(g,dt){const r=g.rx;if(!r&&g.t>g.next){if(g.k>=this.N)return g.end();g.rx={ok:g.q[g.k],t0:g.t,a:new Map,rot:rnd(-.35,.35)};g.P.forEach(p=>p.mood=0);g.k++;g.sfx('pop')}
  if(r&&!r.done&&g.t-r.t0>1.35)rxClose(g,2);if(r&&g.t-r.t0>1.95){g.rx=null;g.next=g.t+rnd(.25,1.1)}g.P.forEach(p=>p.score=p.pts)},
 input(g,p,m){if(!g.rx||g.rx.done)return;if(rxAdd(g,p,!!g.rx.ok,m.ti)){p.mood='run';g.sfx('tap')}},
 bot(g,p){const r=g.rx;if(!r||r.done||r.a.has(p.i))return;if(!p.bt||p.br!==r){p.br=r;p.bt=g.t+rnd(.3,.75)/p.sk;p.bgo=r.ok?Math.random()<.93:Math.random()<.16}if(g.t>p.bt&&p.bgo)this.input(g,p,{ti:g.t})},
 draw(c,g){ell(c,800,1000,1250,560,'#8a4fb5');ell(c,800,1010,1230,540,'#7a3fa6');
  for(let i=0;i<9;i++){const q=i/9*TAU+.3;ell(c,800+cos(q)*690,1010+sin(q)*300,60,18,'#8a4fb5')}
  ell(c,800,470,330,112,'#3d1a63');ell(c,800,450,330,112,'#c8763c');ell(c,800,440,318,102,'#a85b2c');ell(c,800,452,300,88,'#c8763c');
  const r=g.rx;if(r){const u=g.t-r.t0,d=u<.16?back(u/.16)*-1+1:0,y=330-d*420,s=r.done?1-clamp((u-1.35)*5):1;c.save();c.translate(800,y+40);c.scale(1.5*s,1.5*s);c.rotate(PI/2*.72+r.rot);
    const b=new Path2D('M-46-96C-30-122 26-122 44-94C58-58 40-14 26 26C16 60 10 96-14 106C-26 96-18 70-28 34C-42-8-62-56-46-96Z'),A=r.ok?['#2b8a3a','#45b84f','#9be27a']:['#8c1d2c','#d8402f','#ff9c5a'];
    c.strokeStyle='#5d7f2b';c.lineWidth=17;c.lineCap='round';c.beginPath();c.moveTo(0,-106);c.quadraticCurveTo(-4,-138,24,-150);c.stroke();
    c.fillStyle=A[0];c.fill(b);c.save();c.clip(b);c.translate(-9,-8);c.fillStyle=A[1];c.fill(b);c.strokeStyle=A[0];c.lineWidth=5;c.globalAlpha=.6;for(const q of[-14,18]){c.beginPath();c.moveTo(q,-110);c.quadraticCurveTo(q*1.8,-30,q*.2,90);c.stroke()}c.restore();ell(c,-26,-62,7,26,A[2],-.12);c.restore();
    if(!r.ok&&s>.5)for(let i=0;i<5;i++){const v=(u*1.3+i/5)%1;c.globalAlpha=(1-v)*.8;ell(c,700+i*50+24*sin(v*6+i),300-v*190,18+26*v,18+26*v,'#ffe9f4');c.globalAlpha=1}}
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1.35,7.6/g.n),hot=p.mood=='hot';chr(c,p.ch,x,800,s,{mood:p.mood||'ok',face:clamp((800-x)/300,-1,1),arms:hot?'up':p.mood=='win'?'up':undefined});
   if(hot)for(let i=0;i<3;i++){const h=60+30*sin(g.t*25+i*2);poly(c,[[x+(i-1)*24-15,800-118*s],[x+(i-1)*26,800-118*s-h],[x+(i-1)*24+15,800-118*s]],i==1?'#ffc62b':'#ff7a2f')}
   tag(c,p,x,846,26);txt(c,p.pts,x,882,28,'#fff');fxd(c,g,p,x,800-150*s)})}};

const PZ=[['v','circ'],['a','cad'],['m','tri']];
G.pinchos={bg:'#f59a3e',T:26,ctl:{o:'h',k:'tap',b:[Z(0,0,0,.3334,1,CO.v,'circ','v'),Z(1,.3333,0,.3334,1,CO.a,'cad','a'),Z(2,.6666,0,.3334,1,CO.m,'tri','m',INK)]},N:22,
 init(g){g.s=[];for(let i=0;i<this.N;i++)g.s.push(rint(0,2));g.P.forEach(p=>{p.n=0;p.fr=0;p.f=0})},
 input(g,p,m){if(p.fin||g.t<p.fr)return;if(m.v===g.s[p.n]){p.n++;p.hit=g.t;g.sfx('tap');if(p.n>=this.N){p.fin=g.t;g.sfx('win');g.conf(colx(g,p.i),300,p.col,40);p.mood='win'}}else{p.fr=g.t+.7;g.sfx('bad');g.buzz(p)}},
 upd(g){let f=0;for(const p of g.P){if(p.fin)f++;p.score=p.fin?1000-p.fin:p.n}if(f>=max(1,Math.ceil(g.n/2))&&!g.fe)g.fe=g.t;if(g.fe&&g.t>g.fe+1.2)g.end()},
 bot(g,p){if(g.t>(p.bt||.5)){p.bt=g.t+rnd(.45,.85)/p.sk;this.input(g,p,{v:Math.random()<.93?g.s[p.n]:rint(0,2)})}},
 draw(c,g){c.fillStyle='#ffc47a';for(let i=0;i<W;i+=160)c.fillRect(i,0,80,H);c.fillStyle='#9c4a2f';c.fillRect(0,800,W,100);c.fillStyle='#7c3626';c.fillRect(0,800,W,14);
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1,7/g.n),z=66*min(1,8.4/g.n+.05),fr=g.t<p.fr,sh=fr?7*sin(g.t*60):0,off=(1-ease((g.t-(p.hit??-9))/.14))*z*1.1;
   rr(c,x-z*.95,110,z*1.9,z*4.7,24,fr?'#d9cfe6':'#fffaf0');
   for(let k=3;k>=0;k--){const v=g.s[p.n+k];if(v===undefined||p.fin)continue;const[q,ic]=PZ[v],zz=k?z*.86:z*1.32,y=110+z*4.7-z*.85-k*z*1.12-(k?z*.18:0)-off;c.save();c.beginPath();c.rect(x-z,110,z*2,z*4.7);c.clip();c.globalAlpha=k?.75:1;ico(c,ic,x+sh,y,zz,CO[q]);c.restore()}
   if(p.fin)ico(c,'rom',x,110+z*2.3,z*1.2,p.col);
   const top=110+z*4.7+16,b=700;c.strokeStyle='#7c3626';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(x+z*.95,b+56);c.lineTo(x+z*.95,b-210);c.stroke();
   const hh=230/this.N;for(let k=0;k<p.n;k++)rr(c,x+z*.95-17,b+36-(k+1)*hh,34,hh-1.5,4,CO[PZ[g.s[k]][0]]);
   chr(c,p.ch,x-z*.15,812,s*1.1,{mood:p.fin?'win':fr?'sad':'ok',arms:p.fin?'up':'idle',face:.6});tag(c,p,x,858,28)})}};

const DV={up:[0,-1],dn:[0,1],lf:[-1,0],rt:[1,0]},OP={up:'dn',dn:'up',lf:'rt',rt:'lf'},DK=['up','rt','dn','lf'];
G.garda={bg:'#2453b8',T:30,ctl:{o:'v',k:'swipe',b:[Z(0,0,0,1,1,'#2f66e0','all','desl')]},N:11,
 init(g){g.P.forEach(p=>p.pts=0);g.k=0;g.next=.7},
 upd(g,dt){const r=g.rx,w=g.k<4?1.7:g.k<8?1.35:1.1;if(!r&&g.t>g.next){if(g.k>=this.N)return g.end();const d=pick(DK),inv=g.k>2&&Math.random()<.45;g.rx={d,inv,go:inv?OP[d]:d,t0:g.t,w,a:new Map};g.P.forEach(p=>{p.mood=0;p.dd=0});g.k++;g.sfx('whis')}
  if(r&&!r.done&&(g.t-r.t0>r.w||r.a.size==g.n))rxClose(g,1),r.tc=g.t;if(r&&r.done&&g.t-r.tc>.55){g.rx=null;g.next=g.t+rnd(.1,.4)}g.P.forEach(p=>p.score=p.pts)},
 input(g,p,m){const r=g.rx;if(!r||r.done||!DV[m.v])return;if(rxAdd(g,p,m.v==r.go,m.ti)){p.dd=m.v;g.sfx('tap')}},
 bot(g,p){const r=g.rx;if(!r||r.done||r.a.has(p.i))return;if(p.br!==r){p.br=r;p.bt=g.t+rnd(.45,.95)/p.sk}if(g.t>p.bt)this.input(g,p,{v:Math.random()<(r.inv?.78:.94)?r.go:pick(DK),ti:g.t})},
 draw(c,g){const X=[[0,230,280,H-230],[250,150,190,H],[1160,190,210,H],[1340,120,280,H]];X.forEach((b,i)=>{c.fillStyle=i%2?'#1c4299':'#1f4aa8';c.fillRect(...b);c.fillStyle='#ffd766';for(let y=b[1]+34;y<560;y+=70)for(let x=b[0]+28;x<b[0]+b[2]-40;x+=62)if((x*7+y*3)%5>1)c.fillRect(x,y,26,36)});
  c.fillStyle='#3a3357';c.fillRect(0,580,W,H);c.fillStyle='#fff3d6';for(let i=0;i<9;i++)c.fillRect(i*200+20,690,110,14);
  // garda: tambor listado
  c.save();c.translate(800,600);ell(c,0,4,150,20,'#24163d');rr(c,-90,-70,180,72,16,'#e8382f');c.fillStyle='#fff';for(let i=0;i<4;i++)c.fillRect(-72+i*42,-70,20,72);
  const r=g.rx,d=r?DV[r.d]:[0,0],u=r?back((g.t-r.t0)/.13):0,sx=d[0]*150*u,sy=d[1]*110*u;
  for(const q of[-1,1]){limb(c,q*18,-120,q*20,-74,0,20,'#16264f');ell(c,q*24,-72,20,9,INK)}
  const bd=new Path2D('M-46-222C-30-240 30-240 46-222L54-118C30-102-30-102-54-118Z');c.fillStyle='#16264f';c.fill(bd);c.fillStyle='#fff';c.fillRect(-52,-150,104,9);for(const y of[-205,-180])ell(c,0,y,5,5,'#ffc62b');
  limb(c,-42,-212,-78,-150,-10,20,'#16264f');ell(c,-78,-146,14,14,'#fff');
  ell(c,0,-262,42,46,'#f2b48c');ell(c,3*(d[0]||0)-15,-266,5,7,INK);ell(c,3*(d[0]||0)+15,-266,5,7,INK);c.strokeStyle='#5a2b1c';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(-24,-240);c.quadraticCurveTo(-10,-254,0,-243);c.quadraticCurveTo(10,-254,24,-240);c.stroke();ell(c,0,-252,9,7,'#e08d72');
  const hat=new Path2D('M-46-290C-46-336 46-336 46-290Z');c.fillStyle='#fff';c.fill(hat);ell(c,4,-290,58,11,INK);ell(c,0,-314,9,11,'#ffc62b');
  if(r){const sd=d[1]>0?.35:1,px=40+sx*1.05,py=-200+sy*1.35*sd;limb(c,42,-212,px,py,14,20,'#16264f');ell(c,px,py,15,15,'#fff');const col=r.inv?'#e8382f':'#2fc06a';c.save();c.translate(px+sx*.6+(d[0]?0:0),py+sy*.75*sd);c.scale(u,u);rr(c,-98,-98,196,196,36,'#fff');rr(c,-86,-86,172,172,28,col);ico(c,r.d,0,0,128,'#fff');c.restore();
   if(r.inv)txt(c,'↔',0,0,1,col)}else{limb(c,42,-212,78,-150,10,20,'#16264f');ell(c,78,-146,14,14,'#fff')}c.restore();
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1.05,7/g.n);chr(c,p.ch,x,826,s,{mood:p.mood||'ok',arms:p.mood=='win'?'up':undefined,face:clamp((800-x)/300,-1,1)});
   if(p.dd){const y=826-155*s;ell(c,x,y,32,32,g.rx?.done?(p.dd==g.rx.go?'#2fc06a':'#e8382f'):'#fff');ico(c,g.rx?.done?p.dd:'rom',x,y,34,g.rx?.done?'#fff':'#c9b8e6')}
   tag(c,p,x,856,24);txt(c,p.pts,x,886,24,'#fff');fxd(c,g,p,x,640)})}};

G.crono={bg:'#ffb52e',T:14,noclock:1,ctl:{o:'v',k:'tap',b:[Z(0,0,0,1,1,'#e8382f','par','para')]},
 init(g){g.obx=rint(12,18)/2;g.see=2.4},
 input(g,p,m){if(p.st!=null||g.rev)return;p.st=m.ti;p.score=-abs(p.st-g.obx);g.sfx('tap');g.pad(p,{done:1})},
 upd(g){if(!g.rev&&(g.P.every(p=>p.st!=null)||g.t>g.obx+2.6)){g.rev=g.t;g.P.forEach(p=>{if(p.st==null)p.score=-99});g.sfx('win')}if(g.rev&&g.t>g.rev+4)g.end()},
 bot(g,p){if(p.st==null&&g.t>(p.bt??=g.obx+rnd(-1,1)*.95/p.sk))this.input(g,p,{ti:g.t})},
 draw(c,g){for(let i=0;i<16;i++){const q=i/16*TAU+g.t*.05;c.beginPath();c.moveTo(800,360);c.arc(800,360,1300,q,q+TAU/32);c.fillStyle='#ffc552';c.fill()}
  txt(c,g.obx.toFixed(1).replace('.',',')+' s',330,330,120,INK,{sh:'#fff3d6'});
  const t=g.rev?null:g.t,hid=t!=null&&t>g.see;
  for(const d of[-1,1]){ell(c,800+d*120,150,62,62,'#c72f45');ell(c,800+d*124,146,40,40,'#ff7b6b');limb(c,800+d*130,560,800+d*170,630,0,24,'#7c2440')}
  ell(c,806,372,246,246,'#a51f3f');ell(c,800,364,240,240,'#e8382f');ell(c,800,364,206,206,'#fff');
  for(let i=0;i<12;i++){const q=i/12*TAU;limb(c,800+cos(q)*180,364+sin(q)*180,800+cos(q)*194,364+sin(q)*194,0,i%3?6:12,INK)}
  if(!hid){const v=t??g.obx,q=v/10*TAU-PI/2;limb(c,800,364,800+cos(q)*160,364+sin(q)*160,0,14,'#e8382f');ell(c,800,364,20,20,INK);txt(c,v.toFixed(1).replace('.',','),800,450,60,INK)}
  else{const u=ease((t-g.see)/.35);c.save();c.beginPath();c.arc(800,364,206,0,TAU);c.clip();for(const d of[-1,1]){const x=800+d*206*(1-u);c.fillStyle='#5b2a86';c.fillRect(d<0?590:x,150,d<0?x-590:1012-x,430);for(let i=0;i<5;i++){c.fillStyle='#7a3fa6';const xx=d<0?600+i*44:1000-i*44;if(d<0?xx<x-12:xx>x+12)c.fillRect(xx-8,150,16,430)}}c.restore();if(u>=1)txt(c,'?',800,372,170,'#ffc62b',{rot:.12*sin(g.t*3)})}
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1.15,7.6/g.n),z=p.st!=null;chr(c,p.ch,x,800,s,{mood:g.rev?(p.score==max(...g.P.map(q=>q.score))?'win':'sad'):z?'zzz':'ok',arms:g.rev&&p.score==max(...g.P.map(q=>q.score))?'up':z?'idle':'cover'});tag(c,p,x,848,28);
   if(g.rev&&g.t>g.rev+.3+p.i*.12)txt(c,p.st==null?'—':p.st.toFixed(2).replace('.',','),x,800-150*s,min(52,340/g.n),INK,{sh:'#fff3d6'})})}};

G.cunca={bg:'#1f7a5c',T:30,noclock:1,ctl:{o:'v',k:'hold',b:[Z(0,0,0,1,1,'#ff7a2f','dn','bota')]},
 init(g){g.r=-1;g.P.forEach(p=>p.sum=0);this.nx(g)},
 nx(g){g.r++;g.rt=g.t;g.goal=rnd(.45,.9);g.sp=[.34,.46,.62][g.r];g.rv=0;g.P.forEach(p=>{p.lv=p.b0=0;p.re=0;p.h=null;p.ok=0;p.bo=0;g.pad(p,{done:0})})},
 lvl(g,a){return g.sp*a*(1+a*.5)},
 input(g,p,m){if(g.rv||p.ok)return;if(m.d){if(p.h==null)p.h=m.ti;p.re=0}else if(p.h!=null){p.lv=p.b0=min(1.15,p.b0+this.lvl(g,max(0,m.ti-p.h)));p.h=null;p.re=g.t;if(p.lv>1)this.fix(g,p)}},
 fix(g,p){p.ok=1;const e=p.lv>1?1:abs(p.lv-g.goal);p.e=e;p.sum+=max(0,1-e*2.5);p.h=null;g.pad(p,{done:1});g.sfx(p.lv>1?'splash':'tap')},
 upd(g){for(const p of g.P){if(p.h!=null&&!p.ok){p.lv=p.b0+this.lvl(g,g.t-p.h);if(p.lv>1.04)this.fix(g,p)}p.score=p.sum}
  if(!g.rv&&(g.P.every(p=>p.ok||p.re&&g.t-p.re>1.5&&p.lv>.15)||g.t-g.rt>7)){g.rv=g.t;g.P.forEach(p=>{if(!p.ok)this.fix(g,p)});const b=min(...g.P.map(p=>p.e));g.P.forEach(p=>p.mood=p.e==b?'win':p.e>.2?'sad':'ok');g.sfx('ok')}
  if(g.rv&&g.t>g.rv+2){if(g.r>=2)g.end();else this.nx(g)}},
 bot(g,p){if(g.rv||p.ok)return;if(p.re&&p.lv>.1)return;if(p.br!==g.r){p.br=g.r;p.bs=g.t+rnd(.3,.8);p.bg=g.goal+rnd(-.13,.13)/p.sk}if(p.h==null&&g.t>p.bs)this.input(g,p,{d:1,ti:g.t});else if(p.h!=null&&p.lv>=p.bg)this.input(g,p,{d:0,ti:g.t})},
 draw(c,g){c.fillStyle='#2b9470';for(let y=0;y<4;y++)for(let x=0;x<11;x++)if((x+y)%2)rr(c,x*150+4,y*150+4,142,142,10,'#268a68');
  c.fillStyle='#d9964f';c.fillRect(0,640,W,260);c.fillStyle='#b8743a';c.fillRect(0,640,W,16);
  for(let k=0;k<3;k++)ell(c,740+k*60,60,18,18,k<=g.r?'#ffc62b':'#176048');
  const w=min(96,620/g.n),h=250,b=640;
  g.P.forEach(p=>{const x=colx(g,p.i),lv=clamp(p.lv),pour=p.h!=null&&!p.ok,Y=v=>b-14-v*(h-14);
   const cup=new Path2D(`M${x-w} ${b-h}L${x+w} ${b-h}L${x+w*.66} ${b}Q${x} ${b+12} ${x-w*.66} ${b}Z`);
   // pota que verte
   c.save();c.translate(x+w*.72,b-h-86);c.rotate(pour?-.62:-.12);rr(c,-w*.34,-46,w*1.05,80,18,'#4b4668');rr(c,-w*.4,-52,w*1.17,16,8,'#6b658c');ell(c,w*.18,-60,10,8,INK);c.restore();
   if(pour){c.fillStyle='#f0a63a';c.fillRect(x+w*.22,b-h-86,min(20,w*.24),Y(lv)-(b-h-86))}
   c.fillStyle='#fff3d6';c.fill(cup);c.save();c.clip(cup);c.fillStyle='#e58f27';c.fillRect(x-w,Y(lv),w*2,400);if(lv>.02){ell(c,x,Y(lv),w,pour?9+3*sin(g.t*20):7,'#ffc062');for(const[a,q]of[[-.3,'#3aa84a'],[.2,'#3aa84a'],[.45,'#fff3d6']])ell(c,x+a*w,Y(lv)+2*sin(g.t*4+a*9),9,4,q)}c.restore();
   c.strokeStyle='#fff';c.lineWidth=6;c.stroke(cup);
   c.strokeStyle='#e8382f';c.lineWidth=7;c.setLineDash([14,9]);c.beginPath();c.moveTo(x-w*1.02,Y(g.goal));c.lineTo(x+w*1.02,Y(g.goal));c.stroke();c.setLineDash([]);
   if(p.lv>1)for(let i=-2;i<3;i++)ell(c,x+i*w*.46,b+16,w*.24,11,'#e58f27');
   if(k0(g,this)<3.5&&!g.rv&&!p.ok&&g.n)rr(c,x-w,b+22,w*2*clamp(k0(g,this)/3.5),9,4,'#ffc62b');chr(c,p.ch,x,838,min(.95,6.6/g.n),{mood:g.rv?p.mood:pour?'wow':'ok',shadow:0,arms:g.rv&&p.mood=='win'?'up':undefined});tag(c,p,x,866,25);
   if(g.rv&&p.e<1)txt(c,Math.round((1-p.e*2.5>0?1-p.e*2.5:0)*100)+'%',x,b-h-160,min(48,330/g.n),'#fff',{sh:INK})})}};

G.corda={rep:2,bg:'#7ccf5a',T:45,noclock:1,ctl:{o:'v',k:'tap',b:[Z(0,0,0,1,1,'#ec5fa3','up','salta')]},
 init(g){g.a=PI*.75;g.w=2.2;g.c=0;g.P.forEach(p=>{p.j=-9;p.score=0});g.ck=[]},
 input(g,p,m){if(p.out)return;const t=m.ti;if(t-p.j>.52){p.j=t;g.sfx('jump')}},
 upd(g,dt){g.w=min(8.5,g.w+dt*.2);const o=g.a;g.a+=g.w*dt;const q=PI/2;// abaixo = PI/2
  if(Math.floor((o-q)/TAU)!=Math.floor((g.a-q)/TAU)&&g.a>TAU){g.ck.push({t:g.t});g.sfx('whip')}
  for(const k of g.ck)if(!k.d&&g.t>k.t+.16+(g.lag||0)){k.d=1;g.c++;for(const p of g.P)if(!p.out){const u=k.t-p.j;if(u>.03&&u<.5||(p.j>k.t&&p.j-k.t<.07))p.score=g.c;else{p.out=g.t;p.mood='sad';g.sfx('bad');g.buzz(p);g.pad(p,{out:1})}}}
  const v=g.P.filter(p=>!p.out);if(v.length<=1&&!g.fe){g.fe=g.t;v.forEach(p=>{p.score=g.c+1;p.mood='win'})}if(g.fe&&g.t>g.fe+1.3)g.end()},
 bot(g,p){if(p.out)return;const q=PI/2,ph=((q-g.a)%TAU+TAU)%TAU,te=ph/g.w;if(te<.3&&te>.05&&g.t-p.j>.6&&p.bk!==g.ck.length&&g.a>TAU*.9){p.bk=g.ck.length;if(Math.random()<1-.011*g.c/p.sk*1.8)this.input(g,p,{ti:g.t})}},
 /* a corda varre o chan de atrás cara a adiante; na parte de abaixo é recta, así que chega a todos á vez */
 draw(c,g){c.fillStyle='#8fdcf2';c.fillRect(0,0,W,420);nube(c,300,120,1.2,'#fff');nube(c,1250,170,.9,'#fff');ell(c,260,520,520,190,'#5fb84a');ell(c,1350,540,620,220,'#55ab45');c.fillStyle='#7ccf5a';c.fillRect(0,480,W,H);
  const y=740,sa=sin(g.a),ca=cos(g.a),low=sa>0,fy=y+4-ca*92,N=TAU,ph=((PI/2-g.a)%N+N)%N/g.w;/* segundos ata que pasa polos pés */
  poly(c,[[330,y-96],[1270,y-96],[1350,y+100],[250,y+100]],'#e8c98a');poly(c,[[322,y-10],[1278,y-10],[1284,y+14],[316,y+14]],ph<.3&&ph>.02?'#fff':'#d3ab63');
  const mid=low?lerp(500,fy,min(1,sa*1.25)):500+sa*400,rope=()=>{c.strokeStyle='#e8382f';c.lineCap='round';c.lineJoin='round';c.lineWidth=low?lerp(10,16,(1-ca)/2):8;c.beginPath();c.moveTo(150,500);c.bezierCurveTo(200,mid,290,mid,380,mid);c.lineTo(1220,mid);c.bezierCurveTo(1310,mid,1400,mid,1450,500);c.stroke()};
  if(low){c.globalAlpha=.28*clamp(sa*1.6);c.strokeStyle=INK;c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(330,fy+9);c.lineTo(1270,fy+9);c.stroke();c.globalAlpha=1}
  if(ca>0||!low)rope();for(const d of[-1,1]){const x=800+d*730;vaca(c,x+d*30,y+30,1.4,0,-d);limb(c,x-d*56,y-134,800+d*650,500,0,14,'#e9d9ac')}
  const P=g.P,sp=min(130,820/g.n);P.forEach((p,i)=>{const x=800+(i-(g.n-1)/2)*sp,u=g.t-p.j,air=u<.52&&!p.out?480*4*u*(1-u/.52)*.27:0,s=min(1.05,7/g.n+.12);
   if(p.out){const f=g.t-p.out;chr(c,p.ch,x,y+min(70,f*220),s,{rot:min(PI/2,f*6),mood:'sad'})}else chr(c,p.ch,x,y,s,{air,mood:p.mood||(air?'win':'ok'),arms:air?'up':undefined})});
  if(ca<=0&&low)rope();P.forEach((p,i)=>tag(c,p,800+(i-(g.n-1)/2)*sp,880,22,sp-8));txt(c,g.c,800,130,130,'#fff',{sh:'#247a3c'});
  if(g.c<5&&!g.fe&&ph<.42&&ph>.02)txt(c,LB('salta'),800,300,110,'#ffc62b',{sh:'#e8382f',rot:-.04})}};

G.vacas={bg:'#8edb6a',T:76,noclock:1,ctl:{o:'v',k:'num',b:[Z(1,0,0,1,.72,'#2fa553','pl','vaca'),Z(-1,0,.72,1,.28,'#24163d','mi','menos')]},
 init(g){g.P.forEach(p=>p.pts=0);g.r=-1;this.nx(g)},
 /* tres rabaños: cada vez máis vacas, máis ovellas, máis rápido e amontoadas */
 nx(g){g.r++;g.rt=g.t+(g.r?2.6:1.7);g.rv=0;g.av=0;const r=g.r,n=[rint(6,10),rint(11,17),rint(17,26)][r],m=[rint(3,5),rint(9,13),rint(15,21)][r],D=[7.5,8.5,9.5][r],l=shuffle([...Array(n).fill(1),...Array(m).fill(0)]);g.tot=n;
  g.b=l.map((v,i)=>({v,d:pick([-1,1]),t:i/(n+m)*D+rnd(-.35,.35),sp:rnd(360,620)*[1,1.25,1.5][r],y:pick([330,440,550,650])+rnd(-22,22),c:v&&Math.random()<.3?'#c9743a':'#fff'})).sort((a,b)=>a.y-b.y);g.du=max(...g.b.map(b=>b.t+1880/b.sp))+.6;g.P.forEach(p=>{p.v=0;p.bv=null;p.mood=0;g.pad(p,{done:0,r:g.r,k:g.r?'decero':null})});if(g.r)g.sfx('pop')},
 input(g,p,m){if(!g.rv&&g.t>g.rt-(g.r?2.1:1.7))p.v=clamp(m.v|0,0,99)},
 upd(g){if(!g.av&&g.t>g.rt+.3){g.av=1;if(g.r)g.P.forEach(p=>g.pad(p,{k:null}))}if(!g.rv&&g.t-g.rt>g.du+1.4){g.rv=g.t;g.sfx('win');const e=p=>abs(p.v-g.tot),b=min(...g.P.map(e));g.P.forEach(p=>{const v=max(0,10-2*e(p))*(g.r+1)/2;p.pts+=v;p.mood=e(p)==b?'win':'sad';p.fx={s:'+'+v,t:g.t+.5,c:'#fff'};g.pad(p,{done:1})})}if(g.rv&&g.t>g.rv+3){if(g.r>=2)g.end();else this.nx(g)}g.P.forEach(p=>p.score=p.pts)},
 bot(g,p){if(g.rv||g.t-g.rt<g.du*.9)return;p.v=p.bv??=max(1,g.tot+Math.round(rnd(-1.6,1.6)*(1+g.r*.7)/p.sk))},
 draw(c,g){c.fillStyle='#9fe3f5';c.fillRect(0,0,W,230);nube(c,350,90,1,'#fff');nube(c,1180,70,.8,'#fff');ell(c,300,290,460,140,'#6cc152');ell(c,1220,300,620,150,'#62b54a');c.fillStyle='#8edb6a';c.fillRect(0,270,W,H);c.fillStyle='#7ccb59';for(const y of[345,455,565])c.fillRect(0,y,W,16);for(let k=0;k<3;k++)ell(c,740+k*60,50,18,18,k<=g.r?'#e8382f':'#fff');
  for(const b of g.b){const u=g.t-g.rt-b.t;if(u<0)continue;const x=b.d>0?-140+u*b.sp:W+140-u*b.sp;if(x<-200||x>W+200)continue;(b.v?vaca:ovella)(c,x,b.y,.9+(b.y-330)/900,u*b.sp/42,b.d,b.c)}
  if(g.rv){const k=back((g.t-g.rv)/.3);c.save();c.translate(800,400);c.scale(k,k);rr(c,-210,-190,420,350,50,INK);txt(c,L('eran'),0,-136,46,'#fff',{max:380});txt(c,g.tot,0,18,210,'#ffc62b');c.restore()}
  {/* aviso de rabaño novo: a conta empeza de cero */const u=g.t-(g.rt-(g.r?2.6:1.7)),D=g.r?2.5:1.5,k=back(u/.3)*clamp((D-u)/.2);if(!g.rv&&u<D&&k>0){c.save();c.translate(800,430);c.scale(k,k);rr(c,-430,g.r?-150:-80,860,g.r?300:160,56,INK);rr(c,-430,g.r?-160:-90,860,g.r?300:160,56,'#e8382f');txt(c,L('rabano')+' '+(g.r+1)+'/3',0,g.r?-78:-12,82,'#fff',{max:780});if(g.r)txt(c,L('decero'),0,48,60,'#ffe28a',{max:780});c.restore()}}
  c.fillStyle='#247a3c';c.fillRect(0,696,W,210);c.fillStyle='#2c8c47';c.fillRect(0,696,W,12);
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1,6.8/g.n);chr(c,p.ch,x,820,s,{mood:g.rv?p.mood:'ok',arms:g.rv&&p.mood=='win'?'up':undefined,face:sin(g.t*1.5)});tag(c,p,x,850,24);txt(c,p.pts,x,884,24,'#fff');if(g.rv&&g.t>g.rv+.4){txt(c,p.v,x,820-150*s,70,'#fff',{sh:INK});if(g.t>g.rv+.9)txt(c,p.fx.s,x,820-150*s-64,38,'#ffe28a',{sh:INK})}})}};

const MZ=[['v','circ',392],['a','cad',523.25],['m','tri',659.26],['e','rom',783.99]];
G.memoria={bg:'#2a1b4d',T:52,son:v=>MZ[v]?.[2],noclock:1,ctl:{o:'v',k:'tap',b:[Z(0,0,0,.5,.5,CO.v,'circ','v'),Z(1,.5,0,.5,.5,CO.a,'cad','a'),Z(2,0,.5,.5,.5,CO.m,'tri','m',INK),Z(3,.5,.5,.5,.5,CO.e,'rom','e')]},
 init(g){g.r=0;g.P.forEach(p=>p.pts=0);this.nx(g)},
 nx(g){const n=3+g.r;g.s=[];for(let i=0;i<n;i++){let v;do v=rint(0,3);while(i&&v==g.s[i-1]&&Math.random()<.6);g.s.push(v)}g.r++;g.st=g.t+1;g.b=max(.34,.62-g.r*.06);g.go=0;g.on=-1;g.P.forEach(p=>{p.k=0;p.bad=0;p.dn=0;p.mood=0;g.pad(p,{r:g.r,sq:0,k:'escoita'})})},
 input(g,p,m){if(!g.go||g.rv||p.bad||p.dn)return;const v=m.v|0;if(v<0||v>3)return;p.l=v;p.lt=g.t;if(v==g.s[p.k]){p.k++;if(p.k==g.s.length){p.dn=m.ti;p.mood='win';p.pts+=10+max(0,4-(m.ti-g.go))*.5;g.pad(p,{k:'benfeito'})}}else{p.bad=1;p.mood='sad';g.pad(p,{k:'fallaches'});g.buzz(p)}},
 upd(g){const n=g.s.length;if(!g.go){const k=Math.floor((g.t-g.st)/g.b);if(k!=g.on&&k>=0&&k<n){g.on=k;g.note(MZ[g.s[k]][2],g.b*.85)}if(g.t>g.st+n*g.b){/* sen ningún son: parecería unha nota máis */g.go=g.t;g.rv=0;g.P.forEach(p=>g.pad(p,{sq:g.s,k:'agorati'}))}}
  else if(!g.rv&&(g.P.every(p=>p.bad||p.dn)||g.t-g.go>n*.75+1.8)){g.rv=g.t;g.sfx('pand');g.P.forEach(p=>{if(!p.dn&&!p.bad){p.mood='sad';g.pad(p,{k:'fallaches'})}g.pad(p,{sq:0})})}
  if(g.rv&&g.t>g.rv+.9){if(g.r>=4)g.end();else{g.rv=0;this.nx(g)}}g.P.forEach(p=>p.score=p.pts)},
 bot(g,p){if(!g.go||g.rv||p.bad||p.dn)return;if(p.br!==g.go){p.br=g.go;p.bt=g.t+rnd(.4,.8)}if(g.t>p.bt){p.bt=g.t+rnd(.3,.55)/p.sk;this.input(g,p,{v:Math.random()<.97-.012*g.s.length?g.s[p.k]:rint(0,3),ti:g.t})}},
 draw(c,g){c.fillStyle='#38256a';for(let i=0;i<7;i++)c.fillRect(i*250-60,0,125,H);const k=(!g.go&&g.t>=g.st)?Math.floor((g.t-g.st)/g.b):-1,f=(g.t-g.st)/g.b%1;
  MZ.forEach(([q,ic],i)=>{const x=800+(i%2?1:-1)*150,y=(i<2?150:440),on=k>=0&&k<g.s.length&&g.s[k]==i&&f<.8,z=on?290:270;c.globalAlpha=on||g.go?1:.42;rr(c,x-z/2,y-z/2+(on?0:0)+10,z,z,46,'#140b2b');rr(c,x-z/2,y-z/2,z,z,46,on?'#fff':CO[q]);ico(c,ic,x,y,130,on?CO[q]:'#fff');c.globalAlpha=1});
  {const q=g.go?clamp((g.t-g.go)/.2):0,k=g.go?back(q):1;c.save();c.translate(255,295);c.scale(k,k);rr(c,-215,-52,430,112,34,'#140b2b');rr(c,-215,-60,430,112,34,g.go?'#ffc62b':'#5b3f96');txt(c,L(g.go?'agorati':'escoita'),0,-2,56,g.go?INK:'#fff',{max:390});c.restore()}
  if(g.go){const n=g.s.length,w=1-clamp((g.t-g.go)/(n*.75+1.8));rr(c,1190,280,300,30,15,'#140b2b');rr(c,1190,280,max(30,300*w),30,15,'#ffc62b')}
  g.P.forEach(p=>{const x=colx(g,p.i),s=min(1.05,6.8/g.n);chr(c,p.ch,x,820,s,{mood:p.mood||'ok',arms:p.dn?'up':undefined});tag(c,p,x,854,25);const n=g.s.length,dw=min(20,150/n);if(g.go)for(let i=0;i<n;i++)ell(c,x+(i-(n-1)/2)*dw,632,dw*.36,dw*.36,p.bad&&i==p.k?'#e8382f':i<p.k?'#7dff9b':'#6a529c')})}};

/* corpos sólidos: ninguén ocupa o sitio doutro. O que vai lanzado empurra e cun toque sáltase (por riba de quen faga falta) */
G.cesta={bg:'#f08a3c',T:32,max:4,D:128/1360,ctl:{o:'h',j:1,k:'slide',b:[Z(0,0,0,1,1,'#b5622c','lr','dll')]},
 init(g){g.P.forEach((p,i)=>{p.x=p.tx=(i+1)/(g.n+1);p.pts=0;p.h=p.vh=0});g.P.forEach(p=>g.pad(p,{v0:+p.x.toFixed(3),k:'tsalta'}));g.f=[];g.nx=.3},
 input(g,p,m){if(m.b){if(!p.h&&!p.stun){p.vh=1130;p.h=1;g.sfx('jump')}return}p.tx=clamp(+m.v||0)},
 upd(g,dt){for(const p of g.P){p.score=p.pts;if(p.stun&&g.t>p.stun)p.stun=0;if(p.h){p.h+=p.vh*dt;p.vh-=3300*dt;if(p.h<=0){p.h=p.vh=0}}}
  /* catro pasiños por fotograma para que ninguén atravese a ninguén: primeiro reparten o empurrón e logo axústanse en fila */
  for(let z=0;z<4;z++){for(const p of g.P)desl(p,dt/4,3.2);const F=g.P.filter(p=>p.h<85).sort((a,b)=>a.x-b.x),D=this.D;
   for(let k=0;k<6;k++)for(let i=1;i<F.length;i++){const a=F[i-1],b=F[i],o=D-(b.x-a.x);if(o<=0)continue;const A=max(0,a.vx),B=max(0,-b.vx),w=(B+.12)/(A+B+.24);if(A+B>1.1&&g.t>(g.bt_||0)){g.sfx('bump')}if(A+B>.3)g.bt_=g.t+.3;a.x-=o*w;b.x+=o*(1-w)}
   for(let i=0;i<F.length;i++)F[i].x=max(F[i].x,i?F[i-1].x+D:0);for(let i=F.length-1;i>=0;i--)F[i].x=min(F[i].x,i<F.length-1?F[i+1].x-D:1)}
  if(g.t>g.nx&&g.t<this.T-1.4){g.nx=g.t+rnd(.3,.62)*(1.25-g.n*.08);const r=Math.random();g.f.push({k:r<.2?'o':r<.35?'d':'c',x:rnd(110,1490),y:-60,v0:rnd(99),v:rnd(140,230),r:rnd(TAU),s:rnd(-4,4)})}
  for(const f of g.f){f.v+=210*dt;f.y+=f.v*dt;f.r+=f.s*dt;if(f.y>430&&f.y<690&&!f.d){let b=null,bd=88;for(const p of g.P){if(p.stun||f.y<610-p.h||f.y>690-p.h)continue;const d=abs(120+p.x*1360-f.x);if(d<bd){bd=d;b=p}}if(b){f.d=1;const v=f.k=='c'?1:f.k=='d'?3:-2;b.pts=max(0,b.pts+v);b.ct=g.t;b.fx={s:v>0?'+'+v:'−2',t:g.t,c:v>0?'#fff':'#ffe14a'};if(v<0){b.stun=g.t+.5;g.sfx('bad');g.buzz(b)}else g.sfx(v>1?'ok':'tap')}}if(f.y>830)f.d=1}g.f=g.f.filter(f=>!f.d)},
 bot(g,p,dt){let b=null,bs=-9;for(const f of g.f){if(f.k=='o')continue;const s=f.y/420-abs(f.x-120-p.x*1360)/420+(f.k=='d'?.6:0)+1.4*abs(sin(f.r-f.r%9+f.v0*(p.i+1)));if(f.y<600&&s>bs){bs=s;b=f}}if(b&&g.t>(p.bt||0)){p.bt=g.t+.14/p.sk;p.tx=clamp((b.x-120)/1360+rnd(-.03,.03))}
  if(b&&!p.h&&b.y>330&&b.y<470&&p.bj!==b&&abs(b.x-120-p.x*1360)<70){p.bj=b;if(Math.random()<(g.P.some(q=>q!==p&&abs(q.x-p.x)<.13)?.5:.08)*p.sk)this.input(g,p,{b:'A'})}},
 draw(c,g){ell(c,1300,190,95,95,'#ffd766');ell(c,200,760,620,260,'#d96f2c');ell(c,1300,790,760,280,'#cc6228');
  for(const[x,s]of[[180,1.1],[1430,1.25]]){limb(c,x,820,x+10,330,20,70*s,'#6b3526');for(const[a,b,r,q]of[[-120,-20,130,'#c9482b'],[110,-40,140,'#c9482b'],[0,-120,170,'#e05a2b'],[-60,-60,120,'#f07a35']])ell(c,x+a*s,250+b*s,r*s,r*.8*s,q)}
  c.fillStyle='#8f3f24';c.fillRect(0,810,W,90);c.fillStyle='#a84f2b';c.fillRect(0,810,W,14);
  for(const f of g.f){const u=clamp((f.y+60)/700);c.globalAlpha=.15+.4*u;ell(c,f.x,826,20+34*u,6+7*u,f.k=='o'?'#2f5a22':f.k=='d'?'#ffd23d':'#4a1f12');c.globalAlpha=1}
  for(const f of g.f){c.save();c.translate(f.x,f.y);c.rotate(f.r);if(f.k=='o'){for(let i=0;i<14;i++){const q=i/14*TAU;poly(c,[[cos(q-.16)*28,sin(q-.16)*28],[cos(q)*50,sin(q)*50],[cos(q+.16)*28,sin(q+.16)*28]],'#3f7d2c')}ell(c,0,0,32,32,'#6fb43d');ell(c,-9,-10,9,9,'#b5e06a')}
   else{const p=new Path2D('M0-34C5-26 32-18 32 6C32 26 16 30 0 30C-16 30-32 26-32 6C-32-18-5-26 0-34Z'),A=f.k=='d'?['#d99a16','#ffd23d','#fff6bf']:['#5e2a1d','#93472a','#d98a55'];c.fillStyle=A[0];c.fill(p);c.save();c.clip(p);c.translate(-5,-4);c.fillStyle=A[1];c.fill(p);c.restore();ell(c,3,25,17,5,'#ecd2a8');ell(c,-14,-4,4,9,A[2],.4)}c.restore()}
  for(const p of[...g.P].sort((a,b)=>b.h-a.h)){const x=120+p.x*1360,mv=abs(p.vx)>.06&&!p.h,u=clamp((g.t-(p.ct??-9))/.22),z=1+.22*sin(u*PI);chr(c,p.ch,x,820,1.15,{air:p.h/1.15,walk:mv?p.w:null,dir:p.dr||1,arms:'hold',mood:p.stun?'hot':'ok'});
   const b=new Path2D('M-70-22H70L52 34Q0 44-52 34Z');c.save();c.translate(x,656-p.h);c.scale(z,z);c.fillStyle='#b8743a';c.fill(b);c.save();c.clip(b);c.fillStyle='#e0a35a';for(let i=-3;i<4;i++)for(let j=0;j<3;j++)c.fillRect(i*24-10+(j%2)*12,-20+j*21,14,12);c.restore();rr(c,-76,-30,152,16,8,p.col);c.restore();fxd(c,g,p,x,600-p.h);
   tag(c,p,x,858,28,126)}
  g.P.forEach((p,i)=>{const x=W/2+(i-(g.n-1)/2)*150;rr(c,x-62,18,124,70,24,p.col);txt(c,p.pts,x,54,48,CH[p.ch].ink?INK:'#fff')})}};

G.sumo={rep:2,bg:'#3f9fc4',T:32,max:4,ctl:{o:'h',k:'stick',b:[Z(0,0,0,1,1,'#2f66e0','all','arr')]},
 init(g){g.R=370;g.P.forEach((p,i)=>{const q=i/g.n*TAU+PI/4;p.x=cos(q)*210;p.y=sin(q)*210;p.vx=p.vy=p.jx=p.jy=0})},
 input(g,p,m){p.jx=clamp(+m.x||0,-1,1);p.jy=clamp(+m.y||0,-1,1)},
 upd(g,dt){g.R=370-clamp((g.t-6)/22)*310;const V=g.P.filter(p=>!p.out);for(const p of V){p.vx+=p.jx*820*dt;p.vy+=p.jy*820*dt;const f=Math.exp(-2.1*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.w=(p.w||0)+Math.hypot(p.vx,p.vy)*dt*.05;p.score=g.t}
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d<92){const nx=dx/d,ny=dy/d,o=(92-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rv>0){const im=rv*1.02+110;a.vx-=nx*im;a.vy-=ny*im;b.vx+=nx*im;b.vy+=ny*im;if(rv>120){g.sfx('bump');g.shake(.35)}}}}
  for(const p of V)if(Math.hypot(p.x,p.y)>g.R+14){p.out=g.t;p.score=g.t;g.sfx('fall');g.buzz(p);g.pad(p,{out:1})}
  const v=g.P.filter(p=>!p.out);if(v.length<=1&&!g.fe){g.fe=g.t;v.forEach(p=>{p.score=999;p.mood='win'})}if(g.fe&&g.t>g.fe+1.4)g.end()},
 bot(g,p){if(p.out||g.t<(p.bt||0))return;p.bt=g.t+.12;const r=Math.hypot(p.x,p.y);let tx,ty;if(r>g.R*.62){tx=-p.x;ty=-p.y}else{let b=null,bd=1e9;for(const q of g.P)if(q!==p&&!q.out){const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;b=q}}if(!b)return void(p.jx=p.jy=0);tx=b.x-p.x+rnd(-60,60);ty=b.y-p.y+rnd(-60,60)}const l=Math.hypot(tx,ty)||1,k=.55+.4*p.sk*.7;p.jx=tx/l*k;p.jy=ty/l*k},
 draw(c,g){for(let y=0;y<6;y++)for(let x=0;x<11;x++)if((x+y)%2){c.fillStyle='#e8382f';c.globalAlpha=.9;c.fillRect(x*150,y*150,150,150)}else{c.fillStyle='#fff';c.fillRect(x*150,y*150,150,150)}c.globalAlpha=1;
  const cx=800,cy=490,k=.72,R=g.R+34,al=(p)=>[cx+p.x*1.25,cy+p.y*k];
  const F=(p)=>{const f=g.t-p.out,[x,y]=al(p),l=Math.hypot(p.x,p.y)||1;const u=min(1,f/.7);chr(c,p.ch,x+p.x/l*170*u,y+p.y/l*90*u+u*u*140+30,1.15*(1-u*.25),{rot:u*4*(p.x<0?-1:1),mood:'wow',shadow:0,arms:'up'})};
  g.P.filter(p=>p.out&&p.y<0&&g.t-p.out<.7).forEach(F);
  ell(c,cx,cy+44,R*1.25+16,R*k+16,'#a9445a');ell(c,cx,cy+22,R*1.25,R*k,'#cfdbe8');ell(c,cx,cy,R*1.25,R*k,'#fff');ell(c,cx,cy+5,R*1.25-46,R*k-32,'#dfe9f3');ell(c,cx,cy+10,R*1.25-56,R*k-38,'#f4f9ff');
  c.strokeStyle='#2f66e0';c.lineWidth=7;c.beginPath();c.ellipse(cx,cy,R*1.25-20,R*k-14,0,0,TAU);c.stroke();
  g.P.filter(p=>!p.out).sort((a,b)=>a.y-b.y).forEach(p=>{const[x,y]=al(p),v=Math.hypot(p.vx,p.vy);chr(c,p.ch,x,y+30,1.2,{walk:v>40?p.w:null,dir:p.vx<0?-1:1,arms:v>60?'push':undefined,mood:p.mood||(Math.hypot(p.x,p.y)>g.R*.8?'wow':'ok'),face:clamp(p.vx/200,-1,1)});tag(c,p,x,y+54,22,150)});
  g.P.filter(p=>p.out&&p.y>=0&&g.t-p.out<.7).forEach(F);
  g.P.forEach((p,i)=>{const x=110,y=120+i*96;c.globalAlpha=p.out?.4:1;rr(c,x-84,y-34,240,68,34,p.col);txt(c,p.pl.name,x+36,y,28,CH[p.ch].ink?INK:'#fff',{max:200});c.globalAlpha=1})}};

G.tira={bg:'#62c0e8',T:20,min:4,even:1,ctl:{o:'v',k:'mash',b:[Z(0,0,0,1,1,'#ffc62b','tap','tira',INK)]},
 init(g){g.pos=0;g.v=0;g.P.forEach(p=>{p.n=p.o=0;p.tm=p.i%2;p.r=0})},
 input(g,p,m){p.n=max(p.n,m.n|0)},
 upd(g,dt){let f=0;for(const p of g.P){const d=p.n-p.o;p.o=p.n;p.r=max(0,p.r-dt*2.5)+min(d*.35,1);p.r=min(1,p.r);f+=(p.tm?1:-1)*d}g.v+=f*.030/g.n*2;g.v*=Math.exp(-2.2*dt);if(!g.fe)g.pos=clamp(g.pos+g.v*dt*3.2,-1,1);
  if(!g.fe&&(abs(g.pos)>=1||g.t>this.T-1.7)){g.fe=g.t;const w=g.pos>0?1:0;g.w=w;g.P.forEach(p=>{p.score=p.tm==w?1:0;p.mood=p.tm==w?'win':'sad'});g.sfx('win');g.shake(1);g.sfx('splash')}if(g.fe&&g.t>g.fe+1.6)g.end();if(!g.fe)g.P.forEach(p=>p.score=(p.tm?1:-1)*g.pos>0?1:0)},
 bot(g,p,dt){p.bn=(p.bn||0)+dt*p.sk*6.6;p.n=Math.floor(p.bn)},
 draw(c,g){ell(c,1300,140,80,80,'#fff0a0');nube(c,380,130,1.1,'#fff');nube(c,900,90,.8,'#e6f8ff');ell(c,240,640,560,200,'#4fae5a');ell(c,1380,640,560,200,'#4fae5a');c.fillStyle='#6cc152';c.fillRect(0,620,W,300);
  ell(c,800,720,215,62,'#6b3526');ell(c,800,728,200,52,'#8f5233');ell(c,770,722,70,14,'#a8683f');for(let i=0;i<3;i++){const u=(g.t*.6+i/3)%1;c.globalAlpha=1-u;ell(c,720+i*80,730,10+14*u,5+6*u,'#c78a5a');c.globalAlpha=1}
  const y=690,off=g.pos*250,j=g.fe?0:4*sin(g.t*22);c.strokeStyle='#e0bd7c';c.lineWidth=13;c.beginPath();c.moveTo(60+off,y-70);c.lineTo(1540+off,y-70+j*.5);c.stroke();c.strokeStyle='#b8894a';c.lineWidth=13;c.setLineDash([5,17]);c.stroke();c.setLineDash([]);
  poly(c,[[800+off-22,y-70],[800+off+22,y-70],[800+off,y+4]],'#e8382f');
  const h=g.n/2,sp=min(190,500/h);g.P.forEach(p=>{const k=p.i>>1,d=p.tm?1:-1,x=800+off+d*(260+k*sp),lose=g.fe&&p.tm!=g.w,f=g.fe?g.t-g.fe:0;
   chr(c,p.ch,lose?lerp(x,800+d*(20+k*46),ease(f/.5)):x,y+(lose?ease(f/.5)*50:12),min(1.3,1.55-h*.12),{arms:g.fe?(lose?'up':'up'):'push',dir:-d,rot:g.fe?0:d*(.12+.2*p.r),mood:p.mood||(p.r>.6?'wow':'ok'),face:-d*.7});tag(c,p,x-(lose?0:0),y+(k%2?110:62),26,sp-8)});
  for(const d of[0,1]){const x=d?1170:330;rr(c,x-240,30,480,76,38,d?'#2f66e0':'#e8382f');txt(c,g.P.filter(p=>p.tm==d).map(p=>p.pl.name).join(' + '),x,69,30,'#fff',{max:460})}}};

G.avoa={bg:'#d9793f',T:34,ctl:{o:'v',k:'hold',b:[Z(0,0,0,1,1,'#2fa553','rt','anda')]},
 init(g){g.P.forEach(p=>{p.x=0;p.h=0});g.s='dorme';g.nx=rnd(1.6,3);g.ts=0},
 input(g,p,m){if(p.fin)return;p.h=m.d?1:0;if(!m.d)p.rel=m.ti},
 upd(g,dt){if(!g.fe&&g.t>g.nx){if(g.s=='dorme'){g.s='aviso';g.nx=g.t+rnd(.45,.8);g.sfx('hm')}else if(g.s=='aviso'){g.s='mira';g.ts=g.t;g.nx=g.t+rnd(1.1,2);g.sfx('whip');g.P.forEach(p=>p.pi=0)}else{g.s='dorme';g.nx=g.t+rnd(1,3.2)}}
  for(const p of g.P){if(p.fin)continue;const mv=p.h&&!(p.back>g.t);if(mv)p.x=min(1,p.x+dt*.098);if(p.h)p.w=(p.w||0)+dt*13;
   if(g.s=='mira'&&g.t-g.ts>.36&&mv&&!p.pi){p.pi=1;p.back=g.t+.9;p.x=max(0,p.x-.24);p.fx={s:'!',t:g.t,c:'#e8382f'};g.sfx('bad');g.buzz(p)}
   p.score=p.x;if(p.x>=1){p.fin=g.t;p.score=1000-g.t;p.mood='win';g.sfx('win');g.conf(1290,400,p.col,40);if(!g.first)g.first=g.t}}
  if(!g.fe&&g.P.filter(p=>p.fin).length>=max(1,g.n-1)||g.first&&g.t>g.first+7)g.fe??=g.t;if(g.fe&&g.t>g.fe+1.2)g.end()},
 bot(g,p){if(p.bs!==g.s){p.bs=g.s;p.bt=g.t+(g.s=='dorme'?rnd(.2,.6):g.s=='aviso'?rnd(.2,.95)/p.sk:rnd(.05,.42))}if(g.t>p.bt)p.h=g.s=='dorme'?1:g.s=='aviso'&&Math.random()<.5&&p.h?1:0},
 draw(c,g){c.fillStyle='#ffdca6';for(let i=0;i<14;i++)c.fillRect(i*120,0,60,420);c.fillStyle='#c97b4a';c.fillRect(0,400,W,20);c.fillStyle='#b5623c';c.fillRect(0,420,W,H);c.fillStyle='#c06c43';for(let i=0;i<8;i++)c.fillRect(0,440+i*62,W,30);
  rr(c,180,90,230,210,16,'#fff');c.fillStyle='#8fdcf2';c.fillRect(196,106,198,178);ell(c,300,285,120,60,'#5fb84a');c.fillStyle='#fff';c.fillRect(290,106,10,178);rr(c,560,110,150,180,10,'#7c3626');c.fillStyle='#fff3d6';c.fillRect(576,126,118,148);chr(c,6,635,262,.8,{shadow:0,mood:'zzz'});
  // mesa e filloas
  c.fillStyle='#7c3626';c.fillRect(1180,470,26,130);c.fillRect(1330,470,26,130);rr(c,1150,446,236,34,12,'#a5522f');ell(c,1268,444,84,15,'#fff');for(let i=0;i<6;i++){ell(c,1268+(i%2?4:-4),436-i*10,66,12,'#c98a35');ell(c,1268+(i%2?4:-4),432-i*10,64,10,'#ffd98a')}
  // avoa
  const look=g.s=='mira',av=g.s=='aviso',x=1478,y=640+(av?3*sin(g.t*50):0);c.save();c.translate(x,y);c.rotate(look?0:.03*sin(g.t*1.6));
  rr(c,-92,-330,184,330,60,'#8b3a5e');rr(c,-80,-322,160,300,52,'#a84a73');const dr=new Path2D('M-66-210C-40-240 40-240 66-210L88-10H-88Z');c.fillStyle='#2f4d8f';c.fill(dr);c.fillStyle='#4468b8';for(const[a,b]of[[-40,-60],[0,-100],[40,-60],[-20,-160],[30,-170],[-50,-120],[60,-20],[-5,-30]])ell(c,a,b,7,7,'#6f93dd');
  ell(c,0,-262,62,62,'#dcd6e8');ell(c,0,-330,32,28,'#dcd6e8');
  if(look||av){ell(c,0,-254,50,50,'#f2c1a0');for(const d of[-1,1]){ell(c,d*20,-262,look?19:15,look?20:4,'#fff');if(look)ell(c,d*20-5,-256,8,9,INK);c.strokeStyle='#e8382f';c.lineWidth=5;c.beginPath();c.ellipse(d*20,-262,21,22,0,0,TAU);c.stroke()}c.strokeStyle=INK;c.lineWidth=6;c.lineCap='round';if(look){c.beginPath();c.moveTo(-42,-296);c.lineTo(-8,-284);c.moveTo(42,-296);c.lineTo(8,-284);c.stroke()}c.beginPath();look?c.arc(0,-216,13,PI*1.1,PI*1.9):(c.moveTo(-9,-222),c.lineTo(9,-222));c.stroke()}
  else{c.strokeStyle='#bdb4cf';c.lineWidth=5;for(const r of[20,38,52]){c.beginPath();c.arc(0,-262,r,.3,PI-.3);c.stroke()}for(let i=0;i<3;i++){const u=(g.t*.5+i/3)%1;c.globalAlpha=1-u;txt(c,'z',60+u*50,-330-u*90,30+u*26,'#fff');c.globalAlpha=1}}
  if(av)txt(c,'?',96,-350,90,'#e8382f',{sh:'#fff'});if(look)txt(c,'!',96,-350,110,'#e8382f',{sh:'#fff'});c.restore();
  if(look){c.globalAlpha=.2;poly(c,[[1450,380],[0,430],[0,900],[1450,900]],'#ffef5a');c.globalAlpha=1}
  const lh=min(100,430/g.n);[...g.P].forEach((p,i)=>{const Y=462+(i+.8)*lh,X=220+p.x*930+(p.fin?20:0),mv=p.h&&!p.fin&&!(p.back>g.t);chr(c,p.ch,X,Y,min(.95,lh/104+.12),{walk:mv?p.w:null,mood:p.mood||(p.back>g.t?'sad':g.s!='dorme'?'wow':'ok'),arms:p.fin?'up':undefined,face:.6});tag(c,p,82,Y-lh*.3,min(26,lh*.36),144);fxd(c,g,p,X,Y-90)})}};

